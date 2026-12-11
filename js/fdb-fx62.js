/* Clinical Disease Guide — Drug monograph database, batch FX-62 (11 Dec 2026): reboxetine, lofepramine, buserelin, propantheline, lormetazepam.
   Remaining index drugs with current labels. Sources: FDA labels (DailyMed set IDs) unless tagged otherwise.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-62 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const UK = (t, id, rev) => ["UK-SmPC", t + " — SmPC, revised " + rev + " (electronic medicines compendium)", "https://www.medicines.org.uk/emc/product/" + id + "/smpc"];
const SUI = "Depression is associated with an increased risk of suicidal thoughts, self harm and suicide (suicide-related events). This risk persists until significant remission occurs. As improvement may not occur during the first few weeks or more of treatment, patients should be closely monitored until such improvement occurs. A meta-analysis of placebo-controlled clinical trials of antidepressant drugs in adult patients with psychiatric disorders showed an increased risk of suicidal behaviour with antidepressants compared to placebo in patients less than 25 years old [UK-SmPC].";

FDB_M("reboxetine", {
  inn: "Reboxetine", atc: "N06AX18", cls: "Selective noradrenaline reuptake inhibitor (antidepressant)",
  linked: ["fluoxetine", "sertraline", "amitriptyline"],
  forms: ["Tablets 4 mg, scored (Edronax) [UK-SmPC]."],
  moa: "Selectively blocks noradrenaline reuptake [UNVERIFIED-KNOWLEDGE].",
  pk: ["Oral; CYP3A4 substrate — avoid strong CYP3A4 inhibitors [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Acute treatment of major depression and maintenance in responders [UK-SmPC]."], paed: ["Must not be used < 18 y [UK-SmPC]."] },
  adult: [["Depression", "4 mg twice daily (8 mg/day) from the start; after 3–4 weeks may increase to 10 mg/day; max 12 mg/day [UK-SmPC]."]],
  paed: { tiers: ["Not for < 18 y [UK-SmPC]."], transition: "Adults.", calcNote: "Fixed-dose calculator." },
  adj: { renal: "Start 2 mg twice daily in renal impairment, increase as tolerated [UK-SmPC].", hepatic: "Start 2 mg twice daily [UK-SmPC].", other: "Elderly: not recommended (no placebo-controlled data) [UK-SmPC]." },
  tox: { human: "12–20 mg/day: postural hypotension, anxiety, hypertension; CNS stimulation/convulsions in animals [UK-SmPC].", animal: "Low toxicity in animals; death from convulsions at high doses [UK-SmPC].", manage: "Gastric lavage, cardiac monitoring, supportive [UK-SmPC]." },
  contra: ["Hypersensitivity [UK-SmPC]."],
  ae: { common: ["Insomnia, dry mouth, constipation, sweating, tachycardia, urinary hesitancy, headache [UNVERIFIED-KNOWLEDGE]."], serious: ["Suicidality in young people [UK-SmPC]", "Urinary retention, hypotension [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Mood and suicidality early in treatment [UK-SmPC].", "Blood pressure, heart rate [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Fluoxetine and amitriptyline are the NEML antidepressants."),
  calc: [
    { drug: "reboxetine", indication_id: "dep", label: "Depression — 4 mg twice daily (max 12 mg/day)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 4, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_daily: 12, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 4, unit: "mg" }], rounding: "Half tablets (scored)", renal_note: "Renal or hepatic impairment: start 2 mg twice daily",
      flags: ["May increase to 10 mg/day after 3–4 weeks"], sources: ["UK-SmPC"] }
  ],
  sources: [UK("Edronax (reboxetine) 4 mg tablets", 1578, "Apr 2025"), NEML_SRC],
  dose: { tagline: "Noradrenaline reuptake inhibitor antidepressant — 4 mg twice daily, up to 10–12 mg/day.",
    cautionTitle: "Suicidal thoughts in young people", caution: SUI,
    adult: [{ ind: "Depression", text: "4 mg BD.", calc: ["dep"] }],
    child: [{ ind: "< 18 y", text: "Do not use." }] }
});

FDB_M("lofepramine", {
  inn: "Lofepramine", atc: "N06AA07", cls: "Tricyclic antidepressant (lower toxicity)",
  linked: ["amitriptyline", "imipramine", "fluoxetine"],
  forms: ["Oral suspension 70 mg/5 mL [UK-SmPC].", "Tablets 70 mg [UNVERIFIED-KNOWLEDGE]."],
  moa: "Inhibits noradrenaline (and some serotonin) reuptake; metabolised to desipramine [UNVERIFIED-KNOWLEDGE].",
  pk: ["Oral [UK-SmPC]."],
  ind: { adult: ["Symptoms of depressive illness [UK-SmPC]."], paed: ["Not recommended [UK-SmPC]."] },
  adult: [["Depression", "70 mg twice daily (140 mg) or three times daily (210 mg) by response; elderly may respond to lower doses [UK-SmPC]."]],
  paed: { tiers: ["Not recommended [UK-SmPC]."], transition: "Adults.", calcNote: "Fixed-dose calculator." },
  adj: { renal: "Contraindicated in severe renal impairment [UK-SmPC].", hepatic: "Contraindicated in severe hepatic impairment [UK-SmPC]." },
  tox: { human: "0.7–6.72 g overdoses reported without serious sequelae directly due to lofepramine [UK-SmPC].", animal: LD, manage: "Gastric lavage; close cardiac monitoring [UK-SmPC]." },
  contra: ["Hypersensitivity to lofepramine or dibenzazepines [UK-SmPC].", "Mania; severe liver and/or renal impairment [UK-SmPC].", "Heart block, arrhythmias, recovery phase after MI [UK-SmPC].", "Untreated narrow-angle glaucoma, prostatic hypertrophy, urinary retention, risk of paralytic ileus [UK-SmPC].", "With or within 2 weeks of an MAOI; avoid amiodarone [UK-SmPC]."],
  ae: { common: ["Dry mouth, constipation, sweating, dizziness, tachycardia [UNVERIFIED-KNOWLEDGE]."], serious: ["Suicidality in young people [UK-SmPC]", "Hepatic reactions [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Mood and suicidality; liver function if symptoms [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Amitriptyline is the NEML tricyclic."),
  calc: [
    { drug: "lofepramine", indication_id: "dep", label: "Depression — 70 mg twice or three times daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 70, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_daily: 210, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "oral suspension", strength: 14, unit: "mg/mL" }], rounding: "5 mL doses",
      renal: [{ crcl_min: 0, crcl_max: 29.999, action: "avoid", note: "Severe renal impairment: contraindicated" }], flags: ["Up to 70 mg three times daily", "Elderly may need less"], sources: ["UK-SmPC"] }
  ],
  sources: [UK("Lofepramine 70 mg/5 mL oral suspension", 13878, "Sep 2024"), NEML_SRC],
  dose: { tagline: "Tricyclic antidepressant safer in overdose than older TCAs — 70 mg two or three times daily.",
    cautionTitle: "Suicidal thoughts in young people", caution: SUI,
    adult: [{ ind: "Depression", text: "70 mg BD–TDS.", calc: ["dep"] }],
    child: [{ ind: "—", text: "Not recommended." }] }
});

FDB_M("buserelin", {
  inn: "Buserelin", atc: "L02AE01", cls: "GnRH (LHRH) agonist",
  linked: ["leuprorelin", "goserelin", "triptorelin"],
  forms: ["Solution for injection 1 mg/mL (5.5 mL vial) for SC use [UK-SmPC].", "Nasal spray and depot implants (prostate cancer, endometriosis) elsewhere [UNVERIFIED-KNOWLEDGE]."],
  moa: "Continuous GnRH-receptor stimulation down-regulates the pituitary, suppressing LH/FSH [UNVERIFIED-KNOWLEDGE].",
  pk: ["Once-daily SC injection [UK-SmPC]."],
  ind: { adult: ["Pituitary desensitisation before gonadotrophin ovulation induction (IVF) [UK-SmPC]."], paed: ["Not applicable [NEP]."] },
  adult: [["Pituitary down-regulation", "200–500 micrograms SC once daily from day 1 (early follicular) or day 21 (mid-luteal, pregnancy excluded) until down-regulated (oestradiol < 180 pmol/L, progesterone < 3 nmol/L; ~1–3 weeks); occasionally 500 micrograms twice daily; continue during gonadotrophin stimulation; stop at hCG [UK-SmPC]."]],
  paed: { tiers: ["Not applicable [NEP]."], transition: "—", calcNote: "Fertility-clinic protocol — no calculator." },
  adj: {},
  tox: { human: "Asthenia, headache, hot flushes, nausea, oedema, mastalgia, injection-site reactions [UK-SmPC].", animal: LD, manage: "Symptomatic [UK-SmPC]." },
  contra: ["Hypersensitivity to buserelin or LHRH [UK-SmPC].", "Undiagnosed vaginal bleeding [UK-SmPC].", "Pregnancy and lactation [UK-SmPC]."],
  ae: { common: ["Hot flushes, headache, injection-site reactions [UK-SmPC]."], serious: ["Ovarian hyperstimulation with gonadotrophins [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Oestradiol and progesterone for down-regulation [UK-SmPC]."],
  local: notBT(),
  calc: [],
  sources: [UK("Buserelin 1 mg/mL solution for injection", 14105, "28 Sep 2022"), NEML_SRC],
  dose: { tagline: "GnRH agonist for IVF down-regulation — 200–500 micrograms SC daily until suppressed, then with gonadotrophins.",
    adult: [{ ind: "IVF down-regulation", text: "200–500 micrograms SC daily." }],
    child: [{ ind: "—", text: "Not applicable." }] }
});

FDB_M("propantheline", {
  inn: "Propantheline bromide", atc: "A03AB05", cls: "Quaternary antimuscarinic",
  linked: ["butylscopolamine", "oxybutynin", "glycopyrronium"],
  forms: ["Tablets 15 mg (Pro-Banthine) [UK-SmPC]."],
  moa: "Blocks muscarinic receptors, reducing smooth-muscle spasm and sweating [UNVERIFIED-KNOWLEDGE].",
  pk: ["Food reduces absorption — take at least 1 h before meals [UK-SmPC]."],
  ind: { adult: ["Adjunct in GI smooth-muscle spasm; hyperhidrosis; adult enuresis [UK-SmPC]."], paed: ["Not established [UK-SmPC]."] },
  adult: [["Usual", "15 mg before each meal and 30 mg at bedtime; adjust; up to 120 mg/day [UK-SmPC]."]],
  paed: { tiers: ["Not established [UK-SmPC]."], transition: "Adults.", calcNote: "Fixed-dose calculator." },
  adj: { other: "Elderly more prone to glaucoma and urinary retention [UK-SmPC]." },
  tox: { human: "Antimuscarinic toxicity: delirium, hallucinations, convulsions, coma, circulatory and respiratory failure; neuromuscular block at toxic doses [UK-SmPC].", animal: LD, manage: "Activated charcoal; diazepam for excitement; ventilation; IV physostigmine 0.5–2 mg (repeat to 5 mg) in severe cases [UK-SmPC]." },
  contra: ["Hypersensitivity [UK-SmPC].", "GI or urinary obstruction, pyloric stenosis, paralytic ileus, intestinal atony, severe UC or toxic megacolon [UK-SmPC].", "Hiatus hernia with reflux oesophagitis; unstable circulation in acute haemorrhage [UK-SmPC].", "Myasthenia gravis; prostatic enlargement [UK-SmPC]."],
  ae: { common: ["Dry mouth, blurred vision, constipation, urinary hesitancy, tachycardia [UNVERIFIED-KNOWLEDGE]."], serious: ["Glaucoma, urinary retention in elderly [UK-SmPC]"] },
  monitor: ["Urinary retention, intraocular pressure in elderly [UK-SmPC]."],
  local: notBT("Hyoscine butylbromide (NEML) is the usual antispasmodic."),
  calc: [
    { drug: "propantheline", indication_id: "meal", label: "15 mg before each meal (30 mg at bedtime)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 15, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_daily: 120, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 15, unit: "mg", whole: true }], rounding: "Whole tablets", flags: ["Plus 30 mg at bedtime", "1 h before meals", "Max 120 mg/day"], sources: ["UK-SmPC"] }
  ],
  sources: [UK("Pro-Banthine (propantheline bromide) 15 mg tablets", 229, "Dec 2024"), NEML_SRC],
  dose: { tagline: "Old antimuscarinic for GI spasm, sweating and adult bedwetting — 15 mg before meals and 30 mg at night.",
    adult: [{ ind: "Spasm / hyperhidrosis / enuresis", text: "15 mg TDS ac + 30 mg nocte.", calc: ["meal"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("lormetazepam", {
  inn: "Lormetazepam", atc: "N05CD06", cls: "Short-acting benzodiazepine hypnotic",
  linked: ["temazepam", "diazepam", "flumazenil", "eszopiclone"],
  forms: ["Tablets 0.5 mg and 1 mg [UK-SmPC]."],
  moa: "Enhances GABA-A receptor activity [UNVERIFIED-KNOWLEDGE].",
  pk: ["Short half-life hypnotic [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Short-term treatment of disabling or distressing insomnia [UK-SmPC]."], paed: ["Not evaluated in children [UK-SmPC]."] },
  adult: [["Insomnia", "0.5–1.5 mg before bed; lowest dose for shortest time — a few days to 2 weeks, max 4 weeks including taper [UK-SmPC]."]],
  paed: { tiers: ["Not evaluated [UK-SmPC]."], transition: "Adults.", calcNote: "Fixed-dose calculator." },
  adj: { hepatic: "Reduce dose in hepatic insufficiency; contraindicated if severe [UK-SmPC].", other: "Elderly: lower dose; mild–moderate respiratory insufficiency: reduce dose [UK-SmPC]." },
  tox: { human: "Drowsiness, confusion, lethargy; ataxia, hypotension, respiratory depression, coma — worse with alcohol or other depressants [UK-SmPC].", animal: LD, manage: "Supportive; flumazenil only with care [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Severe respiratory insufficiency; sleep apnoea [UK-SmPC].", "Myasthenia gravis [UK-SmPC].", "Severe hepatic failure [UK-SmPC].", "Benzodiazepine hypersensitivity [UK-SmPC]."],
  ae: { common: ["Muscle weakness, fatigue, daytime drowsiness [UK-SmPC]."], serious: ["Dependence and withdrawal [UK-SmPC]", "Respiratory depression with opioids [UK-SmPC]", "Falls in elderly [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Plan to stop before starting; taper [UK-SmPC]."],
  local: notBT("Diazepam is the NEML benzodiazepine."),
  calc: [
    { drug: "lormetazepam", indication_id: "ins", label: "Insomnia — 0.5–1 mg at bedtime (max 1.5 mg)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 0.5, value_max: 1, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_daily: 1.5, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 0.5, unit: "mg", whole: true }], rounding: "Whole 0.5 mg tablets", flags: ["Max 4 weeks including taper", "Elderly: lowest dose"], sources: ["UK-SmPC"] }
  ],
  sources: [UK("Lormetazepam 0.5 mg tablets", 5269, "19 Mar 2026"), NEML_SRC],
  dose: { tagline: "Short-acting sleeping tablet — 0.5–1.5 mg at night for a few days to 2 weeks (max 4 weeks).",
    cautionTitle: "Risks from use with opioids", caution: "Concomitant use of lormetazepam and opioids may result in sedation, respiratory depression, coma and death. Because of these risks, concomitant prescribing of sedative medicines such as benzodiazepines or related drugs such as lormetazepam with opioids should be reserved for patients for whom alternative treatment options are not possible. If a decision is made to prescribe lormetazepam concomitantly with opioids, the lowest effective dose should be used, and the duration of treatment should be as short as possible. The patients should be followed closely for signs and symptoms of respiratory depression and sedation [UK-SmPC].",
    adult: [{ ind: "Insomnia", text: "0.5–1.5 mg nocte ≤ 4 wk.", calc: ["ins"] }],
    child: [{ ind: "—", text: "Not evaluated." }] }
});

})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-11 */
(function(){ const B = {"buserelin":{"IN":[["Supradopin","Serum Institute Of India Private Limited","Supradopin 0.5 Mg Injection 0.5 Ml"]],"BD":[],"src":["https://pharmeasy.in/online-medicine-order/supradopin-0-5-mg-injection-0-5-ml-3742194"]},"propantheline":{"IN":[],"BD":[["Prokind","Beacon Pharmaceuticals PLC","15 mg"],["Propa","Labaid Pharma Ltd","15 mg"],["Thelin","Incepta Pharmaceuticals Ltd","15 mg"]],"src":["https://medex.com.bd/brands/1381/prokind-15-mg-tablet","https://medex.com.bd/brands/23933/propa-15-mg-tablet","https://medex.com.bd/brands/29779/thelin-15-mg-tablet"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
