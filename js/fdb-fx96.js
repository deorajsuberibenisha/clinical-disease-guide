/* Clinical Disease Guide — Drug monograph database, batch FX-96 (12 Dec 2026): bamipine, tyrothricin, octenidine, policresulen, fluprednidene (topical — no calculators).
   No US or UK labels exist. Sources: German Fachinformation (translated, tag EU-SmPC).
   Research copies in _work/research/intl3/. Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-96 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const ADULT = pop(216, null, null, null);
const EU = (t, url, rev) => ["EU-SmPC", t + " — " + rev, url];
const FI = "Fachinfo-Service (Germany)";

FDB_M("bamipine", {
  inn: "Bamipine (lactate)", atc: "D04AA15 R06AX01", cls: "Topical H1 antihistamine",
  linked: ["dimetindene", "diphenhydramine", "hydrocortisone"],
  forms: ["Gel 20 mg/g (2%) (Soventol Gel) — contains propylene glycol [EU-SmPC]."],
  moa: "H1-receptor antagonist relieving itch locally [UNVERIFIED-KNOWLEDGE].",
  pk: ["Local action [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Relief of mild to moderate itchy reactions to insect bites (e.g. mosquito bites) [EU-SmPC]."], paed: ["No age limit stated in the label [NEP]."] },
  adult: [["Usual", "Apply a thin layer several times daily, every ½ hour if needed; may be gently massaged in [EU-SmPC]."]],
  paed: { tiers: ["Not specified in the label [NEP]."], transition: "As adults.", calcNote: "Topical — no calculator." },
  adj: { preg: "Contraindicated in pregnancy and breastfeeding [EU-SmPC].", other: "None relevant topically [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "No overdose reported [EU-SmPC].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity; pregnancy and breastfeeding [EU-SmPC]."],
  ae: { common: ["Brief mild burning after application (very rare) [EU-SmPC]."], serious: ["Hypersensitivity reactions (very rare) [EU-SmPC]"] },
  monitor: ["Seek medical help quickly for very painful swelling and redness at the bite, or signs of allergy [EU-SmPC]."],
  local: notBT("Calamine or hydrocortisone cream are simple alternatives [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [EU("Soventol Gel 20 mg/g (Germany) — Fachinformation, translated from German", "https://fachinfo.de/pdf/004436", "Jan 2025 (" + FI + ")"), NEML_SRC],
  dose: { tagline: "Antihistamine gel for itchy insect bites — thin layer several times a day.",
    cautionTitle: "Severe bite reactions",
    caution: "For insect bites with very painful swelling and redness at the bite site, a doctor should be consulted as soon as possible. Contraindicated in pregnancy and breastfeeding [EU-SmPC, translated].",
    adult: [{ ind: "Insect bites", text: "Thin layer several times daily." }],
    child: [{ ind: "—", text: "No age-specific dosing in the label." }] }
});

FDB_M("tyrothricin", {
  inn: "Tyrothricin", atc: "D06AX08 R02AB02 S01AA05", cls: "Topical polypeptide antibiotic",
  linked: ["bacitracin", "fusidic-acid", "mupirocin"],
  forms: ["Wound gel 1 mg/g (0.1%) and wound powder 1 mg/g (Tyrosur) [EU-SmPC].", "Throat lozenges with local anaesthetic (Dorithricin) [EU-SmPC]."],
  moa: "Mixture of gramicidins and tyrocidines that disrupts bacterial membranes; too toxic for systemic use [UNVERIFIED-KNOWLEDGE].",
  pk: ["Not absorbed through intact skin [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Small, superficial, slightly weeping wounds with bacterial superinfection by sensitive organisms (cuts, scratches, grazes) [EU-SmPC]."], paed: ["No age limit stated for gel/powder [NEP]."] },
  adult: [["Gel", "2–3 times daily, enough to cover the area; dressing only for weeping wounds, changed every 1–2 days [EU-SmPC]."], ["Powder", "Sprinkle thinly 1–2 times daily, cover if needed [EU-SmPC]."], ["Review", "If no improvement after 1 week, reconsider; consider culture [EU-SmPC]."]],
  paed: { tiers: ["Not specified in the label [NEP]."], transition: "As adults.", calcNote: "Topical — no calculator." },
  adj: { preg: "No data; use with caution [EU-SmPC].", other: "None known [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "No overdose reported [EU-SmPC].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity; gel not for nasal mucosa (reports of impaired smell) [EU-SmPC]."],
  ae: { common: ["Burning on the skin (very rare) [EU-SmPC]."], serious: ["Hypersensitivity (very rare) [EU-SmPC]"] },
  monitor: ["Reassess after 1 week [EU-SmPC]."],
  local: notBT("Povidone-iodine or simple wound care are alternatives [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [EU("Tyrosur Wundheilgel / Wundheilpuder (Germany) — Fachinformation, translated from German", "https://fachinfo.de/pdf/002857", "Nov 2020 (" + FI + ")"), NEML_SRC],
  dose: { tagline: "Topical antibiotic gel or powder for small infected grazes — 2–3 times daily for up to a week.",
    cautionTitle: "Not for the nose",
    caution: "Tyrosur wound gel is not for use on the nasal mucosa; there are reports that this can impair the sense of smell. If there is no improvement after one week, treatment should be reconsidered [EU-SmPC, translated].",
    adult: [{ ind: "Infected small wounds", text: "Gel 2–3 × daily or powder 1–2 × daily." }],
    child: [{ ind: "—", text: "No age-specific dosing in the label." }] }
});

FDB_M("octenidine", {
  inn: "Octenidine dihydrochloride (with phenoxyethanol)", atc: "A01AB24 R02AA21", cls: "Antiseptic",
  linked: ["chlorhexidine", "povidone-iodine"],
  forms: ["Solution octenidine 0.1% + phenoxyethanol 2% (octenisept) [EU-SmPC].", "Mouth rinse, wound gel and spray versions [EU-SmPC]."],
  moa: "Cationic antiseptic that disrupts microbial membranes [UNVERIFIED-KNOWLEDGE].",
  pk: ["Not absorbed through skin or mucosa in relevant amounts [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Repeated, time-limited antisepsis of mucosa and adjacent skin before diagnostic or surgical procedures — ano-genital area (vagina, vulva, glans, before bladder catheterisation) and mouth [EU-SmPC].", "Short-term adjunct in interdigital fungal infection and antiseptic wound care [EU-SmPC]."], paed: ["Caution in low-birth-weight preterm infants (skin damage) [EU-SmPC]."] },
  adult: [["Apply", "Once daily with soaked swabs (at least 2) until fully wet, or spray where hard to reach [EU-SmPC]."], ["Contact time", "At least 1–2 minutes before further steps [EU-SmPC]."], ["Mouth", "Rinse 20 mL for 20 seconds only if the whole mouth needs treatment [EU-SmPC]."], ["Never", "Inject or irrigate into deep tissue with a syringe [EU-SmPC]."]],
  paed: { tiers: ["Preterm low-birth-weight infants: severe skin damage reported with aqueous 0.1% octenidine before invasive procedures — avoid excess, remove soaked materials [EU-SmPC]."], transition: "As adults.", calcNote: "Topical — no calculator." },
  adj: { preg: "No harmful effects known; use as needed [UNVERIFIED-KNOWLEDGE].", other: "Do not use with PVP-iodine on the same area (brown/violet discoloration) [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Overdose unlikely topically; accidental swallowing not considered dangerous [EU-SmPC].", animal: LD, manage: "Rinse affected area with plenty of Ringer's solution [EU-SmPC]." },
  contra: ["Hypersensitivity; not for irrigation of the abdominal cavity or bladder, or on the eardrum [EU-SmPC]."],
  ae: { common: ["Burning, redness, itching, warmth (rare); bitter taste after mouth rinse [EU-SmPC]."], serious: ["Persistent oedema, erythema and tissue necrosis after syringe irrigation of deep wounds, sometimes needing surgery [EU-SmPC]", "Contact allergy (very rare) [EU-SmPC]"] },
  monitor: ["Do not swallow large amounts or allow entry into the bloodstream [EU-SmPC]."],
  local: notBT("Chlorhexidine and povidone-iodine are the usual antiseptics [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [EU("octenisept Lösung (Germany) — Fachinformation, translated from German", "https://fachinfo.de/pdf/004267", "Apr 2026 (" + FI + ")"), NEML_SRC],
  dose: { tagline: "Mucosal and wound antiseptic — swab on, wait 1–2 minutes; never inject into deep wounds.",
    cautionTitle: "No syringe irrigation of deep wounds",
    caution: "The product is intended for surface use and must not be introduced into deep tissue, e.g. with a syringe. After irrigation of deep wounds with a syringe, persistent oedema, erythema and tissue necrosis have been reported, some requiring surgical revision. Do not use for irrigation of the abdominal cavity or bladder, or on the eardrum [EU-SmPC, translated].",
    adult: [{ ind: "Pre-procedure antisepsis", text: "Swab until wet; wait ≥ 1–2 min; once daily." }],
    child: [{ ind: "Preterm infants", text: "Avoid excess; remove soaked materials." }] }
});

FDB_M("policresulen", {
  inn: "Policresulen", atc: "D08AE02 G01AX03", cls: "Topical antiseptic and haemostatic (acidic polycondensate)",
  linked: ["metronidazole", "clindamycin"],
  forms: ["Vaginal concentrate 360 mg/g; vaginal pessaries 90 mg (Albothyl) [EU-SmPC]."],
  moa: "Strongly acidic polycondensate that coagulates damaged tissue and is antimicrobial [UNVERIFIED-KNOWLEDGE].",
  pk: ["Local action [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Local treatment of bacterial vaginosis [EU-SmPC]."], paed: ["Not applicable [NEP]."] },
  adult: [["Concentrate (by clinician)", "Up to 50 mL undiluted on a gauze swab via speculum, left 1–3 min; twice, 3–4 days apart [EU-SmPC]."], ["Pessary", "1 pessary (90 mg) at bedtime daily until symptoms settle; not more than 9 days [EU-SmPC]."]],
  paed: { tiers: ["Not applicable [NEP]."], transition: "Adults.", calcNote: "Topical — no calculator." },
  adj: { preg: "Only on strict indication in pregnancy and breastfeeding [EU-SmPC].", other: "None relevant [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "No overdose reported; seek advice if a pessary is swallowed [EU-SmPC].", animal: LD, manage: "Medical review [EU-SmPC]." },
  contra: ["Hypersensitivity [EU-SmPC]."],
  ae: { common: ["Vaginal dryness (very common); vaginal burning (common) [EU-SmPC]."], serious: ["Systemic allergic reactions incl. angioedema, generalised urticaria, anaphylaxis [EU-SmPC]"] },
  monitor: ["See the doctor if symptoms persist after treatment [EU-SmPC]."],
  local: notBT("Metronidazole is the NEML treatment for bacterial vaginosis [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [EU("Albothyl Konzentrat 36% Vaginallösung / Vaginalzäpfchen 90 mg (Germany) — Fachinformation, translated from German", "https://fachinfo.de/pdf/023941", "Apr 2025 (" + FI + ")"), NEML_SRC],
  dose: { tagline: "Local acid antiseptic for bacterial vaginosis — 1 pessary nightly for up to 9 days.",
    cautionTitle: "Allergic reactions",
    caution: "Systemic allergic reactions (e.g. angioedema, generalised urticaria) up to anaphylaxis have been reported. In pregnancy and breastfeeding use only on strict indication, considering the risk to mother and child [EU-SmPC, translated].",
    adult: [{ ind: "Bacterial vaginosis", text: "1 pessary at night, ≤ 9 days; or clinician concentrate ×2." }],
    child: [{ ind: "—", text: "Not applicable." }] }
});

FDB_M("fluprednidene", {
  inn: "Fluprednidene acetate", atc: "D07AB07 D07XB03", cls: "Moderately potent topical corticosteroid (class II)",
  linked: ["hydrocortisone", "betamethasone", "mometasone"],
  forms: ["Cream and ointment 1 mg/g (0.1%) (Decoderm); combinations with gentamicin, miconazole or salicylic acid [EU-SmPC]."],
  moa: "Topical glucocorticoid: anti-inflammatory, antipruritic, vasoconstrictor [UNVERIFIED-KNOWLEDGE].",
  pk: ["Absorption rises with large areas, occlusion and skin folds [EU-SmPC]."],
  ind: { adult: ["Inflammatory skin disease needing a moderately potent topical steroid, e.g. atopic eczema, contact eczema [EU-SmPC]."], paed: ["Children: limit to 2 weeks; limited data under 2 years [EU-SmPC]."] },
  adult: [["Usual", "Thin layer 1–3 times daily while inflammation persists [EU-SmPC]."], ["Children", "Maximum 2 weeks [EU-SmPC]."]],
  paed: { tiers: ["Children: up to 2 weeks [EU-SmPC].", "Under 2 years: insufficient data [EU-SmPC]."], transition: "As adults.", calcNote: "Topical — no calculator." },
  adj: { preg: "Not in the first trimester [EU-SmPC].", other: "None relevant [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "No overdose reported [EU-SmPC].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity; syphilis or TB skin lesions; varicella; vaccination reactions; rosacea and perioral (rosacea-like) dermatitis; acne; bacterial, fungal or viral skin infections; not for eyes or mucosa; first trimester of pregnancy [EU-SmPC]."],
  ae: { common: ["Local irritation [UNVERIFIED-KNOWLEDGE]."], serious: ["With large area (≥ 10% BSA) or long use (> 2–4 weeks), occlusion or folds: atrophy, telangiectasia, striae, steroid acne, perioral dermatitis, hypertrichosis [EU-SmPC]", "Systemic steroid effects with extensive use [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Not on atrophic skin, wounds or ulcers [EU-SmPC]."],
  local: notBT("Betamethasone and hydrocortisone creams are NEML topical steroids [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [EU("Decoderm Creme 1 mg/g (Germany) — Fachinformation, translated from German", "https://fachinfo.de/pdf/000518", "Dec 2026 (" + FI + ")"), NEML_SRC],
  dose: { tagline: "Moderate-strength steroid cream for eczema — thin layer 1–3 times daily; children no more than 2 weeks.",
    cautionTitle: "Skin atrophy",
    caution: "With large-area (about 10% of body surface or more) and/or prolonged use (beyond 2–4 weeks), especially under occlusion or in skin folds, local skin changes such as atrophy can occur. Use in children should be limited to two weeks [EU-SmPC, translated].",
    adult: [{ ind: "Eczema", text: "Thin layer 1–3 × daily." }],
    child: [{ ind: "Eczema", text: "As adults, max 2 weeks." }] }
});

})();
/* Brands — not yet checked for this batch; left empty */
(function(){ const B = {};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
