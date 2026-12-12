/* Clinical Disease Guide — Drug monograph database, batch FX-90 (12 Dec 2026): enoximone, altretamine, promestriene, hexamidine, somatostatin.
   No US or UK labels exist. Sources: German Fachinformation (translated, tag EU-SmPC).
   Research copies in _work/research/intl2/. Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-90 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const ADULT = pop(216, null, null, null);
const EU = (t, url, rev) => ["EU-SmPC", t + " — " + rev, url];
const FI = "Fachinfo-Service (Germany)";
const BD = "BDPM (France), RCP updated 30/11/2026", BU = id => "https://base-donnees-publique.medicaments.gouv.fr/medicament/" + id + "/extrait";

FDB_M("enoximone", {
  inn: "Enoximone", atc: "C01CE03", cls: "Phosphodiesterase-3 inhibitor inotrope",
  linked: ["milrinone", "dobutamine", "levosimendan"],
  forms: ["Injection 100 mg/20 mL concentrate (Perfane), pH ~12, contains alcohol [EU-SmPC]."],
  moa: "PDE-3 inhibition — inotropy and vasodilation [UNVERIFIED-KNOWLEDGE].",
  pk: ["Not detailed here [NEP]."],
  ind: { adult: ["Short-term treatment of acute congestive heart failure [EU-SmPC]."], paed: ["Must not be used in children [EU-SmPC]."] },
  adult: [["Initial (bolus)", "0.5–1.0 mg/kg at ≤ 12.5 mg/min; repeat 0.5 mg/kg every 30 min until response or 3.0 mg/kg cumulative [EU-SmPC]."], ["Initial (infusion)", "90 micrograms/kg/min for 10–30 min [EU-SmPC]."], ["Maintenance", "Repeat injections 4–8 times/24 h up to the initial effective dose (max 3.0 mg/kg), or infusion 5–20 micrograms/kg/min for up to 48 h [EU-SmPC]."], ["Preparation", "Dilute 1:1 in NaCl 0.9% or water ONLY, in plastic containers; no glucose, no glass, no refrigeration, nothing else in the line [EU-SmPC]."]],
  paed: { tiers: ["Not to be used [EU-SmPC]."], transition: "Adults.", calcNote: "Per-kg bolus with cumulative cap and µg/kg/min infusion — no calculator block; follow protocol text." },
  adj: { preg: "Only if benefit justifies risk [EU-SmPC].", other: "Alcohol excipient: avoid disulfiram-like drugs and CNS depressants [EU-SmPC]." },
  tox: { human: "Hypotension [EU-SmPC].", animal: LD, manage: "Reduce or stop; support circulation [EU-SmPC]." },
  contra: ["Severe obstructive cardiomyopathy or valve disease; severe uncorrected hypovolaemia; supraventricular tachyarrhythmias; ventricular aneurysm; hypersensitivity [EU-SmPC]."],
  ae: { common: ["Headache, insomnia, nausea, vomiting, diarrhoea [EU-SmPC]."], serious: ["Hypotension; SVT and ventricular tachyarrhythmias — may need stopping [EU-SmPC]", "Moderate thrombocytopenia [EU-SmPC]"] },
  monitor: ["BP, ECG, haemodynamics [UNVERIFIED-KNOWLEDGE].", "Platelets [EU-SmPC]."],
  local: notBT("Dobutamine is the usual inotrope [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [EU("Perfane 100 mg/20 mL, solution injectable (France) — RCP, translated from French", BU("60938745"), BD), NEML_SRC],
  dose: { tagline: "IV PDE-3 inotrope for acute heart failure — 0.5–1 mg/kg boluses (max 3 mg/kg) or 5–20 mcg/kg/min.",
    cautionTitle: "Dilution and crystallisation", caution: "The solution (pH about 12) MUST BE DILUTED before injection and is strictly intravenous. Dilute only in 0.9% sodium chloride or water for injection — not glucose (crystallisation) — using ONLY PLASTIC containers, do not refrigerate dilutions, and mix nothing else in the same container or line [EU-SmPC, translated].",
    adult: [{ ind: "Acute heart failure", text: "0.5–1 mg/kg IV (≤ 12.5 mg/min), repeat 0.5 mg/kg q30min to 3 mg/kg; or 5–20 mcg/kg/min ≤ 48 h." }],
    child: [{ ind: "—", text: "Not to be used." }] }
});

FDB_M("altretamine", {
  inn: "Altretamine (hexamethylmelamine)", atc: "L01XX03", cls: "Oral cytotoxic antineoplastic",
  linked: ["cisplatin", "topotecan", "etoposide"],
  forms: ["Capsules 100 mg (Hexastat) [EU-SmPC]."],
  moa: "Cytotoxic (alkylating-like after activation) [UNVERIFIED-KNOWLEDGE].",
  pk: ["Not detailed here [NEP]."],
  ind: { adult: ["Second-line ovarian cancer and small-cell lung cancer [EU-SmPC]."], paed: ["Not applicable [EU-SmPC]."] },
  adult: [["Monotherapy", "260 mg/m²/day for 14–21 consecutive days, every 28 days [EU-SmPC]."], ["Combination", "Usually 150 mg/m²/day for 8–14 days, every 28 days [EU-SmPC]."], ["How", "Daily dose in 2–3 doses after meals and at bedtime; do not open capsules; give antiemetics [EU-SmPC]."]],
  paed: { tiers: ["Not applicable [EU-SmPC]."], transition: "Adults.", calcNote: "BSA-based oncology dosing — no calculator block." },
  adj: { preg: "Contraindicated in pregnancy and breast-feeding [EU-SmPC].", other: "Contraindicated with yellow fever vaccine and prophylactic phenytoin [EU-SmPC]." },
  tox: { human: "Exaggerated side effects; daily FBC [EU-SmPC].", animal: LD, manage: "Symptomatic, guided by blood counts [EU-SmPC]." },
  contra: ["Pregnancy and breast-feeding; gluten hypersensitivity (wheat starch); yellow fever vaccine; prophylactic phenytoin [EU-SmPC]."],
  ae: { common: ["Nausea, vomiting, anorexia [EU-SmPC].", "Moderate thrombocytopenia, granulocytopenia, anaemia [EU-SmPC]."], serious: ["Reversible peripheral neuropathy and CNS effects (confusion, depression, hallucinations) with prolonged use [EU-SmPC]", "Cystitis; amenorrhoea, azoospermia [EU-SmPC]"] },
  monitor: ["FBC before each cycle; delay if neutrophils < 1500/mm³ and/or platelets 75,000–100,000/mm³ [EU-SmPC].", "Neurological examination [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [EU("Hexastat, gélule (France) — RCP, translated from French", BU("69985098"), BD), NEML_SRC],
  dose: { tagline: "Oral second-line cytotoxic for ovarian and small-cell lung cancer — 260 mg/m²/day for 14–21 days every 28 days.",
    cautionTitle: "Blood counts before each cycle", caution: "Do a full blood count before each cycle; if neutrophils are below 1500/mm³ and/or platelets 75,000–100,000/mm³, delay treatment until normal. Capsules must not be opened — the powder is irritant [EU-SmPC, translated].",
    adult: [{ ind: "Oncology (specialist)", text: "260 mg/m²/day × 14–21 days q28d (combination 150 mg/m²)." }],
    child: [{ ind: "—", text: "Not applicable." }] }
});

FDB_M("promestriene", {
  inn: "Promestriene", atc: "G03CA09", cls: "Locally acting vaginal estrogen",
  linked: ["estriol", "estradiol"],
  forms: ["Vaginal capsules 10 mg; cream 1% (Colpotrophine) [EU-SmPC]."],
  moa: "Estrogen with very low systemic absorption [EU-SmPC].",
  pk: ["Very low systemic passage [EU-SmPC]."],
  ind: { adult: ["Vaginal atrophy from estrogen deficiency after menopause [EU-SmPC]."], paed: ["Not applicable [NEP]."] },
  adult: [["Usual", "1 vaginal capsule (10 mg) daily for 20-day courses; maintenance courses may be needed [EU-SmPC]."], ["Progestogen", "Not recommended to add one [EU-SmPC]."]],
  paed: { tiers: ["Not applicable [NEP]."], transition: "Adults.", calcNote: "Fixed-dose calculator." },
  adj: { hepatic: "Acute/past liver disease contraindicated until normal [EU-SmPC].", preg: "Not indicated; contraindicated in breast-feeding [EU-SmPC].", other: "Contraindicated with spermicides and latex condoms (condom rupture) [EU-SmPC]." },
  tox: { human: "Systemic overdose unlikely; local irritation [EU-SmPC].", animal: LD, manage: "—" },
  contra: ["Known/suspected/past breast cancer; estrogen-dependent tumours; undiagnosed bleeding; untreated endometrial hyperplasia; past or current VTE; thrombophilia; recent arterial thromboembolism; liver disease; porphyria; breast-feeding; with spermicides or latex condoms; hypersensitivity [EU-SmPC]."],
  ae: { common: ["Local irritation, vulvovaginal pruritus [EU-SmPC]."], serious: ["Hypersensitivity [EU-SmPC]", "Vaginal bleeding — investigate [EU-SmPC]"] },
  monitor: ["Annual benefit–risk review [EU-SmPC]."],
  local: notBT("Estriol vaginal cream where available [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "promestriene", indication_id: "adult", label: "Vaginal atrophy — 10 mg vaginal capsule once daily for 20 days (postmenopausal woman)", route: "PV", population: ADULT,
      basis: "fixed", dose: { value: 10, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 10, max_daily: 10, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "vaginal capsule", strength: 10, unit: "mg" }], rounding: "Whole capsule", flags: ["Not with latex condoms or spermicides"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Colpotrophine, capsule vaginale (France) — RCP, translated from French", BU("62972842"), BD), NEML_SRC],
  dose: { tagline: "Minimally absorbed vaginal estrogen for postmenopausal atrophy — one 10 mg capsule daily for 20 days.",
    cautionTitle: "HRT rules apply", caution: "For postmenopausal symptoms, HRT should be started only if symptoms harm quality of life, with a careful benefit–risk assessment at least once a year; continue only while benefit outweighs risk [EU-SmPC, translated].",
    adult: [{ ind: "Vaginal atrophy", text: "1 capsule PV daily × 20 days.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not applicable." }] }
});

FDB_M("hexamidine", {
  inn: "Hexamidine (di-isethionate)", atc: "D08AC04 R01AX07 R02AA18 S01AX08 S03AA05", cls: "Diamidine antiseptic",
  linked: ["chlorhexidine", "chloramphenicol", "tobramycin"],
  forms: ["Eye drops 0.1%; nasal spray 0.1% (Desomedine); skin solutions (Hexomedine) [EU-SmPC; skin form UNVERIFIED-KNOWLEDGE]."],
  moa: "Cationic antiseptic, mainly Gram-positive activity [EU-SmPC].",
  pk: ["Negligible systemic exposure from eye use [EU-SmPC]."],
  ind: { adult: ["Eye drops: bacterial conjunctivitis, keratoconjunctivitis, blepharitis, dacryocystitis [EU-SmPC]."], paed: ["Limited data; not for neonatal prophylaxis [EU-SmPC]."] },
  adult: [["Eye drops", "1 drop 4–6 times daily; max 8 days; nasolacrimal occlusion 2 min [EU-SmPC]."]],
  paed: { tiers: ["Under 2 years: max 5 drops/eye/day (borax/boric acid — fertility concern) [EU-SmPC].", "Not for neonatal conjunctival prophylaxis [EU-SmPC]."], transition: "Adult dose.", calcNote: "Drops — no calculator block." },
  adj: { preg: "Can be used if needed (negligible exposure) [EU-SmPC].", other: "Incompatible with anionic compounds; avoid other antiseptics together [EU-SmPC]." },
  tox: { human: "Rinse with sterile saline [EU-SmPC].", animal: LD, manage: "Rinse [EU-SmPC]." },
  contra: ["Hypersensitivity to hexamidine or diamidines [EU-SmPC]."],
  ae: { common: ["Irritation [EU-SmPC]."], serious: ["Sensitisation/allergy [EU-SmPC]"] },
  monitor: ["No contact lenses during treatment; space other drops ≥ 15 min [EU-SmPC].", "Avoid long or repeated courses (resistance) [EU-SmPC]."],
  local: notBT("Chloramphenicol eye drops (NEML) [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [EU("Desomedine 0,1 %, collyre en solution (France) — RCP, translated from French", BU("62186241"), BD), NEML_SRC],
  dose: { tagline: "Antiseptic eye drops for bacterial conjunctivitis — 1 drop 4–6 times daily for up to 8 days.",
    cautionTitle: "Infants and contact lenses", caution: "Because of borax and boric acid, do not give children under 2 years more than 5 drops per eye per day (possible harm to future fertility). Contact lenses are contraindicated during treatment; total duration must not exceed 8 days [EU-SmPC, translated].",
    adult: [{ ind: "Conjunctivitis", text: "1 drop 4–6×/day ≤ 8 days." }],
    child: [{ ind: "< 2 years", text: "Max 5 drops/eye/day." }] }
});

FDB_M("somatostatin", {
  inn: "Somatostatin", atc: "H01CB01", cls: "Hypothalamic hormone (splanchnic vasoconstrictor, antisecretory)",
  linked: ["octreotide", "terlipressin", "vasopressin"],
  forms: ["Powder 3 mg + solvent for IV infusion (Somatostatine Viatris and others) [EU-SmPC]."],
  moa: "Inhibits GI secretion and splanchnic blood flow; inhibits insulin and glucagon [EU-SmPC; flow UNVERIFIED-KNOWLEDGE].",
  pk: ["Very short half-life — continuous infusion [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Postoperative digestive fistulae; emergency treatment of bleeding oesophageal varices pending specific therapy [EU-SmPC]."], paed: ["Not stated [NEP]."] },
  adult: [["General", "About 0.004 mg/kg/h continuously [EU-SmPC]."], ["Variceal bleeding", "0.25 mg IV over > 1 min, then 0.25 mg/h for up to 48 h; stop if ineffective after 8 h [EU-SmPC]."], ["Fistula", "0.25 mg/h; continue up to 10 days if output falls > 70% in 48 h; taper over 24 h [EU-SmPC]."]],
  paed: { tiers: ["Not stated [NEP]."], transition: "Adults.", calcNote: "Continuous infusion — no calculator block." },
  adj: { preg: "Avoid unless needed (insufficient data) [EU-SmPC wording partial]." },
  tox: { human: "Abdominal discomfort, nausea, flushing, hypotension or bradycardia with rapid injection [EU-SmPC].", animal: LD, manage: "Slow or stop the infusion [EU-SmPC]." },
  contra: ["Hypersensitivity [EU-SmPC]."],
  ae: { common: ["Abdominal discomfort, flushing, nausea, bradycardia with too-rapid injection [EU-SmPC]."], serious: ["Hypo- and hyperglycaemia [EU-SmPC]", "Allergic reactions incl. bronchospasm [EU-SmPC]"] },
  monitor: ["Blood glucose throughout [EU-SmPC].", "Parenteral nutrition alongside [EU-SmPC]."],
  local: notBT("Octreotide or terlipressin for variceal bleeding [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [EU("Somatostatine Viatris 3 mg/1 ml (France) — RCP, translated from French", BU("60272948"), BD), NEML_SRC],
  dose: { tagline: "Native somatostatin infusion for variceal bleeding and fistulae — 250 mcg bolus then 250 mcg/h.",
    cautionTitle: "Glucose and rebound", caution: "Because somatostatin inhibits glucagon and insulin release, monitor blood glucose during treatment. Abrupt or unplanned interruption can cause secretory rebound, so stop gradually [EU-SmPC, translated].",
    adult: [{ ind: "Variceal bleed", text: "0.25 mg IV slowly, then 0.25 mg/h ≤ 48 h." }],
    child: [{ ind: "—", text: "Not stated." }] }
});

})();
(function(){ const B = {};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
