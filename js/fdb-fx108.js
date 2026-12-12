/* Clinical Disease Guide — Drug monograph database, batch FX-108 (12 Dec 2026): chlorquinaldol, guaiacolsulfonate, iprazochrome, nikethamide (with glucose), sulfathiazole (silver).
   No US or UK labels exist. Sources: Polish URPL SmPCs (translated, tag EU-SmPC).
   Research copies in _work/research/intl4/. Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-108 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const ADULT = pop(216, null, null, null);
const EU = (t, url, rev) => ["EU-SmPC", t + " — " + rev, url];
const FI = "Fachinfo-Service (Germany)";
const PLR = "URPL (Poland)", PU = id => "https://rejestry.ezdrowie.gov.pl/api/rpl/medicinal-products/" + id + "/characteristic";

FDB_M("chlorquinaldol", {
  inn: "Chlorquinaldol 2 mg lozenges", atc: "D08AH02 G01AC03 P01AA04 R02AA11", cls: "Halogenated quinoline antiseptic (oropharyngeal)",
  linked: ["clioquinol", "chlorhexidine"],
  forms: ["Lozenges 2 mg (Chlorchinaldin VP); ointment 30 mg/g [EU-SmPC]."],
  moa: "Local antibacterial and antifungal halogenated 8-hydroxyquinoline [UNVERIFIED-KNOWLEDGE].",
  pk: ["Slight absorption [EU-SmPC]."],
  ind: { adult: ["Local adjunct for bacterial infections of the mouth and gums, aphthae, and oral/pharyngeal fungal infection after antibiotics [EU-SmPC]."], paed: ["Not stated [NEP]."] },
  adult: [["Lozenges", "Suck 1 lozenge every 1–2 h; max 20 mg (10 lozenges) a day; do not chew or take with meals [EU-SmPC]."]],
  paed: { tiers: ["Not stated [NEP]."], transition: "Adults.", calcNote: "Local — no calculator." },
  adj: { preg: "Not in pregnancy unless essential; not when breastfeeding [EU-SmPC].", other: "Contains sucrose [EU-SmPC]." },
  tox: { human: "Overdose unlikely; high-dose long-term halogenated quinolines can cause subacute myelo-optic neuropathy (sensory disturbance, weakness, pain, visual loss), often preceded by diarrhoea; green urine and tongue [EU-SmPC].", animal: LD, manage: "Symptomatic [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity [EU-SmPC]."],
  ae: { common: ["Mucosal irritation, itch [EU-SmPC]."], serious: ["Allergic rash or urticaria [EU-SmPC]"] },
  monitor: ["Switch treatment if no improvement after a few days [EU-SmPC]."],
  local: notBT("Chlorhexidine mouthwash is the usual antiseptic [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [EU("Chlorchinaldin VP 2 mg tabletki do ssania (Poland) — ChPL, translated from Polish", PU(1392), "date not printed (" + PLR + ")"), NEML_SRC],
  dose: { tagline: "Antiseptic lozenge for mouth and gum infections — 1 every 1–2 h, max 10 a day; adjunct only.",
    cautionTitle: "Short use only",
    caution: "Bacterial infections often need a systemic antibiotic and this product is only an adjunct; if symptoms persist or worsen after several days, use other treatment. Do not use for long periods or above the recommended dose — halogenated quinolines in high doses for long periods can cause subacute myelo-optic neuropathy [EU-SmPC, translated].",
    adult: [{ ind: "Oral infection", text: "1 lozenge q1–2h (max 10/day)." }],
    child: [{ ind: "—", text: "Not stated." }] }
});

FDB_M("guaiacolsulfonate", {
  inn: "Potassium guaiacolsulfonate (sulfogaiacol) syrup", atc: "R05CA09", cls: "Expectorant",
  linked: ["guaifenesin"],
  forms: ["Syrup 52 mg/5 mL (Apitussic, with pine honey) [EU-SmPC]."],
  moa: "Released guaiacol is expectorant, lowering sputum viscosity; weak antiseptic [EU-SmPC].",
  pk: ["Oral [EU-SmPC]."],
  ind: { adult: ["Upper respiratory inflammation and cough [EU-SmPC]."], paed: ["Over 6 years [EU-SmPC]."] },
  adult: [["Adults", "10 mL (about 104 mg) 3–4 times daily [EU-SmPC]."]],
  paed: { tiers: ["Over 6 y: 5 mL 3–4 times daily [EU-SmPC].", "Older children/adolescents: 10 mL 3–4 times daily [EU-SmPC].", "Under 6: contraindicated [EU-SmPC]."], transition: "Adult dose for adolescents.", calcNote: "Adult calculator in mL-equivalent mg." },
  adj: { preg: "Only on medical advice [EU-SmPC].", other: "Avoid with active peptic ulcer; contains sucrose and bee product [EU-SmPC]." },
  tox: { human: "Large doses irritate the GI tract — nausea, vomiting; fructose intolerance: lactic acidosis [EU-SmPC].", animal: LD, manage: "Symptomatic [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity; children under 6; avoid in active peptic ulcer [EU-SmPC]."],
  ae: { common: ["Occasional laxative effect [EU-SmPC]."], serious: ["Hypersensitivity (bee products) [EU-SmPC]"] },
  monitor: ["Stop if laxative effect [EU-SmPC]."],
  local: notBT("Steam and fluids; guaifenesin elsewhere [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "guaiacolsulfonate", indication_id: "adult", label: "Cough — 10 mL syrup (104 mg) 3–4 times daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 104, unit: "mg", per: "dose" }, interval_h: 6, caps: { max_single: 104, max_daily: 416, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "syrup", strength: 10.4, unit: "mg/mL" }], rounding: "Nearest 5 mL", flags: ["Not under 6 y", "Contains honey"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Apitussic 52 mg/5 ml syrop (Poland) — ChPL, translated from Polish", PU(676), "date not printed (" + PLR + ")"), NEML_SRC],
  dose: { tagline: "Expectorant syrup — adults 10 mL 3–4 times daily; child over 6 y 5 mL; not under 6.",
    cautionTitle: "Ulcer and sugars",
    caution: "Not for children under 6 years. Avoid in active peptic ulcer disease (may worsen symptoms). Contains sucrose and pine honey — not for hereditary fructose intolerance or bee-product allergy. Stop if troublesome effects such as a laxative effect occur [EU-SmPC, translated].",
    adult: [{ ind: "Cough", text: "10 mL TDS–QDS.", calc: ["adult"] }],
    child: [{ ind: "> 6 y", text: "5 mL TDS–QDS." }] }
});

FDB_M("iprazochrome", {
  inn: "Iprazochrome", atc: "N02CX03", cls: "Antimigraine (serotonin antagonist, capillary stabiliser)",
  linked: ["pizotifen", "propranolol", "flunarizine"],
  forms: ["Tablets 2.5 mg (Divascan) [EU-SmPC]."],
  moa: "Serotonin antagonist reducing capillary permeability and fragility; blocks biogenic amines in migraine [EU-SmPC].",
  pk: ["Rapid absorption fasting; urine coloured red-brown [EU-SmPC]."],
  ind: { adult: ["Migraine prophylaxis (with or without aura) [EU-SmPC].", "Early diabetic retinopathy [EU-SmPC]."], paed: ["Contraindicated under 18 [EU-SmPC]."] },
  adult: [["Migraine", "2.5–5 mg (1–2 tablets, max 3) three times daily; use acute treatment as needed [EU-SmPC]."], ["Diabetic retinopathy", "5 mg three times daily; after months may reduce to 2.5 mg three times daily [EU-SmPC]."]],
  paed: { tiers: ["Under 18: contraindicated [EU-SmPC]."], transition: "Adults.", calcNote: "No child calculator." },
  adj: { preg: "Contraindicated in pregnancy and breastfeeding [EU-SmPC].", other: "Harmless red-brown urine [EU-SmPC]." },
  tox: { human: "No overdose reported [EU-SmPC].", animal: LD, manage: "Symptomatic [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity; pregnancy and breastfeeding; under 18 years [EU-SmPC]."],
  ae: { common: ["Red-brown urine; loss of appetite at start (very rare) [EU-SmPC]."], serious: ["Allergic drug rash (rare) [EU-SmPC]"] },
  monitor: ["Headache diary [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Propranolol is the usual migraine prophylactic [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "iprazochrome", indication_id: "adult", label: "Migraine prophylaxis — 2.5–5 mg three times daily (max 7.5 mg per dose)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 2.5, value_max: 5, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 7.5, max_daily: 22.5, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 2.5, unit: "mg" }], rounding: "Whole tablets", flags: ["Red-brown urine is harmless", "Not in pregnancy"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Divascan 2,5 mg tabletki (Poland) — ChPL, translated from Polish", PU(1987), "29 Apr 2022 (" + PLR + ")"), NEML_SRC],
  dose: { tagline: "Migraine prophylaxis — 1–2 tablets (2.5–5 mg) three times daily; also early diabetic retinopathy.",
    cautionTitle: "Pregnancy; partial effect",
    caution: "Contraindicated in pregnancy, breastfeeding and under 18 years. Divascan reduces but does not abolish migraine symptoms, so acute attack treatment may also be needed. Red-brown urine during treatment is harmless [EU-SmPC, translated].",
    adult: [{ ind: "Migraine prophylaxis", text: "2.5–5 mg TDS.", calc: ["adult"] }],
    child: [{ ind: "< 18 y", text: "Contraindicated." }] }
});

FDB_M("nikethamide", {
  inn: "Nikethamide with glucose (pastilles)", atc: "R07AB02", cls: "Respiratory/CNS stimulant (analeptic)",
  linked: ["caffeine", "dextrose"],
  forms: ["Pastille: nikethamide 125 mg + glucose 1,500 mg (Glucardiamid) [EU-SmPC]."],
  moa: "Central respiratory and circulatory stimulant [UNVERIFIED-KNOWLEDGE].",
  pk: ["Short half-life; slow release when sucked [EU-SmPC]."],
  ind: { adult: ["Adjunct in chronic weakness and fatigue and during heavy prolonged physical effort [EU-SmPC]."], paed: ["Not under 12 years [EU-SmPC]."] },
  adult: [["Usual", "Suck 4–6 pastilles a day (500–750 mg nikethamide) [EU-SmPC]."]],
  paed: { tiers: ["Under 12: contraindicated [EU-SmPC]."], transition: "Adult dose from 12.", calcNote: "Adult calculator counts nikethamide per pastille." },
  adj: { preg: "Not recommended in pregnancy or breastfeeding [EU-SmPC].", other: "Banned in sport (doping); caution in severe asthma, hypertension, hyperthyroidism, epilepsy, diabetes [EU-SmPC]." },
  tox: { human: "Pastille dose is 30 × smaller than former IV doses; slow absorption limits toxicity [EU-SmPC].", animal: LD, manage: "Symptomatic [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity; tachycardia and severe arrhythmia; unstable angina; children under 12 [EU-SmPC]."],
  ae: { common: ["Cough, headache [EU-SmPC]."], serious: ["Lowered seizure threshold [EU-SmPC]", "Bronchospasm [EU-SmPC]", "Activation of porphyria [EU-SmPC]"] },
  monitor: ["Heart rate and rhythm in cardiac disease [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [
    { drug: "nikethamide", indication_id: "adult", label: "Fatigue (adjunct) — 1 pastille (125 mg) up to 6 times daily", route: "PO", population: pop(144, null, null, null),
      basis: "fixed", dose: { value: 125, unit: "mg", per: "dose" }, interval_h: 4, caps: { max_single: 125, max_daily: 750, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "pastille", strength: 125, unit: "mg", whole: true }], rounding: "Whole pastille", flags: ["Doping-listed", "Not with arrhythmia or unstable angina"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Glucardiamid 125 mg + 1500 mg pastylki (Poland) — ChPL, translated from Polish", PU(2698), "date not printed (" + PLR + ")"), NEML_SRC],
  dose: { tagline: "Analeptic pastille for fatigue — suck 4–6 a day; not under 12, not with arrhythmia; banned in sport.",
    cautionTitle: "Seizures, asthma, doping",
    caution: "Use cautiously in severe asthma (may cause marked bronchospasm), hypertension, hyperthyroidism, epilepsy (lowers seizure threshold) and diabetes. Nikethamide is on the anti-doping list and may cause positive tests. Contraindicated with tachycardia, severe arrhythmias and unstable angina [EU-SmPC, translated].",
    adult: [{ ind: "Fatigue", text: "4–6 pastilles/day.", calc: ["adult"] }],
    child: [{ ind: "< 12 y", text: "Contraindicated." }] }
});

FDB_M("sulfathiazole", {
  inn: "Silver sulfathiazole 2% cream", atc: "D06BA02 J01EB07", cls: "Topical sulfonamide-silver antibacterial (burns)",
  linked: ["silver-sulfadiazine", "chlorhexidine"],
  forms: ["Cream 20 mg/g silver sulfathiazole (Argosulfan) [EU-SmPC]."],
  moa: "Competes with PABA to block bacterial folate synthesis; broad Gram-positive and Gram-negative activity [EU-SmPC].",
  pk: ["Very poorly soluble; little absorption through damaged skin; may accumulate in hepatic or renal impairment [EU-SmPC]."],
  ind: { adult: ["Infection treatment in burns of all degrees (including radiation), pressure ulcers and chronic leg ulcers [EU-SmPC]."], paed: ["Not in premature infants, neonates or infants under 2 months [EU-SmPC]."] },
  adult: [["Burns", "Cover the cleaned wound aseptically with a 2–3 mm layer; keep covered throughout until healing or grafting [EU-SmPC]."], ["Ulcers", "Thin layer 2–3 times daily [EU-SmPC]."]],
  paed: { tiers: ["Under 2 months: contraindicated (kernicterus) [EU-SmPC]."], transition: "As adults.", calcNote: "Topical — no calculator." },
  adj: { renal: "May accumulate [EU-SmPC].", hepatic: "May accumulate [EU-SmPC].", preg: "Only if benefit outweighs risk; contraindicated in breastfeeding [EU-SmPC].", other: "Cross-sensitivity with sulfonylureas, thiazides, PAS [EU-SmPC]." },
  tox: { human: "Can be absorbed through damaged skin; no overdose data [EU-SmPC].", animal: LD, manage: "Stop; supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity incl. other sulfonamides; breastfeeding; premature infants, neonates and infants under 2 months; G6PD deficiency [EU-SmPC]."],
  ae: { common: ["Local reactions [UNVERIFIED-KNOWLEDGE]."], serious: ["With long use: renal or hepatic damage, agranulocytosis, aplastic and haemolytic anaemia, leucopenia, SJS, exfoliative dermatitis [EU-SmPC]"] },
  monitor: ["Blood counts and renal/liver function with extensive burns or long use [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Silver sulfadiazine cream is the usual burn cream [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [EU("Argosulfan 20 mg/g krem (Poland) — ChPL, translated from Polish", PU(743), "date not printed (" + PLR + ")"), NEML_SRC],
  dose: { tagline: "Silver sulfonamide burn cream — 2–3 mm layer kept on the burn until healed; thin layer 2–3 times daily for ulcers.",
    cautionTitle: "Sulfonamide risks",
    caution: "Contraindicated in sulfonamide hypersensitivity, breastfeeding, premature infants, neonates and infants under 2 months (kernicterus risk) and G6PD deficiency (haemolytic anaemia). Cross-sensitivity with sulfonylureas, thiazides and PAS. Caution in shock, extensive burns, and hepatic or renal impairment (accumulation). Avoid contact with eyes and mucosa [EU-SmPC, translated].",
    adult: [{ ind: "Burns", text: "2–3 mm layer, keep covered." }],
    child: [{ ind: "< 2 months", text: "Contraindicated." }] }
});

})();
/* Brands — not yet checked for this batch; left empty */
(function(){ const B = {};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
