/* Clinical Disease Guide — Drug monograph database, batch FX-102 (12 Dec 2026): fluocortolone (with cinchocaine), pyritinol, vincamine, furazolidone, carbazochrome.
   No US or UK labels exist. Sources: French BDPM RCP and Romanian ANM RCPs (translated, tag EU-SmPC).
   Research copies in _work/research/intl3/ and intl4/. Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-102 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const ADULT = pop(216, null, null, null);
const EU = (t, url, rev) => ["EU-SmPC", t + " — " + rev, url];
const FI = "Fachinfo-Service (Germany)";
const BD = "BDPM (France), RCP updated 30/11/2026", BU = id => "https://base-donnees-publique.medicaments.gouv.fr/medicament/" + id + "/extrait";
const AN = "ANM (Romania)", AU = f => "https://www.anm.ro/_/_RCP/" + f + ".pdf";

FDB_M("fluocortolone", {
  inn: "Fluocortolone (pivalate + caproate) with cinchocaine — rectal", atc: "C05AA08 D07AC05 D07XC05 H02AB03", cls: "Corticosteroid + local anaesthetic (anorectal)",
  linked: ["cinchocaine", "hydrocortisone", "lidocaine"],
  forms: ["Suppository: fluocortolone pivalate 0.612 mg + fluocortolone caproate 0.630 mg + cinchocaine HCl 1 mg; rectal ointment (Ultraproct) [EU-SmPC]."],
  moa: "Topical corticosteroid reduces inflammation and itch; cinchocaine gives local anaesthesia [UNVERIFIED-KNOWLEDGE].",
  pk: ["Local action; CYP3A inhibitors may raise systemic steroid exposure [EU-SmPC]."],
  ind: { adult: ["Painful and itchy anal conditions, especially acute haemorrhoids [EU-SmPC]."], paed: ["Not stated [NEP]."] },
  adult: [["Suppository", "1 a day; in an acute attack 2–3 on the first day [EU-SmPC]."], ["Duration", "Short; stop and examine if not settling quickly [EU-SmPC]."]],
  paed: { tiers: ["Not stated [NEP]."], transition: "Adults.", calcNote: "Rectal topical — no calculator." },
  adj: { preg: "Avoid in pregnancy and breastfeeding (no usable data) [EU-SmPC].", other: "Avoid CYP3A inhibitors incl. cobicistat unless benefit outweighs risk; suppository base can weaken latex condoms [EU-SmPC]." },
  tox: { human: "Acute poisoning not expected from rectal use; if swallowed, cinchocaine systemic effects predominate [EU-SmPC].", animal: LD, manage: "Symptomatic [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to the active substances or excipients [EU-SmPC]."],
  ae: { common: ["Local skin allergy (rare) [EU-SmPC]."], serious: ["Skin atrophy with use over 4 weeks [EU-SmPC]", "Blurred vision — check for cataract, glaucoma, central serous chorioretinopathy [EU-SmPC]"] },
  monitor: ["Proctological examination if symptoms persist [EU-SmPC]."],
  local: notBT("Hydrocortisone-based haemorrhoid preparations are alternatives [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [EU("Ultraproct, suppositoire (France) — RCP, translated from French", BU("63394747"), BD), NEML_SRC],
  dose: { tagline: "Steroid plus anaesthetic suppository for acute haemorrhoids — 1 daily (2–3 on day 1), short course only.",
    cautionTitle: "Treat the cause",
    caution: "This product does not replace specific treatment of the anal disease. If symptoms do not settle quickly, stop and perform a proctological examination. Not indicated in bacterial, fungal, viral or parasitic anal disease without specific anti-infective treatment. Visual disturbance can occur with systemic or topical corticosteroids [EU-SmPC, translated].",
    adult: [{ ind: "Haemorrhoids", text: "1 supp daily (2–3 on first day)." }],
    child: [{ ind: "—", text: "Not stated." }] }
});

FDB_M("pyritinol", {
  inn: "Pyritinol (dihydrochloride)", atc: "N06BX02", cls: "Nootropic (pyridoxine derivative)",
  linked: ["piracetam", "vinpocetine", "penicillamine"],
  forms: ["Coated tablets 100 mg (Piritinol Arena; Encephabol) [EU-SmPC]."],
  moa: "Improves neuronal glucose use; slow-acting antirheumatic effect in rheumatoid arthritis [EU-SmPC].",
  pk: ["Oral bioavailability about 85%; half-life about 2.5 h; renal excretion [EU-SmPC]."],
  ind: { adult: ["Symptomatic treatment of neurosensory and neuropsychic disorders in chronic cerebrovascular insufficiency, after head injury or stroke, encephalitis, intoxication; mental asthenia [EU-SmPC].", "Background therapy of rheumatoid arthritis [EU-SmPC]."], paed: ["Psychomotor delay and behaviour disorders in children [EU-SmPC]."] },
  adult: [["Cerebral", "200 mg three times daily for several weeks [EU-SmPC]."], ["Rheumatoid arthritis", "400–600 mg daily in 3 doses, long-term [EU-SmPC]."]],
  paed: { tiers: ["Children: 50–300 mg daily [EU-SmPC]."], transition: "Adult dose for adults.", calcNote: "Adult calculator only (child range not weight-based)." },
  adj: { renal: "Contraindicated in renal failure or proteinuric nephropathy [EU-SmPC].", hepatic: "Contraindicated in hepatic failure [EU-SmPC].", preg: "Not recommended in pregnancy or breastfeeding [EU-SmPC].", other: "Cross-sensitivity with pyridoxine and penicillamine [EU-SmPC]." },
  tox: { human: "Exaggerated adverse effects [EU-SmPC].", animal: LD, manage: "Symptomatic and supportive [EU-SmPC]." },
  contra: ["Hypersensitivity to pyritinol, pyridoxine or penicillamine; renal failure, proteinuric or haematuric nephropathy; hepatic failure; blood disorders; SLE; myasthenia; severe skin disease [EU-SmPC]."],
  ae: { common: ["Agitation and insomnia (more in children), irritability, headache, nausea, rash (rare) [EU-SmPC]."], serious: ["With long use in RA: proteinuria (> 1 g/24 h — stop), bullous eruptions, polymyositis, myasthenia, thrombocytopenia, leucopenia, agranulocytosis [EU-SmPC]"] },
  monitor: ["Urine protein and blood count during long-term (RA) use [EU-SmPC].", "Avoid evening doses if insomnia [EU-SmPC]."],
  local: notBT(),
  calc: [
    { drug: "pyritinol", indication_id: "adult", label: "Cerebral insufficiency — 200 mg three times daily (adult; RA 400–600 mg/day)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 200, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 200, max_daily: 600, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "coated tablet", strength: 100, unit: "mg", whole: true }], rounding: "Whole tablet", flags: ["Not at bedtime (insomnia)", "Long term: urine protein, blood count"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Piritinol Arena 100 mg drajeuri (Romania) — RCP, translated from Romanian", AU("rcp_3248_18.03.03"), "Apr 2007 (" + AN + ")"), NEML_SRC],
  dose: { tagline: "Pyridoxine-derived nootropic — 200 mg three times daily for weeks; also slow-acting antirheumatic.",
    cautionTitle: "Long-term use",
    caution: "During long-term use (rheumatoid arthritis) proteinuria (values above 1 g/24 h require stopping), bullous eruptions, polymyositis, myasthenia, thrombocytopenia, leucopenia and agranulocytosis have been reported. Contraindicated in renal or hepatic failure, blood disorders, SLE and myasthenia. Central excitation, more common in children, requires dose reduction and avoiding bedtime doses [EU-SmPC, translated].",
    adult: [{ ind: "Cerebral insufficiency", text: "200 mg TDS for weeks.", calc: ["adult"] }, { ind: "Rheumatoid arthritis", text: "400–600 mg/day in 3 doses." }],
    child: [{ ind: "Psychomotor delay", text: "50–300 mg/day." }] }
});

FDB_M("vincamine", {
  inn: "Vincamine", atc: "C04AX07", cls: "Vinca minor alkaloid (cerebral vasodilator)",
  linked: ["vinpocetine", "piracetam"],
  forms: ["Coated tablets 10 mg (Vincamină) [EU-SmPC]."],
  moa: "Musculotropic vasodilator; increases cerebral blood flow and neuronal metabolism [EU-SmPC].",
  pk: ["Rapid oral absorption; urinary excretion unchanged and as 5 metabolites; effect about 1 h [EU-SmPC]."],
  ind: { adult: ["Symptomatic treatment of chronic pathological cognitive and neurosensory deficit in the elderly (not Alzheimer's or other dementias) [EU-SmPC]."], paed: ["Not established [EU-SmPC]."] },
  adult: [["Usual", "20 mg (2 tablets) 2–3 times daily with meals; max 60 mg/day; swallow whole [EU-SmPC]."]],
  paed: { tiers: ["Not established [EU-SmPC]."], transition: "Adults.", calcNote: "No child calculator." },
  adj: { preg: "Insufficient data [EU-SmPC].", other: "Torsades risk — correct potassium; avoid with other QT-prolonging or torsadogenic drugs, hypokalaemia-causing drugs, bradycardia [EU-SmPC]." },
  tox: { human: "Large doses: hepatic and/or renal failure [EU-SmPC].", animal: LD, manage: "Clinical and ECG monitoring; supportive; no antidote [EU-SmPC]." },
  contra: ["Hypersensitivity; brain tumour with intracranial hypertension [EU-SmPC]."],
  ae: { common: ["Not specified [EU-SmPC]."], serious: ["QT prolongation with risk of torsades de pointes [EU-SmPC]"] },
  monitor: ["Potassium before starting; ECG if bradycardia, AV block or arrhythmia [EU-SmPC]."],
  local: notBT(),
  calc: [
    { drug: "vincamine", indication_id: "adult", label: "Chronic cognitive deficit in elderly — 20 mg 2–3 times daily with meals (max 60 mg/day)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 20, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 20, max_daily: 60, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "coated tablet", strength: 10, unit: "mg", whole: true }], rounding: "Whole tablets", flags: ["Torsades risk — check potassium", "Not for Alzheimer's"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Vincamină 10 mg drajeuri (Romania) — RCP, translated from Romanian", AU("RCP_9088_27.06.16"), "Apr 2026 (" + AN + ")"), NEML_SRC],
  dose: { tagline: "Cerebral vasodilator for chronic cognitive deficit in the elderly — 20 mg 2–3 times daily, max 60 mg; QT risk.",
    cautionTitle: "Torsades de pointes",
    caution: "Vincamine can provoke torsades de pointes. Conditions favouring it must be considered: hypokalaemia (correct before starting), bradycardia, atrioventricular conduction disorders and other arrhythmias, especially bradyarrhythmias — use with caution under close supervision [EU-SmPC, translated].",
    adult: [{ ind: "Cognitive deficit (elderly)", text: "20 mg BD–TDS; max 60 mg/day.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("furazolidone", {
  inn: "Furazolidone", atc: "G01AX06", cls: "Nitrofuran intestinal antibacterial/antiprotozoal",
  linked: ["metronidazole", "tinidazole", "nitrofurantoin"],
  forms: ["Tablets 25 mg and 100 mg (Furazolidonă Arena / Forte) [EU-SmPC]."],
  moa: "Bactericidal nitrofuran; active against Vibrio cholerae, Campylobacter, E. coli, Salmonella, Shigella, staphylococci and Giardia [EU-SmPC].",
  pk: ["Poorly absorbed; rapid hepatic metabolism; 65% urinary excretion [EU-SmPC]."],
  ind: { adult: ["Infectious enteritis and enterocolitis, food poisoning, bacillary dysentery, giardiasis; also trichomoniasis and cholera [EU-SmPC]."], paed: ["Weight-based; tablets crushed into suspension; not for infants under 1 month [EU-SmPC]."] },
  adult: [["Cholera / enteric infection", "100 mg four times daily (every 6 h) for 5–7 days [EU-SmPC]."], ["Giardiasis", "100 mg four times daily for 7–10 days [EU-SmPC]."]],
  paed: { tiers: ["1.25 mg/kg four times daily (every 6 h) for 5–7 days; giardiasis up to 10 days [EU-SmPC].", "Under 6 y: crush tablets into a suspension [EU-SmPC].", "Under 1 month: contraindicated (haemolytic anaemia) [EU-SmPC]."], transition: "Adult dose for adults.", calcNote: "Child calculator 1.25 mg/kg q6h." },
  adj: { renal: "Caution; contraindicated in severe renal failure [EU-SmPC].", hepatic: "Caution [EU-SmPC].", preg: "Not recommended; contraindicated in the third trimester and when breastfeeding infants under 1 month (haemolysis) [EU-SmPC].", other: "No alcohol during and for 4 days after (disulfiram-like); avoid tyramine-rich foods (hypertension) [EU-SmPC]." },
  tox: { human: "Headache, nausea, vomiting, fever, arthralgia, tachycardia, hypertension, tachypnoea [EU-SmPC].", animal: LD, manage: "Gastric lavage, activated charcoal, supportive [EU-SmPC]." },
  contra: ["Hypersensitivity to furazolidone or other nitrofurans; G6PD deficiency; third trimester; breastfeeding infants under 1 month; infants under 1 month; severe renal failure [EU-SmPC]."],
  ae: { common: ["Generally well tolerated; effects resolve on dose reduction [EU-SmPC]."], serious: ["Haemolytic anaemia in G6PD deficiency or neonates [EU-SmPC]", "Disulfiram-like reaction with alcohol [EU-SmPC]"] },
  monitor: ["Giardiasis: 3 stool examinations 3–4 weeks apart after treatment [EU-SmPC]."],
  local: notBT("Metronidazole or tinidazole for giardiasis; azithromycin or ciprofloxacin for dysentery per STG [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "furazolidone", indication_id: "adult", label: "Enteric infection / giardiasis — 100 mg every 6 h (adult; 5–10 days)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 100, unit: "mg", per: "dose" }, interval_h: 6, caps: { max_single: 100, max_daily: 400, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 100, unit: "mg" }, { form: "tablet", strength: 25, unit: "mg" }], rounding: "Whole 25 mg tablets", flags: ["No alcohol for 4 days after", "Not in G6PD deficiency"], sources: ["EU-SmPC"] },
    { drug: "furazolidone", indication_id: "child", label: "Child enteric infection — 1.25 mg/kg every 6 h (5–7 days; giardiasis up to 10)", route: "PO", population: pop(1, 216, null, null),
      basis: "mg_per_kg", dose: { value: 1.25, unit: "mg", per: "kg" }, interval_h: 6, caps: { max_single: 100, max_daily: 400, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "tablet", strength: 25, unit: "mg" }], rounding: "Quarter tablet (crush into suspension under 6 y)", flags: ["Not under 1 month", "Not in G6PD deficiency"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Furazolidonă Arena 25 mg / Furazolidonă Forte Arena 100 mg comprimate (Romania) — RCP, translated from Romanian", AU("RCP_11948_11.06.19"), "Jun 2019 (" + AN + ")"), NEML_SRC],
  dose: { tagline: "Nitrofuran for dysentery, cholera and giardiasis — adult 100 mg every 6 h, child 1.25 mg/kg every 6 h; no alcohol.",
    cautionTitle: "G6PD, newborns and alcohol",
    caution: "Contraindicated in G6PD deficiency, in the last trimester of pregnancy, in infants under 1 month and in women breastfeeding infants under 1 month (risk of haemolytic anaemia). Alcohol is not recommended during treatment and for 4 days after (disulfiram-type reactions), nor thiamine-containing foods (risk of hypertension) [EU-SmPC, translated].",
    adult: [{ ind: "Enteric infection", text: "100 mg q6h × 5–7 d (giardiasis 7–10 d).", calc: ["adult"] }],
    child: [{ ind: "Enteric infection", text: "1.25 mg/kg q6h × 5–7 d.", calc: ["child"] }] }
});

FDB_M("carbazochrome", {
  inn: "Carbazochrome", atc: "B02BX02", cls: "Capillary haemostatic",
  linked: ["etamsylate", "tranexamic-acid"],
  forms: ["Injection 1.5 mg/5 mL ampoule, IM/SC/IV infusion (Adrenostazin); oral forms in some countries [EU-SmPC]."],
  moa: "Capillary-stabilising haemostatic: shortens bleeding time without affecting coagulation or fibrinolysis [EU-SmPC].",
  pk: ["Rapid urinary excretion as inactive metabolites [EU-SmPC]."],
  ind: { adult: ["With other haemostatics: prevention of capillary bleeding in minor surgery (especially ENT); bleeding from capillary fragility in liver disease; purpura from low capillary resistance; skin and mucosal bleeding; adjunct in metrorrhagia [EU-SmPC]."], paed: ["Caution, especially in small children [EU-SmPC]."] },
  adult: [["Usual", "1–3 ampoules (1.5–4.5 mg) daily IM or SC [EU-SmPC]."], ["Surgery", "One dose the day before and 30 min before the operation [EU-SmPC]."], ["Infusion", "The label also gives an infusion dose for moderate bleeding; not reproduced here because it does not match the ampoule strength [NEP]."]],
  paed: { tiers: ["No specific dose given; caution in children [EU-SmPC]."], transition: "Adults.", calcNote: "Adult calculator only." },
  adj: { preg: "Not recommended in pregnancy and breastfeeding [EU-SmPC].", other: "Contains benzoate — may raise neonatal jaundice risk; may give false-positive urobilinogen tests [EU-SmPC]." },
  tox: { human: "Excessive IV doses may cause ventricular fibrillation (heart disease) or acute MI (ischaemic heart disease) [EU-SmPC].", animal: LD, manage: "Supportive; cardiac monitoring [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity [EU-SmPC]."],
  ae: { common: ["Injection-site pain and induration (hypertonic solution) [EU-SmPC]."], serious: ["Hypersensitivity rash — stop [EU-SmPC]"] },
  monitor: ["Inject carefully to avoid nerves and vessels; rotate sites [EU-SmPC]."],
  local: notBT("Tranexamic acid is the usual haemostatic [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "carbazochrome", indication_id: "adult", label: "Capillary bleeding — 1.5 mg (1 ampoule) IM/SC, up to 3 ampoules a day (adult)", route: "IM", population: ADULT,
      basis: "fixed", dose: { value: 1.5, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 1.5, max_daily: 4.5, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "ampoule", strength: 0.3, unit: "mg/mL" }], rounding: "Whole ampoule (5 mL)", flags: ["Adjunct to other haemostatics", "Painful (hypertonic)"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Adrenostazin 1,5 mg/5 ml soluție injectabilă/perfuzabilă (Romania) — RCP, translated from Romanian", AU("RCP_13065_20.03.20"), "Mar 2020 (" + AN + ")"), NEML_SRC],
  dose: { tagline: "Capillary haemostatic — 1–3 ampoules (1.5–4.5 mg) a day IM or SC, as an adjunct to other haemostatics.",
    cautionTitle: "Heart disease with IV use",
    caution: "Excessive intravenous doses may cause ventricular fibrillation (especially in patients with heart disease) and acute myocardial infarction (in ischaemic heart disease). Inject IM/SC carefully to avoid nerves and vessels; caution especially in children. Contains sodium benzoate, which may increase the risk of jaundice in newborns [EU-SmPC, translated].",
    adult: [{ ind: "Capillary bleeding", text: "1–3 amp (1.5–4.5 mg)/day IM/SC.", calc: ["adult"] }],
    child: [{ ind: "—", text: "No dose given; caution." }] }
});

})();
/* Brands — not yet checked for this batch; left empty */
(function(){ const B = {};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
