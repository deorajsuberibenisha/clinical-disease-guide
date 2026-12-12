/* Clinical Disease Guide — Drug monograph database, batch FX-109 (12 Dec 2026): betacarotene, salicylamide (combination), 4-dimethylaminophenol, clotiapine, dihydroergocristine.
   No US or UK labels exist. Sources: Polish URPL, Czech SÚKL and Spanish AEMPS SmPCs (translated, tag EU-SmPC).
   Research copies in _work/research/intl4/. Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-109 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const ADULT = pop(216, null, null, null);
const EU = (t, url, rev) => ["EU-SmPC", t + " — " + rev, url];
const FI = "Fachinfo-Service (Germany)";
const PLR = "URPL (Poland)", PU = id => "https://rejestry.ezdrowie.gov.pl/api/rpl/medicinal-products/" + id + "/characteristic";
const CZ = "SÚKL (Czech Republic)", SU = id => "https://prehledy.sukl.cz/prehledy/v1/dokumenty/" + id;
const ES = "AEMPS CIMA (Spain)", CM = k => "https://cima.aemps.es/cima/pdfs/ft/" + k + "/FT_" + k + ".pdf";

FDB_M("betacarotene", {
  inn: "Betacarotene (beta-carotene) 10 mg", atc: "A11CA02 D02BB01", cls: "Provitamin A carotenoid; photoprotective",
  linked: ["retinol"],
  forms: ["Tablets 10 mg (Beta-Karoten Amara) [EU-SmPC]."],
  moa: "Converted to vitamin A as needed; quenches singlet oxygen and free radicals, giving photoprotection [EU-SmPC]/[UNVERIFIED-KNOWLEDGE].",
  pk: ["Absorption needs dietary fat and bile; stored in fat and skin [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Prevention of vitamin A deficiency [EU-SmPC].", "Photosensitivity, including erythropoietic protoporphyria [EU-SmPC]."], paed: ["Children 7–12 years: lower dose [EU-SmPC]."] },
  adult: [["Prophylaxis", "10 mg (1 tablet) daily [EU-SmPC]."]],
  paed: { tiers: ["7–12 y: 10 mg every 2 days [EU-SmPC].", "Over 12 y: as adults [EU-SmPC]."], transition: "Adult dose from 12.", calcNote: "Adult calculator only (child dose is alternate-day)." },
  adj: { renal: "Contraindicated in severe renal failure [EU-SmPC].", hepatic: "Contraindicated in severe hepatic failure [EU-SmPC].", preg: "Not established [NEP].", other: "Smokers: high-dose beta-carotene supplements have been linked to higher lung cancer risk [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "60–180 mg/day for 2–6 weeks causes hypercarotenaemia with yellow-orange skin; harmless and reversible [EU-SmPC].", animal: LD, manage: "Stop; skin colour fades [EU-SmPC]." },
  contra: ["Hypersensitivity; severe renal or hepatic failure; hypervitaminosis A; malabsorption; diarrhoea [EU-SmPC]."],
  ae: { common: ["Yellow-orange skin (carotenodermia); mild diarrhoea [EU-SmPC]."], serious: ["Ecchymoses, arthralgia, dizziness, allergy (rare) [EU-SmPC]"] },
  monitor: ["Skin colour [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Vitamin A capsules are the programme product [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "betacarotene", indication_id: "adult", label: "Prophylaxis — 10 mg once daily (≥ 12 y)", route: "PO", population: pop(144, null, null, null),
      basis: "fixed", dose: { value: 10, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 10, max_daily: 10, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 10, unit: "mg" }], rounding: "Whole tablet", flags: ["Child 7–12 y: every 2 days"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Beta-Karoten Amara 10 mg tabletki (Poland) — ChPL, translated from Polish", PU(975), "date not printed (" + PLR + ")"), NEML_SRC],
  dose: { tagline: "Provitamin A tablet — 10 mg daily (child 7–12 y every 2 days); also photosensitivity.",
    cautionTitle: "Skin colour; liver/kidney",
    caution: "Not in severe renal or hepatic failure, hypervitaminosis A, malabsorption or diarrhoea. High doses turn the skin yellow-orange; this is harmless and reverses on stopping [EU-SmPC, translated].",
    adult: [{ ind: "Prophylaxis", text: "10 mg daily.", calc: ["adult"] }],
    child: [{ ind: "7–12 y", text: "10 mg every 2 days." }] }
});

FDB_M("salicylamide", {
  inn: "Salicylamide 300 mg + ascorbic acid 100 mg + rutoside 5 mg", atc: "N02BA05", cls: "Salicylate analgesic-antipyretic (combination)",
  linked: ["paracetamol", "ascorbic-acid", "rutoside"],
  forms: ["Tablets: salicylamide 300 mg + ascorbic acid 100 mg + rutoside 5 mg (Scorbolamid) [EU-SmPC]."],
  moa: "Salicylate analgesic and antipyretic; does not release salicylic acid [UNVERIFIED-KNOWLEDGE].",
  pk: ["Rapid absorption; extensive first-pass conjugation [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Symptoms of colds and flu: fever, headache, aches [EU-SmPC]."], paed: ["Not under 16 years [EU-SmPC]."] },
  adult: [["Over 16 y", "1–2 tablets (300–600 mg salicylamide) three times daily with food [EU-SmPC]."]],
  paed: { tiers: ["Under 16: not for use [EU-SmPC]."], transition: "From 16 years.", calcNote: "Calculator counts salicylamide." },
  adj: { renal: "Caution in renal failure [EU-SmPC].", hepatic: "Caution in liver failure [EU-SmPC].", preg: "Not in pregnancy (teratogenic in animals) or breastfeeding [EU-SmPC].", other: "Asthma and prior ulcer — caution [EU-SmPC]." },
  tox: { human: "Overdose: CNS depression, hypotension, apnoea, metabolic acidosis, hypoprothrombinaemia [EU-SmPC].", animal: LD, manage: "Emesis or gastric lavage, activated charcoal, IV fluids; supportive [EU-SmPC]." },
  contra: ["NSAID/salicylate hypersensitivity; aspirin asthma with nasal polyps; active peptic ulcer or GI inflammation; acid–base disorders; coagulopathy; G6PD deficiency; kidney stones; haemochromatosis; under 16 [EU-SmPC]."],
  ae: { common: ["Dose-related GI upset (nausea, heartburn) and CNS effects (dizziness, drowsiness) [EU-SmPC]."], serious: ["Bronchospasm in aspirin-sensitive asthma [EU-SmPC]", "GI bleeding [EU-SmPC]"] },
  monitor: ["Stop if no improvement in a few days [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Paracetamol is the usual choice [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "salicylamide", indication_id: "adult", label: "Cold/flu symptoms — 300–600 mg (1–2 tablets) three times daily (> 16 y)", route: "PO", population: pop(192, null, null, null),
      basis: "fixed", dose: { value: 300, value_max: 600, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 600, max_daily: 1800, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 300, unit: "mg", whole: true }], rounding: "Whole tablets", flags: ["Contains ascorbic acid", "Not with G6PD deficiency"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Scorbolamid tabletki (Poland) — ChPL, translated from Polish", PU(6032), "date not printed (" + PLR + ")"), NEML_SRC],
  dose: { tagline: "Salicylamide cold tablet — 1–2 tablets three times daily with food, over 16 years only.",
    cautionTitle: "Asthma, ulcer, pregnancy",
    caution: "Contraindicated in NSAID hypersensitivity, aspirin-induced asthma with nasal polyps, active peptic ulcer or GI inflammation, coagulation disorders, G6PD deficiency, kidney stones and haemochromatosis. Not for under 16s, pregnancy or breastfeeding. Use cautiously in asthma, liver or kidney failure and previous ulcer or GI bleeding [EU-SmPC, translated].",
    adult: [{ ind: "Cold/flu", text: "1–2 tablets TDS.", calc: ["adult"] }],
    child: [{ ind: "< 16 y", text: "Not for use." }] }
});

FDB_M("4-dimethylaminophenol", {
  inn: "4-Dimethylaminophenol (4-DMAP) 250 mg/5 mL", atc: "V03AB27", cls: "Cyanide antidote (methaemoglobin former)",
  linked: ["hydroxocobalamin", "thiosulfate", "sodium-nitrite", "methylthioninium-chloride"],
  forms: ["Injection 50 mg/mL, ampoule 250 mg/5 mL (4-DMAP) [EU-SmPC]."],
  moa: "Oxidises about 30% of haemoglobin to methaemoglobin within 10 min; cyanide moves from cytochrome oxidase to form cyanmethaemoglobin; sodium thiosulfate then converts it to thiocyanate for excretion [EU-SmPC].",
  pk: ["Acts within minutes IV [EU-SmPC]."],
  ind: { adult: ["Severe cyanide or hydrogen cyanide poisoning [EU-SmPC].", "Nitrile poisoning and smoke from burning plastics — only if an antidote that does not cause methaemoglobinaemia is unavailable [EU-SmPC]."], paed: ["3.25 mg/kg slow IV [EU-SmPC]."] },
  adult: [["Severe cyanide poisoning", "250 mg (3–4 mg/kg) IV, then sodium thiosulfate 150–200 mg/kg IV and 100% oxygen; half the initial dose may be given after 4–6 h, guided by methaemoglobin level [EU-SmPC]."]],
  paed: { tiers: ["3.25 mg/kg slow IV, then thiosulfate 150–200 mg/kg IV and 100% oxygen; half dose after 4–6 h if needed (check methaemoglobin) [EU-SmPC]."], transition: "Adult 250 mg.", calcNote: "Initial dose only." },
  adj: { preg: "No restriction in life-threatening poisoning; do not breastfeed for 1 week after [EU-SmPC].", other: "Reduce dose with carbon monoxide co-poisoning; infants under 3 months form more methaemoglobin [EU-SmPC]." },
  tox: { human: "Excess methaemoglobinaemia [EU-SmPC].", animal: LD, manage: "Methylthioninium chloride for excessive methaemoglobin [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity (incl. sodium metabisulfite); G6PD deficiency [EU-SmPC]."],
  ae: { common: ["Methaemoglobinaemia (dose-proportional, expected) [EU-SmPC]."], serious: ["Severe hypersensitivity and bronchospasm from sulfite [EU-SmPC]"] },
  monitor: ["Methaemoglobin level before any repeat dose [EU-SmPC]."],
  local: notBT("Hydroxocobalamin or sodium nitrite/thiosulfate where stocked [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "4-dimethylaminophenol", indication_id: "adult", label: "Severe cyanide poisoning — 250 mg IV once (then thiosulfate)", route: "IV", population: ADULT,
      basis: "fixed", dose: { value: 250, unit: "mg", per: "dose" }, interval_h: null, caps: { max_single: 250, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "injection", strength: 50, unit: "mg/mL" }], rounding: "0.1 mL", flags: ["Follow with sodium thiosulfate 150–200 mg/kg", "Half dose after 4–6 h only if methaemoglobin allows"], sources: ["EU-SmPC"] },
    { drug: "4-dimethylaminophenol", indication_id: "child", label: "Severe cyanide poisoning, child — 3.25 mg/kg slow IV once", route: "IV", population: pop(0, 216, null, null),
      basis: "mg_per_kg", dose: { value: 3.25, unit: "mg", per: "kg" }, interval_h: null, caps: { max_single: 250, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "injection", strength: 50, unit: "mg/mL" }], rounding: "0.05 mL", flags: ["Infants < 3 months form more methaemoglobin", "Follow with thiosulfate"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("4-DMAP 50 mg/ml injekční roztok (Czech specific treatment programme) — SmPC/PIL, translated from Czech; document submitted by the applicant, not SÚKL-approved", SU(95291), "date not printed (" + CZ + ")"), NEML_SRC],
  dose: { tagline: "Cyanide antidote — 250 mg IV (child 3.25 mg/kg), then sodium thiosulfate and 100% oxygen.",
    cautionTitle: "Methaemoglobin; smoke",
    caution: "Not needed for mild cyanide poisoning (e.g. during nitroprusside treatment) — sodium thiosulfate is used there. With carbon monoxide co-poisoning the dose must be reduced, with immediate oxygen and methaemoglobin checks. In smoke inhalation use only if cyanide has been shown and no antidote that avoids methaemoglobinaemia (e.g. hydroxocobalamin) is available. Infants, especially under 3 months, form more methaemoglobin. Contraindicated in G6PD deficiency [EU-SmPC, translated].",
    adult: [{ ind: "Cyanide", text: "250 mg IV once.", calc: ["adult"] }],
    child: [{ ind: "Cyanide", text: "3.25 mg/kg slow IV.", calc: ["child"] }] }
});

FDB_M("clotiapine", {
  inn: "Clotiapine", atc: "N05AH06", cls: "Antipsychotic (dibenzothiazepine)",
  linked: ["quetiapine", "olanzapine", "haloperidol"],
  forms: ["Tablets 40 mg, scored (Etumina) [EU-SmPC]."],
  moa: "High affinity for D2 and 5-HT2 receptors, with adrenolytic, anticholinergic and antihistamine activity [EU-SmPC].",
  pk: ["Oral [EU-SmPC]."],
  ind: { adult: ["Acute or chronic schizophrenia and other psychotic disorders [EU-SmPC]."], paed: ["Under 18: not established [EU-SmPC]."] },
  adult: [["Initial", "120–200 mg a day in 2–3 doses; up to 360 mg a day, especially in agitation [EU-SmPC]."], ["Maintenance", "20–160 mg a day in 2–3 doses; reduce cautiously after best response [EU-SmPC]."]],
  paed: { tiers: ["Under 18: not established [EU-SmPC]."], transition: "Adults.", calcNote: "Adult calculator." },
  adj: { hepatic: "Start lower and increase slowly [EU-SmPC].", preg: "Only if benefit outweighs risk; third-trimester exposure risks neonatal EPS/withdrawal [EU-SmPC].", other: "Elderly: lower dose, slow increase [EU-SmPC]." },
  tox: { human: "Drowsiness, hypotension, tachycardia, arrhythmia, respiratory depression, EPS, seizures, coma [EU-SmPC].", animal: LD, manage: "No antidote; gastric lavage and charcoal; dialysis ineffective; cardiac and respiratory monitoring [EU-SmPC]." },
  contra: ["Hypersensitivity; coma or severe CNS depression [EU-SmPC]."],
  ae: { common: ["Sedation, dry mouth, constipation, blurred vision, orthostatic hypotension [EU-SmPC]."], serious: ["Neuroleptic malignant syndrome [EU-SmPC]", "Tardive dyskinesia, dystonia [EU-SmPC]", "Stroke and death risk in elderly dementia [EU-SmPC]"] },
  monitor: ["BP, EPS, weight and metabolic profile [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Haloperidol, risperidone or olanzapine [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "clotiapine", indication_id: "adult", label: "Psychosis, initial — 40–80 mg per dose, 2–3 times daily (max 360 mg/day)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 40, value_max: 80, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 120, max_daily: 360, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 40, unit: "mg" }], rounding: "Half tablet", flags: ["Elderly or hepatic impairment: lower start", "Maintenance 20–160 mg/day"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Etumina 40 mg comprimidos (Spain) — ficha técnica, translated from Spanish", CM(46584), "Nov 2020 (" + ES + ")"), NEML_SRC],
  dose: { tagline: "Antipsychotic — start 120–200 mg/day in 2–3 doses (max 360); maintain on 20–160 mg/day.",
    cautionTitle: "Dementia, anticholinergic",
    caution: "Elderly patients with dementia-related psychosis treated with antipsychotics have an increased risk of death and cerebrovascular events; use with caution where there are stroke risk factors. Anticholinergic effects — take care with prostatic hypertrophy, narrow-angle glaucoma and ileus. Contraindicated in coma or severe CNS depression [EU-SmPC, translated].",
    adult: [{ ind: "Psychosis", text: "120–200 mg/day divided.", calc: ["adult"] }],
    child: [{ ind: "< 18 y", text: "Not established." }] }
});

FDB_M("dihydroergocristine", {
  inn: "Dihydroergocristine mesilate", atc: "C04AE04", cls: "Ergot alkaloid vasodilator",
  linked: ["betahistine", "nicergoline", "dihydroergotamine"],
  forms: ["Oral drops 2 mg/mL (20 drops = 2 mg) (Diertine) [EU-SmPC]."],
  moa: "Alpha-adrenergic and serotonin blockade preventing vasoconstriction; dopaminergic agonist activity [EU-SmPC].",
  pk: ["Oral [EU-SmPC]."],
  ind: { adult: ["Symptomatic treatment of ENT circulatory disorders (vertigo syndrome) [EU-SmPC]."], paed: ["Under 18: not established [EU-SmPC]."] },
  adult: [["Vertigo", "2 mg (20 drops) three times daily, or 3 mg (30 drops) twice daily; keep treatment as short as possible [EU-SmPC]."]],
  paed: { tiers: ["Under 18: not established [EU-SmPC]."], transition: "Adults.", calcNote: "Adult calculator." },
  adj: { renal: "Caution [EU-SmPC].", hepatic: "Caution [EU-SmPC].", preg: "Contraindicated in pregnancy and breastfeeding (suppresses lactation) [EU-SmPC].", other: "Contains propylene glycol 1,037 mg/mL [EU-SmPC]." },
  tox: { human: "Hypotension, bradycardia, confusion; vasospasm with raised BP, cold and tingling limbs [EU-SmPC].", animal: LD, manage: "Symptomatic; monitor BP [EU-SmPC]." },
  contra: ["Hypersensitivity to it or ergot alkaloids; pregnancy and breastfeeding; history or symptoms of severe psychosis; history of fibrotic disorders (cardiac, pulmonary, pleural, peritoneal, retroperitoneal) [EU-SmPC]."],
  ae: { common: ["Nausea, vomiting, anorexia, diarrhoea, orthostatic hypotension, rash [EU-SmPC]."], serious: ["Fibrotic reactions and ergotism with continued or excessive use [EU-SmPC]", "Bradycardia [EU-SmPC]"] },
  monitor: ["BP; stop on signs of fibrosis or ergotism [EU-SmPC]."],
  local: notBT("Betahistine for vertigo [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "dihydroergocristine", indication_id: "adult", label: "Vertigo — 2 mg (20 drops) three times daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 2, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 3, max_daily: 6, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "oral drops", strength: 2, unit: "mg/mL" }], rounding: "Whole drops (20 drops = 1 mL)", flags: ["Short course only — fibrosis/ergotism risk", "Not in pregnancy"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Diertine 2 mg/ml gotas orales en solución (Spain) — ficha técnica, translated from Spanish", CM(55942), "Feb 2021 (" + ES + ")"), NEML_SRC],
  dose: { tagline: "Ergot vasodilator for vertigo — 20 drops (2 mg) three times daily, shortest possible course.",
    cautionTitle: "Fibrosis and ergotism",
    caution: "Avoid continued use or doses above those recommended: fibrotic reactions (cardiac, pulmonary, pleural, peritoneal, retroperitoneal) and ergotism (peripheral ischaemia from vasospasm) can occur — stop if they do. May cause hypotension; caution with antihypertensives, severe bradycardia, and renal or hepatic impairment. Contraindicated in pregnancy and breastfeeding [EU-SmPC, translated].",
    adult: [{ ind: "Vertigo", text: "2 mg TDS or 3 mg BD.", calc: ["adult"] }],
    child: [{ ind: "< 18 y", text: "Not established." }] }
});

})();
/* Brands — not yet checked for this batch; left empty */
(function(){ const B = {};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
