/* Clinical Disease Guide — Drug monograph database, batch FX-161 (14 Dec 2026): magnesium chloride (French RCP, BDPM CIS 62403531,
   translated), methionine, lysine, sodium selenate, aminobenzoic acid (PubChem DrugBank/HSDB/LactMed).
   Uses FDB_M from js/fdb-a2.js. */
(function () { // FX-161 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const NOLAB = "No current label found in DailyMed, BDPM (France) or CIMA (Spain), searched 13–14 Dec 2026 [NEP].";
const EU = (t, cis) => ["EU-SmPC", t + " — RCP (ANSM BDPM, CIS " + cis + "), French, translated; accessed 14 Dec 2026", "https://base-donnees-publique.medicaments.gouv.fr/extrait.php?specid=" + cis];
const PC = (name, cid, what) => ["PubChem", name + " — PubChem CID " + cid + " (" + what + "), accessed 14 Dec 2026", "https://pubchem.ncbi.nlm.nih.gov/compound/" + cid];

FDB_M("magnesium-chloride", {
  inn: "Magnesium chloride (IV 10%)", atc: "A12CC01", cls: "Magnesium salt — electrolyte replacement",
  linked: ["magnesium-sulfate", "calcium-gluconate", "potassium-chloride"],
  forms: ["Magnesium chloride 10% (1 g/10 mL; hexahydrate) solution for IV injection, ampoule — Lavoisier, France [EU-SmPC].", "Also an ingredient of dialysis fluids [PubChem]."],
  moa: "Replaces magnesium ion [EU-SmPC].",
  pk: ["Half-life 27.7 h reported after a 400 mEq overdose in an adult [PubChem]."],
  ind: { adult: ["Torsades de pointes [EU-SmPC].", "Acute hypokalaemia with hypomagnesaemia [EU-SmPC].", "Magnesium in fluid/electrolyte correction and parenteral nutrition [EU-SmPC].", "Prevention and treatment of eclamptic fits [EU-SmPC]."], paed: ["Magnesium in fluid correction/parenteral nutrition [EU-SmPC]."] },
  adult: [
    ["Torsades de pointes", "8 mmol Mg (1.6 g MgCl₂) slow IV, then 0.012–0.08 mmol/min (2.5–16.5 mg/min MgCl₂) [EU-SmPC]."],
    ["Hypokalaemia + hypomagnesaemia", "24–32 mmol Mg/day (5–6.5 g MgCl₂/24 h) IV with potassium in a separate container; stop once magnesium is normal [EU-SmPC]."],
    ["Fluids / parenteral nutrition", "6–8 mmol Mg/24 h (1.2–1.6 g MgCl₂) [EU-SmPC]."],
    ["Eclampsia", "16 mmol Mg (3.5 g MgCl₂) IV over 20–30 min; repeat once if fits persist (max 32 mmol = 6.5 g in the first hour); then 8–12 mmol/h (1.5–2 g/h) for 24 h after the last fit [EU-SmPC]."]
  ],
  paed: { tiers: ["Fluids/parenteral nutrition: 0.1–0.3 mmol/kg Mg per 24 h (20–60 mg/kg MgCl₂) [EU-SmPC]."], transition: "—", calcNote: "No calculator." },
  adj: { renal: "Contraindicated if CrCl < 30 mL/min/1.73 m²; reduce dose in lesser impairment with close monitoring of renal function, BP and magnesium [EU-SmPC].", preg: "Limited use shows no malformative effect — use only if needed. Passes into milk — avoid breastfeeding during treatment [EU-SmPC].", other: "Not with calcium salts (antagonism). Avoid with quinidine (raised levels). May prolong neuromuscular block [EU-SmPC]." },
  tox: { human: "Hypermagnesaemia: loss of knee reflexes, warmth, drowsiness, slurred speech, muscle paralysis with breathing difficulty, then respiratory and cardiac arrest [EU-SmPC].", animal: "LD50 rat oral 2,800 mg/kg [PubChem].", manage: "Rehydration, forced diuresis, ventilation; calcium gluconate 1 g IV; dialysis in renal failure [EU-SmPC]." },
  contra: ["Severe renal impairment (CrCl < 30 mL/min/1.73 m²) [EU-SmPC]."],
  ae: { common: ["Injection-site pain, vasodilation with warmth [EU-SmPC]."], serious: ["Potentially fatal hypermagnesaemia with severe renal failure or too-fast injection [EU-SmPC]"] },
  monitor: ["BP during injection/infusion; serum magnesium; renal function [EU-SmPC]."],
  local: notBT("Magnesium sulfate is the listed magnesium salt [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [EU("Chlorure de magnésium 10 pour cent Lavoisier", "62403531"), PC("Magnesium chloride", 5360315, "DrugBank, HSDB"), NEML_SRC],
  dose: { tagline: "IV magnesium for torsades, low magnesium and eclampsia — never faster than 120 mg/min (0.6 mmol/min).",
    cautionTitle: "Hypertonic — inject slowly",
    caution: "Hypertonic solution, inject slowly; first IV doses in hospital; in adults never exceed 120 mg/min of magnesium chloride (0.6 mmol/min) to avoid potentially fatal hypermagnesaemia (translated) [EU-SmPC].",
    adult: [{ ind: "Torsades", text: "1.6 g (8 mmol) slow IV, then infusion." }, { ind: "Eclampsia", text: "3.5 g (16 mmol) IV over 20–30 min; then 1.5–2 g/h." }],
    child: [{ ind: "Maintenance", text: "20–60 mg/kg/day (0.1–0.3 mmol/kg)." }] }
});

FDB_M("methionine", {
  inn: "Methionine (L-/DL-methionine)", atc: "V03AB26", cls: "Sulfur amino acid — paracetamol antidote",
  linked: ["acetylcysteine", "paracetamol"],
  forms: [NOLAB, "UK oral methionine tablets exist [UNVERIFIED-KNOWLEDGE]."],
  moa: "Enhances glutathione synthesis, restoring hepatic glutathione depleted by paracetamol metabolism [PubChem].",
  pk: ["Not established in sources read [NEP]."],
  ind: { adult: ["Alternative to acetylcysteine in paracetamol poisoning [PubChem]."], paed: ["Not established [NEP]."] },
  adult: [["Paracetamol poisoning", "Dose: Not established in sources read [NEP]. Acetylcysteine is preferred [UNVERIFIED-KNOWLEDGE]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: { hepatic: "May aggravate hepatic encephalopathy in established liver disease, and when given > 10 h after ingestion [PubChem].", other: "Do not use in acidosis [PubChem]." },
  tox: { human: "Nausea, vomiting, drowsiness, irritability [PubChem].", animal: LD, manage: "—" },
  contra: ["Acidosis [PubChem].", "Established liver disease/encephalopathy (caution) [PubChem]."],
  ae: { common: ["Vomiting (common), nausea, drowsiness, irritability [PubChem]."], serious: ["Worsened hepatic encephalopathy [PubChem]"] },
  monitor: ["Paracetamol level and liver tests (poisoning) [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Acetylcysteine for paracetamol poisoning [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [PC("Methionine", 6137, "DrugBank, HSDB"), NEML_SRC],
  dose: { tagline: "Oral paracetamol antidote alternative — useless or harmful > 10 h after ingestion; acetylcysteine preferred.",
    adult: [{ ind: "Paracetamol poisoning", text: "Dose not established here; use acetylcysteine." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("lysine", {
  inn: "Lysine (L-lysine)", atc: "B05XB03", cls: "Essential amino acid / supplement",
  linked: [],
  forms: [NOLAB, "Dietary supplement; also as a salt of ibuprofen/aspirin [PubChem]."],
  moa: "Proposed anti-herpes effect by antagonising arginine, which herpes simplex virus needs (tissue culture) [PubChem].",
  pk: ["Not established in sources read [NEP]."],
  ind: { adult: ["Unproven: prevention/treatment of herpes simplex; with calcium for osteoporosis [PubChem]."], paed: ["Not established [NEP]."] },
  adult: [["Herpes (unproven)", "Not established [NEP]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: { other: "Animal data link supplemental lysine with raised cholesterol (others show decrease) [PubChem]." },
  tox: { human: "Renal dysfunction incl. Fanconi syndrome and renal failure reported [PubChem].", animal: LD, manage: "Stop [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Not established in sources read [NEP]."],
  ae: { common: ["Not established in sources read [NEP]."], serious: ["Fanconi syndrome, renal failure [PubChem]"] },
  monitor: ["Renal function with long use [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [PC("Lysine", 5962, "DrugBank, HSDB, LactMed"), NEML_SRC],
  dose: { tagline: "Amino-acid supplement used for cold sores — evidence weak; renal toxicity reported.",
    adult: [{ ind: "—", text: "Not established." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("sodium-selenate", {
  inn: "Sodium selenate", atc: "A12CE01", cls: "Selenium supplement (inorganic)",
  linked: ["sodium-selenite", "selenious-acid"],
  forms: [NOLAB, "One of the supplement forms with selenium yeast, selenomethionine, sodium selenite [PubChem]."],
  moa: "Source of selenium (selenoproteins) [PubChem].",
  pk: ["Unlike selenomethionine, not stored in body protein [PubChem]."],
  ind: { adult: ["Selenium supplementation [PubChem].", "Vet: exudative diathesis in chicks, white muscle disease in sheep [PubChem]."], paed: ["Not established [NEP]."] },
  adult: [["Supplement", "Intakes < 900 µg/day selenium unlikely to cause adverse effects; ≥ 1 mg/day for long periods may [PubChem]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: {},
  tox: { human: "Selenosis: brittle and lost hair and nails, rash, garlic breath, fatigue, irritability [PubChem].", animal: "LD50 rat oral 1.6 mg/kg; rabbit 2.25 mg/kg [PubChem].", manage: "Stop; supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Not established in sources read [NEP]."],
  ae: { common: ["Not established at usual doses [NEP]."], serious: ["Selenosis [PubChem]"] },
  monitor: ["Hair/nail changes on long use [PubChem]."],
  local: notBT(),
  calc: [],
  sources: [PC("Sodium selenate", 25960, "HSDB, T3DB"), NEML_SRC],
  dose: { tagline: "Selenium supplement — keep total selenium below 900 µg/day; highly toxic in overdose.",
    adult: [{ ind: "Supplement", text: "Keep total selenium < 900 µg/day." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("aminobenzoic-acid", {
  inn: "Aminobenzoic acid (para-aminobenzoic acid, PABA)", atc: "D02BA01", cls: "UVB sunscreen; oral 'antifibrotic' (historical)",
  linked: ["methotrexate"],
  forms: [NOLAB],
  moa: "Chemical sunscreen absorbing UVB [PubChem].",
  pk: ["Rapidly acetylated (rabbit t½ about 7 min) [PubChem]."],
  ind: { adult: ["Topical sunscreen and protectant [PubChem].", "Oral (unproven): scleroderma, dermatomyositis, Peyronie's disease [PubChem]."], paed: ["Not established [NEP]."] },
  adult: [["—", "Not established [NEP]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: { other: "Displaces methotrexate from plasma proteins in vitro (more free methotrexate) [PubChem]." },
  tox: { human: "Allergic and photoallergic contact dermatitis increasing [PubChem].", animal: LD, manage: "—" },
  contra: ["Not established in sources read [NEP]."],
  ae: { common: ["Contact/photo-contact dermatitis [PubChem]."], serious: [] },
  monitor: ["—"],
  local: notBT(),
  calc: [],
  sources: [PC("4-Aminobenzoic acid", 978, "HSDB"), NEML_SRC],
  dose: { tagline: "Old UVB sunscreen (PABA) — contact allergy; oral use unproven.",
    adult: [{ ind: "—", text: "Not established." }],
    child: [{ ind: "—", text: "Not established." }] }
});

})();
