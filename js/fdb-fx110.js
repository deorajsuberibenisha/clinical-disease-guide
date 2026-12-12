/* Clinical Disease Guide — Drug monograph database, batch FX-110 (12 Dec 2026): piketoprofen, ritodrine, merbromin, almasilate, deanol (with heptaminol).
   No US or UK labels exist. Sources: Spanish AEMPS SmPCs (translated, tag EU-SmPC).
   Research copies in _work/research/intl4/. Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-110 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const ADULT = pop(216, null, null, null);
const EU = (t, url, rev) => ["EU-SmPC", t + " — " + rev, url];
const FI = "Fachinfo-Service (Germany)";
const ES = "AEMPS CIMA (Spain)", CM = k => "https://cima.aemps.es/cima/pdfs/ft/" + k + "/FT_" + k + ".pdf";

FDB_M("piketoprofen", {
  inn: "Piketoprofen (topical)", atc: "M02AA28", cls: "Topical NSAID",
  linked: ["ketoprofen", "diclofenac", "ibuprofen"],
  forms: ["Cream 18 mg/g; gel 18 mg/g; cutaneous spray 33.28 mg/mL (Calmatel) [EU-SmPC]."],
  moa: "NSAID — local anti-inflammatory and analgesic [EU-SmPC].",
  pk: ["Topical; systemic effects possible over large areas or long use [EU-SmPC]."],
  ind: { adult: ["Local relief of mild occasional pain and inflammation from minor bruises, knocks, strains, torticollis, low back pain and mild sprains [EU-SmPC]."], paed: ["Adolescents over 12 years [EU-SmPC]."] },
  adult: [["Cream/gel", "1.5–2 g to the affected area 3–4 times daily, max 7 days [EU-SmPC]."], ["Spray", "1–2 sprays 3 times daily, max 7 days [EU-SmPC]."]],
  paed: { tiers: ["Over 12 y: as adults [EU-SmPC]."], transition: "As adults.", calcNote: "Topical — no calculator." },
  adj: { preg: "Avoid in pregnancy and breastfeeding unless benefit outweighs risk [EU-SmPC].", other: "Avoid sun/UVA on treated skin during and for 2 weeks after [EU-SmPC]." },
  tox: { human: "Overdose unlikely topically; none described [EU-SmPC].", animal: LD, manage: "Wash off [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity; known hypersensitivity (rhinitis, asthma, angioedema, urticaria) to aspirin or other NSAIDs [EU-SmPC]."],
  ae: { common: ["Application-site erythema, itch, burning, warmth [EU-SmPC]."], serious: ["Contact dermatitis, eczema, photosensitivity reactions [EU-SmPC]"] },
  monitor: ["Skin reaction [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Diclofenac gel [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [EU("Calmatel 18 mg/g crema / gel / 33,28 mg/ml solución para pulverización cutánea (Spain) — ficha técnica, translated from Spanish", CM(55832), "May 2023 (" + ES + ")"), NEML_SRC],
  dose: { tagline: "Topical NSAID — 1.5–2 g cream or gel 3–4 times daily for up to 7 days; avoid sun on treated skin.",
    cautionTitle: "Photosensitivity",
    caution: "Photosensitivity reactions have been reported: avoid sun and UVA on treated areas during treatment and for 2 weeks after. Do not apply to eyes, mucosa, open wounds or diseased skin, or to large areas for long periods (systemic effects possible). Contraindicated with aspirin/NSAID hypersensitivity [EU-SmPC, translated].",
    adult: [{ ind: "Strains/sprains", text: "1.5–2 g TDS–QDS, ≤ 7 days." }],
    child: [{ ind: "> 12 y", text: "As adults." }] }
});

FDB_M("ritodrine", {
  inn: "Ritodrine hydrochloride", atc: "G02CA01", cls: "Beta-2 agonist tocolytic",
  linked: ["nifedipine", "atosiban", "terbutaline", "salbutamol"],
  forms: ["Injection 10 mg/mL, 5 mL ampoule (Pre-par) [EU-SmPC]."],
  moa: "Mainly beta-2 sympathomimetic; relaxes uterine muscle and inhibits spontaneous or oxytocin/prostaglandin-induced contractions [EU-SmPC].",
  pk: ["Crosses the placenta — monitor the newborn [EU-SmPC]."],
  ind: { adult: ["Short-term treatment of uncomplicated preterm labour at 22–37 weeks [EU-SmPC].", "Acute fetal distress from uterine hypermotility in labour; prevention of preterm labour after surgery in pregnancy [EU-SmPC]."], paed: ["Not applicable [NEP]."] },
  adult: [["IV infusion", "Start 0.05 mg/min; increase by 0.05 mg/min every 10 min to response, side effects or max 0.35 mg/min; continue 12–48 h after tocolysis; total treatment no more than 48 h [EU-SmPC]."], ["IM (if infusion not possible)", "10 mg; repeat 10 mg after 1 h if needed, then 10–20 mg every 2–6 h, then every 12–48 h [EU-SmPC]."]],
  paed: { tiers: ["Not applicable [NEP]."], transition: "—", calcNote: "IM dose only; infusion is titrated." },
  adj: { preg: "Pregnancy use only from 22 weeks; monitor the newborn [EU-SmPC].", other: "Keep maternal heart rate ≤ 120/min; minimise fluid volume [EU-SmPC]." },
  tox: { human: "Nausea, vomiting, tremor, tachycardia, dyspnoea [EU-SmPC].", animal: LD, manage: "Symptomatic; beta-blocker treatment is not advised [EU-SmPC]." },
  contra: ["Hypersensitivity; gestation under 22 weeks; ischaemic heart disease or major risk factors; threatened abortion in 1st/2nd trimester; conditions where continuing pregnancy is dangerous (severe pre-eclampsia/eclampsia, intrauterine infection, bleeding placenta praevia, abruption, cord compression); fetal death or lethal anomaly; pulmonary hypertension; HOCM or LV outflow obstruction such as aortic stenosis [EU-SmPC]."],
  ae: { common: ["Maternal tachycardia, palpitations, tremor, nausea, hypokalaemia, hyperglycaemia [EU-SmPC]/[UNVERIFIED-KNOWLEDGE]."], serious: ["Maternal pulmonary oedema [EU-SmPC]", "Myocardial ischaemia [EU-SmPC]", "Arrhythmia from low potassium [EU-SmPC]"] },
  monitor: ["Continuous maternal BP, heart rate and ECG; fluid balance; glucose and lactate (diabetes); potassium; fetal monitoring [EU-SmPC]."],
  local: notBT("Nifedipine is the usual tocolytic [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "ritodrine", indication_id: "adult", label: "Preterm labour, IM (no infusion possible) — 10 mg, repeat after 1 h, then 10–20 mg q2–6h", route: "IM", population: ADULT,
      basis: "fixed", dose: { value: 10, unit: "mg", per: "dose" }, interval_h: null, caps: { max_single: 20, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "injection", strength: 10, unit: "mg/mL" }], rounding: "0.1 mL", flags: ["Specialist obstetric use with continuous ECG", "Max 48 h tocolysis", "Maternal HR ≤ 120"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Pre-par 10 mg/ml solución inyectable (Spain) — ficha técnica, translated from Spanish", CM(51227), "Aug 2017 (" + ES + ")"), NEML_SRC],
  dose: { tagline: "Beta-agonist tocolytic — IV 0.05 mg/min titrated to max 0.35 mg/min, no more than 48 h, specialist use.",
    cautionTitle: "Pulmonary oedema, heart",
    caution: "Only obstetricians experienced with tocolytics, in units with continuous maternal and fetal monitoring. Maternal pulmonary oedema and myocardial ischaemia have been reported — watch fluid balance and cardiorespiratory function, especially in multiple pregnancy, fluid overload, infection or pre-eclampsia; prefer a syringe pump. Monitor BP, heart rate, ECG, electrolytes, potassium and glucose; stop on signs of ischaemia. Do not exceed maternal heart rate 120/min or 48 h of treatment [EU-SmPC, translated].",
    adult: [{ ind: "Preterm labour", text: "IV infusion titrated; IM 10 mg if needed.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not applicable." }] }
});

FDB_M("merbromin", {
  inn: "Merbromin 2% solution", atc: "D08AK04", cls: "Organomercurial skin antiseptic",
  linked: ["povidone-iodine", "chlorhexidine"],
  forms: ["Cutaneous solution 20 mg/mL (Mercromina Film) [EU-SmPC]."],
  moa: "Organic mercury antiseptic [EU-SmPC].",
  pk: ["Absorbed only when used repeatedly on large wounds, burns or mucosa, or swallowed [EU-SmPC]."],
  ind: { adult: ["Disinfection of small superficial wounds — grazes, cracks and minor burns [EU-SmPC]."], paed: ["Same as adults [EU-SmPC]."] },
  adult: [["Wounds", "Clean and dry the wound; cover it and its edges with the dropper 2–3 times daily; wipe off excess after a few minutes [EU-SmPC]."]],
  paed: { tiers: ["Same as adults [EU-SmPC]."], transition: "As adults.", calcNote: "Topical — no calculator." },
  adj: { preg: "Avoid large areas or long use in pregnancy; caution in breastfeeding [EU-SmPC].", other: "Hydrogen peroxide decomposes it — dry first [EU-SmPC]." },
  tox: { human: "Rarely, with occlusive use on large or broken areas or mucosa, systemic mercury toxicity (acrodynia, neurotoxicity) [EU-SmPC].", animal: LD, manage: "Stop; specialist advice for mercury toxicity [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity; not in eyes or nostrils [EU-SmPC]."],
  ae: { common: ["Skin sensitisation (eczema, contact dermatitis) [EU-SmPC]."], serious: ["Miliaria, petechiae, skin exfoliation [EU-SmPC]"] },
  monitor: ["Skin reaction [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Povidone-iodine [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [EU("Mercromina Film 20 mg/ml solución cutánea (Spain) — ficha técnica, translated from Spanish", CM(49319), "Dec 2021 (" + ES + ")"), NEML_SRC],
  dose: { tagline: "Mercurial skin antiseptic for small wounds — apply 2–3 times daily; not on large areas.",
    cautionTitle: "Mercury absorption",
    caution: "Do not apply to large body areas or under non-breathable dressings; repeated use on large wounds, burns or mucosa can cause systemic mercury toxicity. Not for eyes or nostrils. Organic matter and serum reduce its activity [EU-SmPC, translated].",
    adult: [{ ind: "Small wounds", text: "Apply 2–3 times daily." }],
    child: [{ ind: "Small wounds", text: "As adults." }] }
});

FDB_M("almasilate", {
  inn: "Almasilate", atc: "A02AD05", cls: "Antacid (aluminium-magnesium silicate)",
  linked: ["magaldrate", "aluminium-hydroxide"],
  forms: ["Powder for oral suspension 1 g sachet (Dolcopin; authorisation since cancelled) [EU-SmPC]."],
  moa: "Non-absorbed antacid; 1 g neutralises 23 mEq HCl; inhibits pepsin and binds bile acids [EU-SmPC].",
  pk: ["Not absorbed [EU-SmPC]."],
  ind: { adult: ["Symptomatic relief of acidity and heartburn [EU-SmPC]."], paed: ["Over 12 years [EU-SmPC]."] },
  adult: [["Over 12 y", "1 sachet in half a glass of water 3–4 times daily, ½–1 h after main meals, plus at bedtime if needed; max 4 sachets a day; max 7 days [EU-SmPC]."]],
  paed: { tiers: ["Under 12: do not use [EU-SmPC]."], transition: "Adult dose from 12.", calcNote: "Calculator from 12 years." },
  adj: { renal: "Not in severe renal failure; caution mild–moderate [EU-SmPC].", preg: "Occasional use generally safe; avoid prolonged or high doses [EU-SmPC].", other: "Contains sodium bicarbonate 0.35 g per sachet [EU-SmPC]." },
  tox: { human: "Prolonged high doses or low-phosphate diet: hypophosphataemia and osteomalacia [EU-SmPC].", animal: LD, manage: "Stop; correct phosphate [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity; severe renal failure; children under 12 [EU-SmPC]."],
  ae: { common: ["Mild diarrhoea, constipation [EU-SmPC]."], serious: ["High doses/long use: faecal impaction, metabolic alkalosis, osteomalacia [EU-SmPC]"] },
  monitor: ["Phosphate with long use [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Aluminium/magnesium hydroxide antacid [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "almasilate", indication_id: "adult", label: "Heartburn — 1 g sachet 3–4 times daily (≥ 12 y; max 4 g/day, 7 days)", route: "PO", population: pop(144, null, null, null),
      basis: "fixed", dose: { value: 1, unit: "g", per: "dose" }, interval_h: 6, caps: { max_single: 1, max_daily: 4, unit: "g" }, weight_basis: "NEP",
      formulations: [{ form: "sachet", strength: 1, unit: "g", whole: true }], rounding: "Whole sachet", renal_note: "Avoid in severe renal failure.", flags: ["Max 7 days", "Separate from other medicines"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Dolcopin 1 g polvo para suspensión oral (Spain) — ficha técnica, translated from Spanish; authorisation cancelled", CM(52255), "Jun 2016 (" + ES + ")"), NEML_SRC],
  dose: { tagline: "Antacid sachet — 1 g 3–4 times daily after meals, max 4 a day for 7 days; 12 years and over.",
    cautionTitle: "Kidneys, phosphate",
    caution: "Not for severe renal failure and use cautiously in mild to moderate renal impairment. Do not use for more than 7 days or in children under 12. Prolonged high doses can cause phosphate depletion and osteomalacia [EU-SmPC, translated].",
    adult: [{ ind: "Heartburn", text: "1 g TDS–QDS, ≤ 7 days.", calc: ["adult"] }],
    child: [{ ind: "< 12 y", text: "Do not use." }] }
});

FDB_M("deanol", {
  inn: "Deanol pidolate 250 mg + heptaminol 180 mg oral solution", atc: "N06BX04", cls: "Psychostimulant/nootropic (combination)",
  linked: ["heptaminol", "piracetam", "citicoline"],
  forms: ["Oral solution 5 mL ampoule: deanol pidolate 250 mg + heptaminol HCl 180 mg (Denubil; authorisation since cancelled) [EU-SmPC]."],
  moa: "Deanol is a choline precursor that raises brain acetylcholine; heptaminol is a cardiovascular analeptic [EU-SmPC].",
  pk: ["No pharmacokinetic data for the combination [EU-SmPC]."],
  ind: { adult: ["Symptomatic treatment of memory and attention problems during physical or mental exhaustion; adults over 18 only [EU-SmPC]."], paed: ["Contraindicated under 18 [EU-SmPC]."] },
  adult: [["Usual", "2–3 ampoules a day, each diluted in half a glass of water before a meal; last dose in the afternoon, not at night [EU-SmPC]."]],
  paed: { tiers: ["Under 18: contraindicated (alcohol content) [EU-SmPC]."], transition: "Adults.", calcNote: "Adult calculator counts deanol pidolate." },
  adj: { preg: "Contraindicated in pregnancy and breastfeeding [EU-SmPC].", other: "Each ampoule has 1.1 g ethanol, 1.5 g sucrose, 1 g sorbitol [EU-SmPC]." },
  tox: { human: "No overdose reported [EU-SmPC].", animal: LD, manage: "Symptomatic [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity; pregnancy; severe hypertension; hyperthyroidism; MAOIs; alcohol detoxification (disulfiram-like); under 18; breastfeeding [EU-SmPC]."],
  ae: { common: ["Headache, insomnia, itch — resolve with dose reduction or stopping [EU-SmPC]."], serious: ["Not reported [NEP]"] },
  monitor: ["BP in hypertension [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [
    { drug: "deanol", indication_id: "adult", label: "Fatigue-related memory/attention symptoms — 1 ampoule (250 mg deanol pidolate) 2–3 times daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 250, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 250, max_daily: 750, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "oral solution ampoule", strength: 50, unit: "mg/mL" }], rounding: "Whole 5 mL ampoule", flags: ["Contains alcohol 1.1 g/ampoule", "Last dose in the afternoon"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Denubil 250 mg/180 mg solución oral (Spain) — ficha técnica, translated from Spanish; authorisation cancelled", CM(49691), "Aug 2019 (" + ES + ")"), NEML_SRC],
  dose: { tagline: "Deanol + heptaminol tonic — 2–3 ampoules a day before meals, last in the afternoon; adults only.",
    cautionTitle: "Alcohol; BP; MAOIs",
    caution: "Because of heptaminol, contraindicated in severe hypertension, hyperthyroidism and with MAOIs. Each ampoule contains 1.1 g ethanol — contraindicated in alcohol detoxification, under 18s, pregnancy and breastfeeding. Contains sucrose and sorbitol (not for hereditary fructose intolerance) [EU-SmPC, translated].",
    adult: [{ ind: "Fatigue", text: "1 ampoule BD–TDS.", calc: ["adult"] }],
    child: [{ ind: "< 18 y", text: "Contraindicated." }] }
});

})();
/* Brands — not yet checked for this batch; left empty */
(function(){ const B = {};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
