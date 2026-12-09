/* Clinical Disease Guide — Drug monograph database, batch CU-47 (10 Dec 2026): estriol, clomethiazole, promazine, indoramin, oxybuprocaine.
   Deferred "no current FDA label" drugs sourced from UK SmPCs (eMC).
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-47 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const EMC = id => "https://www.medicines.org.uk/emc/product/" + id + "/smpc";
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });

FDB_M("estriol", {
  inn: "Estriol", atc: "G03CA04", cls: "Natural oestrogen (vaginal)", risk: "Standard",
  linked: ["estradiol"],
  forms: ["Vaginal cream 1 mg/g — one applicator 0.5 g = 0.5 mg [UK-SmPC].", "Pessary 0.5 mg [UK-SmPC-2]."],
  moa: "Short-acting oestrogen that restores vaginal epithelium [UNVERIFIED-KNOWLEDGE].",
  pk: ["Twice-weekly pessaries keep systemic levels near the postmenopausal range; added progestogen not recommended [UK-SmPC-2]."],
  ind: { adult: ["Vaginal atrophy from oestrogen deficiency after menopause [UK-SmPC].", "Before and after vaginal surgery [UK-SmPC]."], paed: ["Not applicable [NEP]."] },
  adult: [["Atrophic vaginitis", "One applicator (0.5 mg) or one pessary daily for up to 4 weeks, then reduce to maintenance, e.g. twice weekly [UK-SmPC] [UK-SmPC-2]."], ["Pre-surgery", "Daily for 2 weeks before [UK-SmPC]."], ["Post-surgery", "After at least 2 weeks, twice weekly [UK-SmPC]."], ["Missed dose", "Skip if > 12 h late; never two doses in one day [UK-SmPC]."]],
  paed: { tiers: ["Not applicable [NEP]."], transition: "Adults.", calcNote: "Vaginal — no calculator." },
  adj: { other: "Lowest dose for the shortest time [UK-SmPC-2]." },
  tox: { human: "Oral overdose: nausea, vomiting, withdrawal bleeding [UK-SmPC].", animal: "Very low acute toxicity in animals [UK-SmPC].", manage: "Symptomatic [UK-SmPC]." },
  contra: ["Breast cancer or oestrogen-dependent tumours [UK-SmPC].", "Undiagnosed genital bleeding; untreated endometrial hyperplasia [UK-SmPC].", "VTE, thrombophilia, recent arterial thrombosis (angina, MI) [UK-SmPC].", "Active liver disease; porphyria [UK-SmPC]."],
  ae: { common: ["Local irritation, breast tenderness [UNVERIFIED-KNOWLEDGE]."], serious: ["Endometrial hyperplasia with prolonged use [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Investigate any vaginal bleeding [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Specialist gynaecology supply."),
  calc: [],
  sources: [["UK-SmPC", "Estriol 1 mg/g cream — SmPC, eMC product 5384, revised Jul 2025", EMC(5384)], ["UK-SmPC-2", "Estriol 0.5 mg pessary — SmPC, eMC product 15128, revised Jul 2025", EMC(15128)], NEML_SRC],
  dose: { tagline: "Vaginal oestrogen for postmenopausal atrophy — 0.5 mg nightly up to 4 weeks, then twice weekly.",
    adult: [{ ind: "Vaginal atrophy", text: "0.5 mg daily ≤ 4 weeks, then twice weekly." }],
    child: [{ ind: "—", text: "Not applicable." }] }
});

FDB_M("clomethiazole", {
  inn: "Clomethiazole", atc: "N05CM02", cls: "Short-acting hypnotic/sedative with anticonvulsant effect", risk: "Standard",
  linked: ["chlordiazepoxide", "diazepam"],
  forms: ["Capsules 192 mg (Heminevrin) [UK-SmPC].", "Oral syrup [UNVERIFIED-KNOWLEDGE]."],
  moa: "Enhances GABA-A receptor activity [UNVERIFIED-KNOWLEDGE].",
  pk: ["Swallow capsules whole with water [UK-SmPC].", "Liver metabolism; overdose worse with alcoholic liver disease [UK-SmPC]."],
  ind: { adult: ["Restlessness and agitation in the elderly [UK-SmPC].", "Short-term severe insomnia in the elderly [UK-SmPC].", "Alcohol withdrawal under close hospital supervision [UK-SmPC]."], paed: ["Not established under 18 years [UK-SmPC]."] },
  adult: [["Agitation (elderly)", "1 capsule (192 mg) three times daily [UK-SmPC]."], ["Insomnia (elderly)", "1–2 capsules at bedtime; try 1 first [UK-SmPC]."], ["Alcohol withdrawal", "Start 2–4 capsules, repeat after some hours if needed; day 1: 9–12 capsules in 3–4 doses; day 2: 6–8; day 3: 4–6; days 4–6: taper; not beyond 9 days [UK-SmPC]."]],
  paed: { tiers: ["Not established [UK-SmPC]."], transition: "Adults.", calcNote: "Capsule counts." },
  adj: { other: "Reduce with other CNS depressants — fatal cardiorespiratory collapse reported [UK-SmPC]." },
  tox: { human: "Coma, respiratory depression, hypotension, hypothermia, airway secretions and pneumonia; worse with alcohol or liver disease [UK-SmPC].", animal: LD, manage: "Supportive as for barbiturate overdose; haemoperfusion ineffective [UK-SmPC]." },
  contra: ["Hypersensitivity [UK-SmPC].", "Acute pulmonary insufficiency [UK-SmPC]."],
  ae: { common: ["Nasal irritation, sneezing, drowsiness [UNVERIFIED-KNOWLEDGE]."], serious: ["Respiratory depression [UK-SmPC]", "Dependence with prolonged use [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Sedation — patient should be rousable [UK-SmPC]."],
  local: notBT("Chlordiazepoxide or diazepam for alcohol withdrawal per NEML."),
  calc: [
    { drug: "clomethiazole", indication_id: "agitation", label: "Agitation (elderly) — 192 mg three times daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 192, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 192, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "capsule", strength: 192, unit: "mg", whole: true }], rounding: "1 capsule", flags: ["Review and stop as soon as possible"], sources: ["UK-SmPC"] },
    { drug: "clomethiazole", indication_id: "insomnia", label: "Insomnia (elderly) — 192–384 mg at bedtime", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 192, value_max: 384, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 384, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "capsule", strength: 192, unit: "mg", whole: true }], rounding: "1–2 capsules", flags: ["Try 1 capsule first"], sources: ["UK-SmPC"] },
    { drug: "clomethiazole", indication_id: "alcohol", label: "Alcohol withdrawal, day 1 — 9–12 capsules/day in 3 doses", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 1728, value_max: 2304, unit: "mg", per: "day" }, divided_doses: 3, interval_h: 8, caps: { max_daily: 2304, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "capsule", strength: 192, unit: "mg", whole: true }], rounding: "3–4 capsules per dose",
      flags: ["Hospital supervision", "Day 2: 6–8 caps; day 3: 4–6; then taper", "Max 9 days", "Not with alcohol or benzodiazepines"], sources: ["UK-SmPC"] }
  ],
  sources: [["UK-SmPC", "Clomethiazole 192 mg capsules — SmPC, eMC product 14837, revised 19 Aug 2021", EMC(14837)], NEML_SRC],
  dose: { tagline: "Sedative for elderly agitation/insomnia and supervised alcohol withdrawal — 192 mg capsules; dangerous with alcohol and other sedatives.",
    adult: [{ ind: "Agitation (elderly)", text: "192 mg TDS.", calc: ["agitation"] }, { ind: "Insomnia (elderly)", text: "192–384 mg nocte.", calc: ["insomnia"] }, { ind: "Alcohol withdrawal", text: "Day 1: 9–12 caps/day, then taper.", calc: ["alcohol"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("promazine", {
  inn: "Promazine", atc: "N05AA03", cls: "Phenothiazine antipsychotic (low potency)", risk: "Standard",
  linked: ["chlorpromazine", "haloperidol"],
  forms: ["Oral syrup 25 mg/5 mL [UK-SmPC] and 50 mg/5 mL [UK-SmPC-2]."],
  moa: "Dopamine D2 blockade with sedative antihistamine effects [UNVERIFIED-KNOWLEDGE].",
  pk: ["Usually every 6–8 h; a single bedtime dose may suffice [UK-SmPC]."],
  ind: { adult: ["Short-term adjunct for moderate–severe agitation and restlessness with risk of harm [UK-SmPC]."], paed: ["Not recommended [UK-SmPC]."] },
  adult: [["Adults", "100–200 mg up to four times daily [UK-SmPC]."], ["Elderly", "25 mg initially, up to 50 mg four times daily [UK-SmPC]."]],
  paed: { tiers: ["Not recommended [UK-SmPC]."], transition: "Adults.", calcNote: "Fixed." },
  adj: { other: "Withdraw gradually [UK-SmPC]. Caution with liver disease, blood dyscrasias, heart disease and QT risk [UK-SmPC]." },
  tox: { human: "Deep sleep, hypotension, sometimes excitement then seizures [UK-SmPC].", animal: LD, manage: "Treat seizures and hypotension; rewarm slowly [UK-SmPC]." },
  contra: ["Hypersensitivity to phenothiazines [UK-SmPC].", "Coma or CNS depression; bone marrow depression; phaeochromocytoma [UK-SmPC].", "Breastfeeding; pregnancy unless compelling [UK-SmPC]."],
  ae: { common: ["Sedation, dry mouth, postural hypotension [UNVERIFIED-KNOWLEDGE]."], serious: ["QT prolongation [UK-SmPC]", "Stroke and death in elderly with dementia [UK-SmPC]", "Extrapyramidal effects, neuroleptic malignant syndrome [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["ECG if cardiac risk; blood count if fever or infection [UK-SmPC]."],
  local: notBT("Chlorpromazine or haloperidol per NEML."),
  calc: [
    { drug: "promazine", indication_id: "adult", label: "Agitation — 100–200 mg up to four times daily", route: "PO", population: pop(216, 779.999, null, null),
      basis: "fixed", dose: { value: 100, value_max: 200, unit: "mg", per: "dose" }, interval_h: 6, caps: { max_single: 200, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "oral syrup", strength: 10, unit: "mg/mL" }], rounding: "0.5 mL", flags: ["Start low and step up", "Short term"], sources: ["UK-SmPC"] },
    { drug: "promazine", indication_id: "elderly", label: "Agitation, 65 y and over — 25 mg, up to 50 mg four times daily", route: "PO", population: pop(780, null, null, null),
      basis: "fixed", dose: { value: 25, value_max: 50, unit: "mg", per: "dose" }, interval_h: 6, caps: { max_single: 50, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "oral syrup", strength: 5, unit: "mg/mL" }], rounding: "0.5 mL", flags: ["Dementia: increased stroke and death risk"], sources: ["UK-SmPC"] }
  ],
  sources: [["UK-SmPC", "Promazine hydrochloride 25 mg/5 mL oral syrup — SmPC, eMC product 6697, revised 7 Mar 2025", EMC(6697)], ["UK-SmPC-2", "Promazine hydrochloride 50 mg/5 mL oral syrup — SmPC, eMC product 6698", EMC(6698)], NEML_SRC],
  dose: { tagline: "Sedating phenothiazine for short-term agitation — 100–200 mg up to QDS (elderly 25–50 mg QDS).",
    adult: [{ ind: "Agitation", text: "100–200 mg up to QDS.", calc: ["adult"] }, { ind: "≥ 65 y", text: "25–50 mg up to QDS.", calc: ["elderly"] }],
    child: [{ ind: "—", text: "Not recommended." }] }
});

FDB_M("indoramin", {
  inn: "Indoramin", atc: "C02CA02", cls: "Alpha-1 adrenoceptor blocker", risk: "Standard",
  linked: ["tamsulosin", "doxazosin", "prazosin"],
  forms: ["Tablets 20 mg (Doralese) [UK-SmPC]."],
  moa: "Blocks alpha-1 receptors in prostate and bladder neck [UNVERIFIED-KNOWLEDGE].",
  pk: ["Oral [UK-SmPC]."],
  ind: { adult: ["Urinary outflow obstruction from benign prostatic hyperplasia [UK-SmPC]."], paed: ["Not recommended [UK-SmPC]."] },
  adult: [["BPH", "20 mg twice daily; increase by 20 mg every 2 weeks to max 100 mg/day [UK-SmPC]."], ["Elderly", "20 mg at night may be enough [UK-SmPC]."]],
  paed: { tiers: ["Not recommended [UK-SmPC]."], transition: "Adults.", calcNote: "Fixed." },
  adj: { renal: "Caution [UK-SmPC].", hepatic: "Caution [UK-SmPC]." },
  tox: { human: "Deep sedation, coma, hypotension, fits; hypothermia [UK-SmPC].", animal: LD, manage: "Support ventilation and circulation; diazepam for fits; rewarm slowly [UK-SmPC]." },
  contra: ["Hypersensitivity [UK-SmPC].", "Established heart failure [UK-SmPC].", "Current MAOI treatment [UK-SmPC]."],
  ae: { common: ["Sedation, dizziness, dry mouth, nasal congestion, failure of ejaculation [UNVERIFIED-KNOWLEDGE]."], serious: ["Extrapyramidal disorders (rare) [UK-SmPC]", "First-dose hypotension [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["BP; drowsiness [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Tamsulosin or doxazosin where stocked."),
  calc: [
    { drug: "indoramin", indication_id: "adult", label: "BPH — 20 mg twice daily (max 100 mg/day)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 20, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_daily: 100, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 20, unit: "mg", whole: true }], rounding: "1 tablet",
      flags: ["Step up 20 mg every 2 weeks", "Elderly: 20 mg at night may suffice", "Drowsiness — care driving"], sources: ["UK-SmPC"] }
  ],
  sources: [["UK-SmPC", "Doralese Tiltab (indoramin) 20 mg tablets — SmPC, eMC product 6666, revised 15 Feb 2025", EMC(6666)], NEML_SRC],
  dose: { tagline: "Alpha-blocker for BPH — 20 mg twice daily, up to 100 mg/day; sedating; not in heart failure.",
    adult: [{ ind: "BPH", text: "20 mg BD; max 100 mg/day.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not recommended." }] }
});

FDB_M("oxybuprocaine", {
  inn: "Oxybuprocaine", atc: "S01HA02", cls: "Topical ocular anaesthetic (ester)", risk: "Standard",
  linked: ["proxymetacaine", "tetracaine"],
  forms: ["Eye drops 0.4% single-use (Minims) [UK-SmPC]."],
  moa: "Blocks corneal nerve conduction [UNVERIFIED-KNOWLEDGE].",
  pk: ["Onset about 1 min; corneal sensation back in about 1 h [UK-SmPC]."],
  ind: { adult: ["Topical anaesthesia of the eye [UK-SmPC]."], paed: ["Children, same dosing [UK-SmPC]."] },
  adult: [["Tonometry", "1 drop; works after 1 min [UK-SmPC]."], ["Contact lens fitting", "A second drop after 90 s [UK-SmPC]."], ["Corneal foreign body / meibomian cyst", "3 drops 90 s apart [UK-SmPC]."]],
  paed: { tiers: ["Same as adults [UK-SmPC]."], transition: "Same at all ages.", calcNote: "Drops — no calculator." },
  adj: { other: "Protect the numb eye from dust and infection; repeated use damages the cornea [UK-SmPC]." },
  tox: { human: "Overdose unlikely with recommended use [UK-SmPC].", animal: LD, manage: "Supportive [NEP]." },
  contra: ["Hypersensitivity [UK-SmPC]."],
  ae: { common: ["Stinging, blurred vision [UK-SmPC]."], serious: ["Corneal damage with prolonged use [UK-SmPC]"] },
  monitor: ["Never supply for patients to use at home [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Proxymetacaine or tetracaine eye drops where stocked."),
  calc: [],
  sources: [["UK-SmPC", "Minims oxybuprocaine hydrochloride 0.4% w/v — SmPC, eMC product 3739, revised May 2019", EMC(3739)], NEML_SRC],
  dose: { tagline: "Eye-numbing drop — 1 drop for tonometry, up to 3 drops 90 s apart for foreign body removal.",
    adult: [{ ind: "Eye anaesthesia", text: "1–3 drops, 90 s apart." }],
    child: [{ ind: "Eye anaesthesia", text: "As adults." }] }
});

})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-09 */
(function(){ const B = {"oxybuprocaine":{"IN":[],"BD":[["Buprocaine","General Pharmaceuticals Ltd","0.4%"],["Oxycaine","Reman Drug Laboratories Ltd","0.4%"]],"src":["https://medex.com.bd/brands/16226/buprocaine-04-eye-drop","https://medex.com.bd/brands/16228/oxycaine-04-eye-drop"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
