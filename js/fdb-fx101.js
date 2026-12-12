/* Clinical Disease Guide — Drug monograph database, batch FX-101 (12 Dec 2026): netilmicin (eye), crospovidone, fructose, mequinol, isothipendyl (gel).
   No US or UK labels exist. Sources: French BDPM RCPs (translated, tag EU-SmPC).
   Research copies in _work/research/intl3/ and intl4/. Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-101 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const ADULT = pop(216, null, null, null);
const EU = (t, url, rev) => ["EU-SmPC", t + " — " + rev, url];
const FI = "Fachinfo-Service (Germany)";
const BD = "BDPM (France), RCP updated 30/11/2026", BU = id => "https://base-donnees-publique.medicaments.gouv.fr/medicament/" + id + "/extrait";
const AN = "ANM (Romania)", AU = f => "https://www.anm.ro/_/_RCP/" + f + ".pdf";

FDB_M("netilmicin", {
  inn: "Netilmicin (sulfate) — eye drops", atc: "J01GB07 S01AA23", cls: "Aminoglycoside antibiotic (ophthalmic)",
  linked: ["gentamicin", "tobramycin"],
  forms: ["Eye drops 3 mg/mL, multidose and single-dose (Anetena; Nettacin) [EU-SmPC]."],
  moa: "Semi-synthetic broad-spectrum aminoglycoside, bactericidal against Gram-positive and Gram-negative bacteria [EU-SmPC].",
  pk: ["Low systemic absorption from the eye [EU-SmPC]."],
  ind: { adult: ["Topical treatment of infections of the eye and adnexa caused by netilmicin-sensitive bacteria [EU-SmPC]."], paed: ["Not established under 18 — not recommended [EU-SmPC]."] },
  adult: [["Usual", "1–2 drops into the conjunctival sac 3 times daily [EU-SmPC]."], ["Duration", "Usually 5 days; longer for refractory or complicated infection [EU-SmPC]."]],
  paed: { tiers: ["Not recommended — safety and efficacy not established under 18 [EU-SmPC]."], transition: "Adults.", calcNote: "Eye topical — no calculator." },
  adj: { preg: "Only after careful benefit–risk assessment; not recommended in breastfeeding [EU-SmPC].", other: "Caution with systemic aminoglycosides and other nephro- or ototoxic drugs [EU-SmPC]." },
  tox: { human: "No overdose reported [EU-SmPC].", animal: LD, manage: "Rinse eye [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to netilmicin or other aminoglycosides [EU-SmPC]."],
  ae: { common: ["Eye irritation, conjunctival hyperaemia, eyelid rash or oedema, eye itching [EU-SmPC]."], serious: ["Hypersensitivity, urticaria [EU-SmPC]", "Overgrowth of resistant organisms with prolonged use [EU-SmPC]"] },
  monitor: ["Stop if no improvement soon or if irritation or sensitisation appears [EU-SmPC].", "Not for subconjunctival or intracameral injection; avoid contact lenses during infection [EU-SmPC]."],
  local: notBT("Chloramphenicol or gentamicin eye drops are NEML options [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [EU("Anetena 3 mg/mL, collyre en solution (France) — RCP, translated from French", BU("60416761"), BD), NEML_SRC],
  dose: { tagline: "Aminoglycoside eye drops — 1–2 drops three times daily for about 5 days (adults).",
    cautionTitle: "Aminoglycoside cautions",
    caution: "Serious adverse effects including neurotoxicity, ototoxicity and nephrotoxicity have occurred in patients receiving systemic aminoglycosides; caution is advised with concomitant use. Anetena is not for injection and must not be given subconjunctivally or into the anterior chamber. Not recommended in children and adolescents [EU-SmPC, translated].",
    adult: [{ ind: "Bacterial eye infection", text: "1–2 drops TDS × 5 days." }],
    child: [{ ind: "—", text: "Not recommended." }] }
});

FDB_M("crospovidone", {
  inn: "Crospovidone (cross-linked povidone)", atc: "A07BC03", cls: "Intestinal adsorbent",
  linked: ["dimeticone", "activated-charcoal"],
  forms: ["Tablets 2 g to disperse in water (Bolinan) [EU-SmPC]."],
  moa: "Insoluble polymer that adsorbs water and gas; protects the gut lining; not absorbed [EU-SmPC].",
  pk: ["Not absorbed from the gut; radio-transparent [EU-SmPC]."],
  ind: { adult: ["Symptomatic treatment of functional bowel symptoms, especially bloating (meteorism) [EU-SmPC]."], paed: ["No data [EU-SmPC]."] },
  adult: [["Usual", "4 tablets (8 g) a day with meals, dispersed in half a glass of water [EU-SmPC]."], ["Duration", "Symptoms usually settle within 15 days [EU-SmPC]."]],
  paed: { tiers: ["No data [EU-SmPC]."], transition: "Adults.", calcNote: "No child calculator." },
  adj: { preg: "Can be used in pregnancy and breastfeeding [EU-SmPC].", other: "Reduces absorption of other oral drugs — separate by more than 2 hours; halves elvitegravir levels [EU-SmPC]." },
  tox: { human: "Not applicable [EU-SmPC].", animal: LD, manage: "Not applicable [EU-SmPC]." },
  contra: ["Hypersensitivity [EU-SmPC]."],
  ae: { common: ["None common [EU-SmPC]."], serious: ["Urticaria, angioedema, anaphylaxis (exceptional) [EU-SmPC]"] },
  monitor: ["Adjunct to dietary advice (avoid pulses, cabbage) [EU-SmPC]."],
  local: notBT(),
  calc: [
    { drug: "crospovidone", indication_id: "adult", label: "Bloating — 2 g with each meal, 4 tablets a day (adult)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 2, unit: "g", per: "dose" }, interval_h: 6, caps: { max_single: 2, max_daily: 8, unit: "g" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 2, unit: "g", whole: true }], rounding: "Whole tablet in water", flags: ["Separate other oral drugs by > 2 h"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Bolinan 2 g, comprimé (France) — RCP, translated from French", BU("62990185"), BD), NEML_SRC],
  dose: { tagline: "Non-absorbed gut adsorbent for bloating — 2 g tablet in water with meals, 4 a day.",
    cautionTitle: "Other medicines",
    caution: "Reduces the absorption of some other drugs taken at the same time; as a precaution take other medicines at a distance (more than 2 hours if possible). With elvitegravir, concentrations fall by almost half when taken together [EU-SmPC, translated].",
    adult: [{ ind: "Bloating", text: "2 g with meals, 4 tablets/day.", calc: ["adult"] }],
    child: [{ ind: "—", text: "No data." }] }
});

FDB_M("fructose", {
  inn: "Fructose (levulose) — infusion", atc: "V06DC02", cls: "Carbohydrate infusion",
  linked: ["dextrose", "sodium-chloride"],
  forms: ["Infusion 5% (Levulose Biosedra) [EU-SmPC]."],
  moa: "Hexose metabolised like glucose but without needing insulin [EU-SmPC].",
  pk: ["Metabolism and elimination follow glucose [EU-SmPC]."],
  ind: { adult: ["Rehydration when water loss exceeds sodium loss; prevention of dehydration; vehicle for drugs around surgery; prevention and treatment of ketosis in undernutrition [EU-SmPC]."], paed: ["Dose by weight and state [EU-SmPC]."] },
  adult: [["Dose", "By clinical state, weight, diet and other treatment; slow IV infusion, preferably by pump [EU-SmPC]."]],
  paed: { tiers: ["By weight and clinical state [EU-SmPC]."], transition: "As adults.", calcNote: "Fluid therapy — no calculator." },
  adj: { renal: "Caution [EU-SmPC].", preg: "May be used if needed [EU-SmPC].", other: "Fatal in hereditary fructose intolerance (check history, especially children) [UNVERIFIED-KNOWLEDGE]; do not give blood through the same set [EU-SmPC]." },
  tox: { human: "Large doses increase risk of lactic acidosis [EU-SmPC].", animal: LD, manage: "Stop; correct acid–base [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hereditary fructose intolerance; fluid overload; methanol poisoning (speeds conversion to formaldehyde) [EU-SmPC]."],
  ae: { common: ["Polyuria; flushing, epigastric pain, sweating [EU-SmPC]."], serious: ["Lactic acidosis [EU-SmPC]", "Hyperuricaemia, hyperglycaemia [EU-SmPC]"] },
  monitor: ["Fluid and sodium balance, potassium, phosphate, blood and urine glucose [EU-SmPC]."],
  local: notBT("Dextrose 5% is the standard alternative [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [EU("Lévulose Biosedra 5 %, solution pour perfusion (France) — RCP, translated from French", BU("64216338"), BD), NEML_SRC],
  dose: { tagline: "Fructose 5% infusion — rarely used alternative to dextrose; dose by fluid needs; never in fructose intolerance.",
    cautionTitle: "Fructose intolerance",
    caution: "Contraindicated in congenital fructose (levulose) intolerance, fluid overload and methanol poisoning. Infuse slowly because of the risk of unwanted osmotic diuresis. Monitor fluid and sodium balance, potassium, phosphate, blood glucose and glycosuria; add insulin and potassium if needed [EU-SmPC, translated].",
    adult: [{ ind: "Fluid / energy", text: "By weight and clinical state; slow IV." }],
    child: [{ ind: "Fluid", text: "By weight; exclude fructose intolerance." }] }
});

FDB_M("mequinol", {
  inn: "Mequinol (4-hydroxyanisole) 8%", atc: "D11AX06", cls: "Topical depigmenting agent",
  linked: ["hydroquinone", "tretinoin", "azelaic-acid"],
  forms: ["Ointment 8% (Any 8%) [EU-SmPC]."],
  moa: "Monomethyl ether of hydroquinone; inhibits melanin synthesis [EU-SmPC].",
  pk: ["Not stated [EU-SmPC]."],
  ind: { adult: ["Acquired melanin hyperpigmentation: melasma, post-inflammatory and chemical (perfume) melanosis [EU-SmPC]."], paed: ["Contraindicated under 12 [EU-SmPC]."] },
  adult: [["Apply", "Twice daily; reduce as it improves; then at least once weekly to maintain [EU-SmPC]."], ["Sun", "Strict sun protection during and after treatment [EU-SmPC]."]],
  paed: { tiers: ["12 years and over: as adults [EU-SmPC].", "Under 12: contraindicated [EU-SmPC]."], transition: "As adults from 12.", calcNote: "Topical — no calculator." },
  adj: { preg: "Avoid in pregnancy and breastfeeding as a precaution [EU-SmPC].", other: "Do not mix with other creams (oxidants, metals) [EU-SmPC]." },
  tox: { human: "Not applicable [EU-SmPC].", animal: LD, manage: "Not applicable [EU-SmPC]." },
  contra: ["Hypersensitivity; children under 12 [EU-SmPC]."],
  ae: { common: ["Irritation or sensitisation (rare) [EU-SmPC]."], serious: ["Post-inflammatory hypermelanosis [EU-SmPC]", "Patchy 'confetti' depigmentation and hypomelanosis away from treated areas [EU-SmPC]", "Lanolin eczema [EU-SmPC]"] },
  monitor: ["Avoid eyes and mucous membranes [EU-SmPC]."],
  local: notBT("Sun protection and azelaic acid are alternatives [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [EU("Any 8 pour cent, pommade (France) — RCP, translated from French", BU("65980246"), BD), NEML_SRC],
  dose: { tagline: "Depigmenting ointment for melasma — twice daily, then weekly maintenance, with strict sunscreen; not under 12.",
    cautionTitle: "Sun protection",
    caution: "Avoid sun exposure of the hyperpigmented areas or use total-block sunscreen both during and after treatment. Avoid contact with eyes and mucous membranes. Contraindicated in children under 12 years. Confetti-like depigmentation at the application site and hypomelanosis away from treated areas have been reported [EU-SmPC, translated].",
    adult: [{ ind: "Melasma", text: "Apply BD; then ≥ weekly." }],
    child: [{ ind: "≥ 12 y", text: "As adults; not under 12." }] }
});

FDB_M("isothipendyl", {
  inn: "Isothipendyl (hydrochloride) 0.75% gel", atc: "D04AA22 R06AD09", cls: "Topical phenothiazine antihistamine (antipruritic)",
  linked: ["promethazine", "calamine"],
  forms: ["Gel 0.75% (Apaisylgel); cream 0.75% (Sedermyl) [EU-SmPC]."],
  moa: "H1 antihistamine of the azaphenothiazine group with atropine-like properties [EU-SmPC].",
  pk: ["Skin absorption not known; systemic effects possible on large or damaged areas [EU-SmPC]."],
  ind: { adult: ["Local symptomatic treatment of itching, especially insect bites [EU-SmPC]."], paed: ["Over 2 years [EU-SmPC]."] },
  adult: [["Apply", "2–3 times daily on the bite only; not more than 5 days without medical advice [EU-SmPC]."]],
  paed: { tiers: ["Over 2 years: as adults [EU-SmPC].", "Under 2 years: not established [EU-SmPC]."], transition: "As adults.", calcNote: "Topical — no calculator." },
  adj: { preg: "Use with caution in pregnancy and breastfeeding (atropine-like); not on the breasts [EU-SmPC].", other: "Skin sensitisation can cause cross-reactions with systemic phenothiazines, some local anaesthetics and antihistamines [EU-SmPC]." },
  tox: { human: "Phenothiazine overdose: seizures (especially infants and children), impaired consciousness, coma [EU-SmPC].", animal: LD, manage: "Symptomatic treatment in a specialised unit [EU-SmPC]." },
  contra: ["Hypersensitivity; history of antihistamine allergy; infected or irritated skin; weeping lesions; eczema [EU-SmPC]."],
  ae: { common: ["Local skin sensitisation [EU-SmPC]."], serious: ["Photosensitisation (very rare) [EU-SmPC]", "Generalised hypersensitivity (very rare) [EU-SmPC]"] },
  monitor: ["Look for and treat the cause of itch [EU-SmPC].", "Not on large areas, under occlusion, on broken skin or mucosa [EU-SmPC]."],
  local: notBT("Calamine lotion or oral chlorphenamine are usual alternatives [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [EU("Apaisylgel 0,75 %, gel pour application cutanée (France) — RCP, translated from French", BU("60911036"), BD), NEML_SRC],
  dose: { tagline: "Antihistamine gel for insect-bite itch — apply 2–3 times daily on the bite, up to 5 days; over 2 years.",
    cautionTitle: "Small areas only",
    caution: "Do not apply to a large area, under an occlusive dressing or on broken skin because of the risk of absorption into the blood; do not apply to mucous membranes. Risk of skin sensitisation and photosensitisation; sensitisation may later rule out some systemic phenothiazines, local anaesthetics and antihistamines. Overdose of phenothiazines causes seizures, especially in infants and children [EU-SmPC, translated].",
    adult: [{ ind: "Insect-bite itch", text: "Apply 2–3 × daily; ≤ 5 days." }],
    child: [{ ind: "> 2 years", text: "As adults." }] }
});

})();
/* Brands — not yet checked for this batch; left empty */
(function(){ const B = {};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
