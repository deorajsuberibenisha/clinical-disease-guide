/* Clinical Disease Guide — Drug monograph database, batch CU-74 (12 Dec 2026): spinosad, icosapent ethyl, arformoterol, benzylpenicilloyl polylysine, succimer.
   Sources: current FDA labels (DailyMed set IDs) — drugs missing from the WHO/NLM index; shown in the A–Z via fdbExtra.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-74 scope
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
const HC = (t, pdf, rev) => ["HC-PM", t + " — Product Monograph, " + rev + " (Health Canada Drug Product Database)", pdf];

FDB_M("spinosad", {
  inn: "Spinosad", atc: "P03AX", cls: "Topical pediculicide and scabicide (macrocyclic lactone from Saccharopolyspora spinosa)", risk: "Standard",
  linked: ["permethrin", "malathion", "ivermectin", "benzyl-benzoate", "crotamiton"],
  forms: ["Topical suspension 0.9% w/w (9 mg/g), 120 mL bottle; contains benzyl alcohol [FDA]."],
  moa: "Excites insect nicotinic receptors, causing paralysis of lice and mites [UNVERIFIED-KNOWLEDGE].",
  pk: ["Not absorbed systemically after topical use [FDA]."],
  ind: { adult: ["Head lice (from 6 months) [FDA].", "Scabies (from 4 years) [FDA]."], paed: ["Head lice ≥ 6 months; scabies ≥ 4 years; not < 6 months (benzyl alcohol) [FDA]."] },
  adult: [["Head lice", "Shake; apply enough to cover dry scalp, then dry hair (up to 120 mL); leave 10 minutes, rinse with warm water; repeat only if live lice are seen after 7 days [FDA]."], ["Scabies", "Rub in to cover the body from neck to soles (plus scalp, hairline, temples, forehead if balding); dry 10 minutes; leave ≥ 6 hours before showering [FDA]."]],
  paed: { tiers: ["Same application; apply to children only under direct adult supervision [FDA].", "Not for infants < 6 months (benzyl alcohol toxicity) [FDA]."], transition: "Same in adults.", calcNote: "Topical — no calculator." },
  adj: { preg: "Not absorbed; maternal use not expected to expose the fetus [FDA].", other: "Avoid eyes; not for oral or vaginal use [FDA]." },
  tox: { human: "No specific antidote; seek care after oral ingestion [FDA].", animal: LD, manage: "Poison centre advice [FDA]." },
  contra: ["None [FDA]."],
  ae: { common: ["Lice: application-site erythema, ocular erythema; scabies: site irritation (pain, burning), dry skin [FDA]."], serious: ["Benzyl alcohol toxicity in neonates/infants < 6 months [FDA]"] },
  monitor: ["Check for live lice at 7 days [FDA]."],
  local: notBT("Permethrin is the usual first-line agent [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [FDA("Spinosad topical suspension 0.9% (Natroba generic) — Allegis", "8e87bd3b-db25-4e97-bf57-96c875f67ce1", "2025-12-17"), NEML_SRC],
  dose: { tagline: "0.9% suspension: head lice 10-minute scalp application (≥ 6 months); scabies neck-to-soles for ≥ 6 h (≥ 4 years).",
    adult: [{ ind: "Head lice", text: "Cover dry scalp and hair, 10 min, rinse; repeat at 7 days only if live lice." }, { ind: "Scabies", text: "Neck to soles, leave ≥ 6 h." }],
    child: [{ ind: "Head lice ≥ 6 months / scabies ≥ 4 years", text: "As adults, under supervision." }] }
});

FDB_M("icosapent-ethyl", {
  inn: "Icosapent ethyl (eicosapentaenoic acid ethyl ester)", atc: "C10AX06", cls: "Omega-3 fatty acid (EPA) — triglyceride-lowering", risk: "Standard",
  linked: ["fenofibrate", "atorvastatin", "rosuvastatin"],
  forms: ["Capsules 0.5 g and 1 g [FDA]."],
  moa: "EPA lowers hepatic VLDL-triglyceride production and increases clearance [UNVERIFIED-KNOWLEDGE].",
  pk: ["De-esterified during absorption; peak EPA ~5 h; taken with food [FDA]."],
  ind: { adult: ["Adjunct to diet to reduce triglycerides in adults with severe hypertriglyceridaemia (≥ 500 mg/dL); effect on pancreatitis risk not determined [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Severe hypertriglyceridaemia", "4 g/day: four 0.5 g or two 1 g capsules twice daily with food; swallow whole [FDA]."], ["Before starting", "Assess lipids; treat secondary causes (diabetes, hypothyroidism, drugs); diet and exercise [FDA]."], ["Brand label", "The reference brand (Vascepa) is also indicated to reduce CV risk with statins [UNVERIFIED-KNOWLEDGE]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Fixed 2 g twice daily." },
  adj: { preg: "Insufficient human data [FDA].", other: "Fish/shellfish allergy: possible reaction [FDA]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Supportive [NEP]." },
  contra: ["Known hypersensitivity (e.g. anaphylaxis) to icosapent ethyl or components [FDA]."],
  ae: { common: ["Musculoskeletal pain, peripheral oedema, constipation, gout, atrial fibrillation [FDA]."], serious: ["Atrial fibrillation/flutter needing hospitalisation [FDA]", "Bleeding, more with antithrombotics [FDA]"] },
  monitor: ["Lipids; signs of AF; bleeding with anticoagulants/antiplatelets [FDA] [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [
    { drug: "icosapent-ethyl", indication_id: "adult", label: "Severe hypertriglyceridaemia — 2 g twice daily (4 g/day)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 2, unit: "g", per: "dose" }, interval_h: 12, divided_doses: 2, caps: { max_single: 2, max_daily: 4, unit: "g" }, weight_basis: "NEP",
      formulations: [{ form: "capsule", strength: 1, unit: "g", whole: true }], rounding: "Whole 1 g capsules", flags: ["With food", "Swallow whole"], sources: ["FDA"] }
  ],
  sources: [FDA("Icosapent ethyl capsules (Vascepa generic)", "0ee78f22-bed2-48f8-9be8-b8f6ceeeaeaf", "2026-08-26"), NEML_SRC],
  dose: { tagline: "Purified EPA for triglycerides ≥ 500 mg/dL — 2 g twice daily with food; watch for AF and bleeding.",
    adult: [{ ind: "Severe hypertriglyceridaemia", text: "4 g/day as 2 g BD with food.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("arformoterol", {
  inn: "Arformoterol (tartrate)", atc: "R03AC", cls: "Long-acting beta2-agonist (R,R-formoterol), nebulised", risk: "Standard",
  linked: ["formoterol", "salmeterol", "tiotropium", "budesonide"],
  forms: ["Inhalation solution 15 mcg/2 mL unit-dose vials for nebulisation [FDA]."],
  moa: "Selective long-acting beta2-agonist bronchodilator [UNVERIFIED-KNOWLEDGE].",
  pk: ["Clearance prolonged in hepatic impairment [FDA]."],
  ind: { adult: ["Long-term twice-daily maintenance of bronchoconstriction in COPD (chronic bronchitis, emphysema); not for acute deterioration or asthma [FDA]."], paed: ["COPD does not occur in children; not established [FDA]."] },
  adult: [["COPD maintenance", "15 mcg by jet nebuliser twice daily (morning and evening); total > 30 mcg/day not recommended [FDA]."], ["Renal/hepatic", "No dose change; monitor closely in hepatic impairment [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Fixed 15 mcg BD." },
  adj: { hepatic: "Use with caution; monitor [FDA].", preg: "Use only if benefit outweighs risk [FDA]." },
  tox: { human: "Excess beta-stimulation: angina, hyper/hypotension, tachycardia, arrhythmia [FDA].", animal: LD, manage: "Supportive; cautious cardioselective beta-blocker [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to arformoterol or racemic formoterol [FDA].", "LABA without inhaled corticosteroid in asthma [FDA]."],
  ae: { common: ["Pain, chest pain, back pain, diarrhoea, sinusitis, leg cramps, dyspnoea, rash [FDA]."], serious: ["Serious asthma-related events with LABA monotherapy [FDA]", "Paradoxical bronchospasm; cardiovascular effects with excess use [FDA]"] },
  monitor: ["Symptom control; not for rescue — use a short-acting beta-agonist [FDA]."],
  local: notBT(),
  calc: [
    { drug: "arformoterol", indication_id: "copd", label: "COPD maintenance — 15 mcg nebulised twice daily", route: "Inhaled (nebuliser)", population: ADULT,
      basis: "fixed", dose: { value: 15, unit: "mcg", per: "dose" }, interval_h: 12, divided_doses: 2, caps: { max_single: 15, max_daily: 30, unit: "mcg" }, weight_basis: "NEP",
      formulations: [], rounding: "1 unit-dose vial", flags: ["Not for acute symptoms", "Not for asthma without ICS"], sources: ["FDA"] }
  ],
  sources: [FDA("Arformoterol tartrate inhalation solution 15 mcg/2 mL (Brovana generic)", "6a498c49-042f-481f-bc5c-a2fc00dc5668", "2025-12-08"), NEML_SRC],
  dose: { tagline: "Nebulised LABA for COPD — 15 mcg twice daily (max 30 mcg/day); never as asthma monotherapy.",
    adult: [{ ind: "COPD maintenance", text: "15 mcg nebulised BD.", calc: ["copd"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("benzylpenicilloyl-polylysine", {
  inn: "Benzylpenicilloyl polylysine (penicillin skin test antigen)", atc: "V04CL", cls: "Diagnostic skin-test antigen (major determinant of penicillin allergy)", risk: "Standard",
  linked: ["benzylpenicillin", "amoxicillin"],
  forms: ["Solution for skin testing (single-use ampoule) [FDA]."],
  moa: "Provokes an IgE-mediated wheal in penicillin-sensitised patients [UNVERIFIED-KNOWLEDGE].",
  pk: ["Skin test only [FDA]."],
  ind: { adult: ["Assessment of sensitisation to penicillin G in patients suspected of clinical penicillin hypersensitivity [FDA]."], paed: ["Used as in adults [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Puncture test first", "Drop on the volar forearm, single shallow puncture with a 22–28 G needle; read at up to 15 min; positive = pale wheal 5–15 mm or more within 10 min [FDA]."], ["Then intradermal", "Only if the puncture test is negative or equivocal (see label technique) [FDA]."], ["Interpretation", "Negative test → < 5% immediate reactions to penicillin; positive with positive history → may exceed 50% [FDA]."], ["Setting", "Healthcare setting under direct supervision; delay if on antihistamines/vasopressors [FDA]."]],
  paed: { tiers: ["Same technique [UNVERIFIED-KNOWLEDGE]."], transition: "Same.", calcNote: "Skin test — no calculator." },
  adj: { other: "Does not test minor determinants; a negative test does not exclude all reactions [FDA] [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Systemic allergic reaction possible [FDA].", animal: LD, manage: "Tourniquet proximal to site; epinephrine [FDA]." },
  contra: ["Previous systemic or marked local reaction to PRE-PEN [FDA].", "Patients known to be extremely hypersensitive to penicillin [FDA]."],
  ae: { common: ["Intense local inflammation at the test site (occasional) [FDA]."], serious: ["Systemic reactions: urticaria, angioedema, dyspnoea, hypotension, anaphylaxis (rare) [FDA]"] },
  monitor: ["Observe after testing; emergency treatment available [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("PRE-PEN (benzylpenicilloyl polylysine) skin test — ALK-Abelló", "2fbcc40c-f102-4abe-bce5-a93de95874fe", "2024-01-12"), NEML_SRC],
  dose: { tagline: "Penicillin allergy skin test — puncture first, then intradermal if negative; negative test → < 5% immediate reactions.",
    adult: [{ ind: "Suspected penicillin allergy", text: "Puncture test (read 15 min), then intradermal if negative." }],
    child: [{ ind: "Suspected penicillin allergy", text: "Same technique." }] }
});

FDB_M("succimer", {
  inn: "Succimer (DMSA)", atc: "V03AB", cls: "Oral heavy-metal chelator (lead)", risk: "Standard",
  linked: ["dimercaprol", "sodium-edetate", "penicillamine"],
  forms: ["Capsules 100 mg (contents can be sprinkled on food) [FDA]."],
  moa: "Chelates lead into water-soluble complexes excreted in urine [UNVERIFIED-KNOWLEDGE].",
  pk: ["Peak 1–2 h; ~90% metabolised to succimer–cysteine disulfides [FDA].", "Does not cross the blood–brain barrier [FDA]."],
  ind: { adult: ["Not labelled for adults [FDA]."], paed: ["Lead poisoning in children ≥ 1 year with blood lead > 45 mcg/dL; not for prophylaxis or lead encephalopathy [FDA]."] },
  adult: [["—", "Paediatric label [FDA]."]],
  paed: { tiers: ["10 mg/kg (or 350 mg/m²) every 8 h for 5 days, then every 12 h for 14 days (19-day course) [FDA].", "Chart: 8–15 kg 100 mg; 16–23 kg 200 mg; 24–34 kg 300 mg; 35–44 kg 400 mg; > 45 kg 500 mg per dose [FDA].", "Repeat courses after ≥ 2 weeks off if lead remains high; after CaNa2EDTA wait 4 weeks [FDA]."], transition: "Paediatric only.", calcNote: "10 mg/kg per dose, capped at the chart maximum 500 mg." },
  adj: { renal: "Assess renal function before treatment [FDA].", hepatic: "Interrupt if ALT/AST > 5 × ULN [FDA].", preg: "May cause fetal harm [FDA].", other: "Remove the lead source first; keep well hydrated [FDA]." },
  tox: { human: "Animal overdose: ataxia, convulsions; succimer is dialysable [FDA].", animal: "Rat 2,300 mg/kg and mouse 2,400 mg/kg caused ataxia, convulsions, death [FDA].", manage: "Gastric emptying, activated charcoal, supportive care [FDA]." },
  contra: ["History of hypersensitivity to succimer (vesicular eruptions, urticaria, angioedema) [FDA]."],
  ae: { common: ["Nausea, vomiting, diarrhoea, appetite loss, haemorrhoidal symptoms, metallic taste (≥ 10%) [FDA].", "Rash ~4% [FDA]."], serious: ["Neutropenia — interrupt if ANC < 1,200/µL [FDA]", "Hepatotoxicity [FDA]", "Mucocutaneous vesicular eruptions [FDA]"] },
  monitor: ["Before: blood lead, CBC (ANC > 1,500), ALT/AST, renal function, urine protein [FDA].", "Blood lead after the course and weekly until stable (rebound) [FDA]."],
  local: notBT(),
  calc: [
    { drug: "succimer", indication_id: "q8", label: "Lead poisoning (≥ 1 y) — days 1–5: 10 mg/kg every 8 h (max 500 mg/dose)", route: "PO", population: pop(12, null, 8, null),
      basis: "mg_per_kg", dose: { value: 10, unit: "mg", per: "dose" }, interval_h: 8, divided_doses: 3, caps: { max_single: 500, max_daily: 1500, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "capsule", strength: 100, unit: "mg", whole: true }], rounding: "Nearest 100 mg capsule", flags: ["Then 10 mg/kg every 12 h for 14 days", "Label chart: 8–15 kg 100 mg, 16–23 kg 200 mg, 24–34 kg 300 mg, 35–44 kg 400 mg, > 45 kg 500 mg", "Hydrate; remove lead source"], sources: ["FDA"] },
    { drug: "succimer", indication_id: "q12", label: "Lead poisoning — days 6–19: 10 mg/kg every 12 h (max 500 mg/dose)", route: "PO", population: pop(12, null, 8, null),
      basis: "mg_per_kg", dose: { value: 10, unit: "mg", per: "dose" }, interval_h: 12, divided_doses: 2, caps: { max_single: 500, max_daily: 1000, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "capsule", strength: 100, unit: "mg", whole: true }], rounding: "Nearest 100 mg capsule", flags: ["Recheck blood lead after the 19-day course"], sources: ["FDA"] }
  ],
  sources: [["Harriet Lane", "The Harriet Lane Handbook, 23rd ed. (Johns Hopkins Hospital; Elsevier 2023) — Chapter 30 Formulary and Chapter 31 Drugs in Kidney Failure; children's doses checked Dec 2026", ""], FDA("CHEMET (succimer) capsules — Recordati Rare Diseases", "62035612-9505-3a3f-1ac8-e2dbd711d24e", "2025-07-10"), NEML_SRC],
  dose: { tagline: "Oral lead chelator for children ≥ 1 y with lead > 45 mcg/dL — 10 mg/kg q8h × 5 days then q12h × 14 days (max 500 mg/dose).",
    adult: [{ ind: "—", text: "Paediatric label only." }],
    child: [{ ind: "Lead poisoning — days 1–5", text: "10 mg/kg every 8 h.", calc: ["q8"] }, { ind: "Lead poisoning — days 6–19", text: "10 mg/kg every 12 h.", calc: ["q12"] }] }
});

/*NEXT*/
})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-12 */
(function(){ const B = {"spinosad":{"IN":[],"BD":[["Spinosa","Opsonin Pharma Ltd","0.9% w/w"],["Freescab","Navana Pharmaceuticals Ltd","0.9% w/w"],["Scabisad","Sharif Pharmaceuticals Ltd","0.9% w/w"]],"src":["https://medex.com.bd/brands/38529/spinosa-09-w-topical-suspension","https://medex.com.bd/brands/38537/freescab-09-w-topical-suspension","https://medex.com.bd/brands/38581/scabisad-09-w-topical-suspension"]},"arformoterol":{"IN":[["Labaneb","Lupin","Labaneb 15Mcg 2Ml Packet Of 5 Inhalation Solution"]],"BD":[["Aroneb","Incepta Pharmaceuticals Ltd","15 mcg/2 ml"]],"src":["https://pharmeasy.in/online-medicine-order/labaneb-15mcg-packet-of-5-2ml-inhalation-solution-233157","https://medex.com.bd/brands/30127/aroneb-15-mcg-nebuliser-solution"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
