/* Clinical Disease Guide — Drug monograph database, batch FX-70 (11 Dec 2026): bambuterol, fenticonazole, calcium dobesilate, dimetindene, antazoline.
   No US labels exist for these. Sources: UK SmPCs (eMC), Irish SmPC (HPRA), manufacturer SmPC/leaflet (OM Pharma, Novartis core PIL), Romanian SmPC (translated).
   Research copies in _work/research/intl2/. Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-70 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const ADULT = pop(216, null, null, null);
const EU = (t, url, rev) => ["EU-SmPC", t + " — " + rev, url];
const UK = (t, id, rev) => ["UK-SmPC", t + " — SmPC, revised " + rev + " (electronic medicines compendium)", "https://www.medicines.org.uk/emc/product/" + id + "/smpc"];

FDB_M("bambuterol", {
  inn: "Bambuterol hydrochloride", atc: "R03CC12", cls: "Long-acting oral beta-2 agonist (pro-drug of terbutaline)",
  linked: ["terbutaline", "salbutamol", "montelukast", "suxamethonium"],
  forms: ["Tablets 10 mg and 20 mg (Bambec) [UK-SmPC].", "UK product now discontinued; still sold in parts of Asia [UNVERIFIED-KNOWLEDGE]."],
  moa: "Bis-dimethylcarbamate pro-drug slowly converted (hydrolysis and oxidation) to the selective beta-2 agonist terbutaline; also partly inhibits plasma cholinesterase [UK-SmPC].",
  pk: ["~17.5% of an oral dose absorbed; bambuterol escapes first-pass, bioavailability ~10% [UK-SmPC].", "Protein binding 40–50%; terminal half-life 9–17 h; terbutaline excreted mainly by the kidneys [UK-SmPC].", "Conversion unpredictable in liver cirrhosis [UK-SmPC]."],
  ind: { adult: ["Asthma, bronchospasm and/or reversible airways obstruction — always with optimal anti-inflammatory therapy (e.g. inhaled corticosteroid) [UK-SmPC]."], paed: ["Should not be used in children until clinical documentation is complete [UK-SmPC]."] },
  adult: [["Asthma / reversible obstruction", "Once daily shortly before bedtime. Start 10–20 mg; 10 mg may rise to 20 mg after 1–2 weeks. Patients who tolerated beta-2 agonists before: 20 mg start and maintenance [UK-SmPC]."], ["Elderly", "No adjustment [UK-SmPC]."]],
  paed: { tiers: ["Not recommended in children [UK-SmPC]."], transition: "Adults.", calcNote: "Fixed-dose calculator (adult)." },
  adj: { renal: "GFR < 50 mL/min: halve the starting dose [UK-SmPC].", hepatic: "Significant hepatic dysfunction or cirrhosis: not recommended — use terbutaline itself [UK-SmPC].", preg: "Caution in the first trimester; tocolytic effect near term; transient hypoglycaemia in preterm newborns after maternal beta-2 agonists. Terbutaline enters breast milk — weigh benefit [UK-SmPC].", other: "Prolongs suxamethonium block up to 2-fold (taken the evening before surgery); avoid halothane; avoid non-selective beta-blockers; hypokalaemia with diuretics, xanthines, steroids [UK-SmPC]." },
  tox: { human: "Terbutaline-type overdose: headache, anxiety, tremor, cramps, tachycardia, arrhythmias, hypotension, hyperglycaemia, lactic acidosis, hypokalaemia; plasma cholinesterase inhibition that may last days [UK-SmPC].", animal: LD, manage: "Usually none needed; in severe cases gastric lavage and charcoal, check acid–base, glucose, electrolytes; cardioselective beta-blocker for significant arrhythmias (caution in bronchospasm); volume expander for hypotension [UK-SmPC]." },
  contra: ["Hypersensitivity to bambuterol or excipients; not recommended in children [UK-SmPC]."],
  ae: { common: ["Tremor, headache, restlessness (very common); sleep disturbance, palpitations, muscle cramps (common) — tolerance usually within 1–2 weeks [UK-SmPC]."], serious: ["Hypokalaemia, arrhythmias (AF, SVT), myocardial ischaemia, paradoxical bronchospasm [UK-SmPC]", "Hypersensitivity incl. angioedema, collapse [UK-SmPC]"] },
  monitor: ["Potassium in acute severe asthma; glucose in diabetes at the start [UK-SmPC].", "Worsening control means worsening disease — review urgently; never start or increase during an acute exacerbation [UK-SmPC]."],
  local: notBT("Salbutamol and inhaled steroids are the Bhutan asthma medicines [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "bambuterol", indication_id: "asthma", label: "Asthma — 10–20 mg once daily at bedtime (adult)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 10, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 20, max_daily: 20, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 10, unit: "mg" }, { form: "tablet", strength: 20, unit: "mg" }], rounding: "Whole tablets", renal_note: "GFR < 50: halve the starting dose (5 mg)", flags: ["May rise to 20 mg after 1–2 weeks", "Always with an inhaled steroid", "Tell the anaesthetist — prolongs suxamethonium"], sources: ["UK-SmPC"] }
  ],
  sources: [UK("Bambec Tablets 10 mg (AstraZeneca) — copy of the eMC print version via e-lactancia", 1651, "25 Jan 2017"), NEML_SRC],
  dose: { tagline: "Once-nightly oral pro-drug of terbutaline for asthma — only alongside an inhaled steroid.",
    cautionTitle: "Suxamethonium and asthma control",
    caution: "Bambuterol prolongs the muscle-relaxing effect of suxamethonium (succinylcholine). A prolongation of the muscle-relaxing effect of suxamethonium of up to 2-fold has been observed in some patients after taking Bambec 20 mg on the evening prior to surgery ... Treatment with Bambec must not be begun or the dose increased during an acute exacerbation of the asthma [UK-SmPC].",
    adult: [{ ind: "Asthma", text: "10–20 mg once at bedtime; halve start if GFR < 50.", calc: ["asthma"] }],
    child: [{ ind: "—", text: "Not recommended." }] }
});

FDB_M("fenticonazole", {
  inn: "Fenticonazole nitrate", atc: "D01AC12 G01AF12", cls: "Imidazole antifungal — vaginal",
  linked: ["clotrimazole", "miconazole", "fluconazole"],
  forms: ["Vaginal capsules 200 mg and 600 mg (Gynoxin) [EU-SmPC].", "Cream 2% and vaginal solution in some countries [UNVERIFIED-KNOWLEDGE]."],
  moa: "Broad-spectrum imidazole antimycotic, fungistatic and fungicidal against dermatophytes and Candida albicans [EU-SmPC].",
  pk: ["Negligible systemic absorption after vaginal use [EU-SmPC]."],
  ind: { adult: ["Topical treatment of vulvovaginal infections due to Candida albicans [EU-SmPC]."], paed: ["Not established under 16 years [EU-SmPC]."] },
  adult: [["Vulvovaginal candidiasis", "One 200 mg capsule at bedtime for 3 days, or one 600 mg capsule at bedtime once; may repeat after 3 days if needed. Insert deep into the vagina [EU-SmPC]."]],
  paed: { tiers: ["16 years and over: as adults [EU-SmPC].", "Under 16: not established [EU-SmPC]."], transition: "Adult dose from 16 years.", calcNote: "Vaginal — no calculator." },
  adj: { preg: "Use in pregnancy and breast-feeding only under medical supervision; low systemic exposure expected [EU-SmPC].", other: "Oils in the capsule may damage latex condoms and diaphragms; vaginal products may inactivate spermicides [EU-SmPC]." },
  tox: { human: "No overdose reported; if swallowed, abdominal pain and vomiting may occur [EU-SmPC].", animal: LD, manage: "Symptomatic [EU-SmPC]." },
  contra: ["Hypersensitivity to fenticonazole or excipients [EU-SmPC]."],
  ae: { common: ["Mild transient burning after insertion [EU-SmPC]."], serious: ["Local sensitisation or allergy (parabens) — stop treatment [EU-SmPC]"] },
  monitor: ["See a doctor if not better in one week, > 2 infections in 6 months, STI risk, age > 60, abnormal bleeding, ulcers, abdominal pain or dysuria [EU-SmPC]."],
  local: notBT("Clotrimazole pessaries are the usual alternative [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [EU("Gynoxin 200 mg Vaginal Capsules (PA0812/004/001, Ireland) — SmPC", "https://assets.hpra.ie/products/Human/21552/Licence_PA0812-004-001_23092020150729.pdf", "23 Sep 2020 (Health Products Regulatory Authority)"), NEML_SRC],
  dose: { tagline: "Imidazole vaginal capsule for thrush — 600 mg once, or 200 mg nightly for 3 nights.",
    cautionTitle: "Condoms and spermicides",
    caution: "Fat excipients and oils contained in the vaginal capsules could damage contraceptives made of latex. Patients should be advised to use alternative contraceptive methods/precautions while using this product [EU-SmPC].",
    adult: [{ ind: "Vaginal candidiasis", text: "600 mg PV once at bedtime, or 200 mg PV nightly × 3." }],
    child: [{ ind: "< 16 years", text: "Not established." }] }
});

FDB_M("calcium-dobesilate", {
  inn: "Calcium dobesilate", atc: "C05BX01", cls: "Vasoprotective / capillary stabiliser",
  linked: ["tranexamic-acid", "etamsylate"],
  forms: ["Capsules 500 mg (Doxium 500) [EU-SmPC].", "250 mg capsules in some markets [UNVERIFIED-KNOWLEDGE]."],
  moa: "Lowers raised capillary permeability and raises capillary resistance; increases red-cell flexibility, inhibits platelet hyperaggregation and lowers blood hyperviscosity in diabetic retinopathy [EU-SmPC].",
  pk: ["Peak ~8 µg/mL ~6 h after 500 mg; 20–25% protein bound [EU-SmPC].", "Excreted mostly unchanged (~50% urine, ~50% faeces in 24 h); half-life ~5 h [EU-SmPC]."],
  ind: { adult: ["Microangiopathies, especially diabetic retinopathy [EU-SmPC].", "Chronic venous insufficiency of the legs; adjunct in superficial thrombophlebitis; haemorrhoidal syndrome [EU-SmPC]."], paed: ["Not addressed in the source [NEP]."] },
  adult: [["Usual", "500–1000 mg a day (one capsule once or twice daily) with main meals, for weeks to months depending on the disease [EU-SmPC]."]],
  paed: { tiers: ["Not addressed [NEP]."], transition: "—", calcNote: "Fixed-dose calculator (adult)." },
  adj: { renal: "Reduce dose in severe renal failure needing dialysis [EU-SmPC].", preg: "Category C — only if benefit justifies risk. Enters breast milk in very small amounts — stop treatment or breast-feeding [EU-SmPC].", other: "May give falsely low creatinine results [EU-SmPC]." },
  tox: { human: "Not described [NEP].", animal: "Acute and chronic toxicity studies showed no toxic effect [EU-SmPC].", manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to calcium dobesilate [EU-SmPC]."],
  ae: { common: ["Rare nausea, diarrhoea, vomiting, rash, fever, arthralgia; uncommon tachycardia [EU-SmPC]."], serious: ["Agranulocytosis (very rare, ~0.32 per million) — probably hypersensitivity [EU-SmPC]"] },
  monitor: ["Fever, sore throat or mouth infection → urgent blood count and stop the drug [EU-SmPC]."],
  local: notBT("Widely prescribed in India for haemorrhoids and venous disease [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "calcium-dobesilate", indication_id: "usual", label: "Venous insufficiency / retinopathy — 500 mg once or twice daily (adult)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 500, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 500, max_daily: 1000, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "capsule", strength: 500, unit: "mg" }], rounding: "Whole capsules", renal_note: "Reduce in severe renal failure on dialysis", flags: ["With main meals", "Stop and check FBC if fever or sore throat"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("DOXIUM 500 capsules (OM Pharma, Switzerland) — manufacturer SmPC, copy via e-lactancia", "https://www.e-lactancia.org/media/papers/Dobesilate-DS-OMPharma2018.pdf", "2018"), NEML_SRC],
  dose: { tagline: "Capillary-protecting capsule for venous insufficiency, haemorrhoids and diabetic retinopathy — 500 mg once or twice daily.",
    cautionTitle: "Agranulocytosis",
    caution: "In very rare cases (0.32/million patients) ... the intake of calcium dobesilate may induce agranulocytosis, probably linked to a hypersensitivity reaction. This condition may be expressed by symptoms such as high fever, oral cavity infections (tonsillitis), sore throat, anogenital inflammation ... In that case, it is essential to control without delay the blood formula and leucogram and to discontinue the treatment [EU-SmPC].",
    adult: [{ ind: "Venous / microvascular", text: "500 mg once or twice daily with meals.", calc: ["usual"] }],
    child: [{ ind: "—", text: "Not addressed." }] }
});

FDB_M("dimetindene", {
  inn: "Dimetindene maleate (dimethindene)", atc: "D04AA13 R06AB03", cls: "First-generation H1 antihistamine (alkylamine)",
  linked: ["chlorphenamine", "promethazine", "cetirizine"],
  forms: ["Oral drops 1 mg/mL (Fenistil) [MFR-PIL].", "Gel 1 mg/g for skin itch [EU-SmPC]."],
  moa: "H1-receptor antagonist relieving itch, swelling and allergic rhinitis symptoms [MFR-PIL].",
  pk: ["Onset 20–60 min, lasting several hours [UNVERIFIED-KNOWLEDGE].", "Very low systemic absorption from the gel [EU-SmPC]."],
  ind: { adult: ["Oral: allergic skin rash and itch (eczema, dermatitis, insect bites, chickenpox, urticaria), allergic rhinitis, drug and food allergy; prevention of reactions during desensitisation [MFR-PIL].", "Gel: itch of dermatoses, urticaria, insect bites, sunburn, superficial burns [EU-SmPC]."], paed: ["Oral drops from 1 month (under 1 year only on medical advice) [MFR-PIL]."] },
  adult: [["Oral (adults and ≥ 12 y)", "20–40 drops three times a day [MFR-PIL]."], ["Gel", "Apply 2–4 times a day; add oral treatment for severe or widespread itch [EU-SmPC]."]],
  paed: { tiers: ["1 month–12 years: 2 drops/kg/day divided into three doses (e.g. 12 kg → 8 drops three times daily); under 1 year only on medical advice [MFR-PIL].", "Under 1 month (especially premature): contraindicated [MFR-PIL]."], transition: "Adult dose from 12 years.", calcNote: "Dosed in drops — no calculator; label drop count is given in the text." },
  adj: { preg: "Do not use in pregnancy unless prescribed [MFR-PIL].", other: "Caution with glaucoma, prostatic enlargement, epilepsy; additive sedation with alcohol, sedatives, opioids, anticonvulsants, other antihistamines [MFR-PIL]. Avoid sun on heavily treated skin and large areas in infants (gel) [EU-SmPC]." },
  tox: { human: "Not detailed in the source [NEP].", animal: LD, manage: "Seek medical advice; supportive [MFR-PIL]." },
  contra: ["Hypersensitivity to dimetindene or excipients; infants under 1 month, especially premature [MFR-PIL]."],
  ae: { common: ["Tiredness (very common), somnolence, nervousness [MFR-PIL]."], serious: ["Very rare allergic reactions — breathing difficulty, facial swelling [MFR-PIL]"] },
  monitor: ["Sedation — driving and machines [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Chlorphenamine and cetirizine are the Bhutan alternatives [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [["MFR-PIL", "Fenistil 1 mg/mL oral drops — Novartis Consumer Health core patient leaflet, 28 Mar 2014", "https://www.fenistil.de/content/dam/cf-consumer-healthcare/fenistil-new/de_DE/core-pil-dim-oraldrops-28mar2014-clean.pdf"], EU("Fenistil gel 1 mg/g (Romania, MA 5979/2013) — SmPC, translated from Romanian", "https://www.anm.ro/_/_RCP/RCP_5979_22.11.13.pdf", "2013"), NEML_SRC],
  dose: { tagline: "Sedating antihistamine drops and gel for itch and allergy — 20–40 drops three times daily in adults.",
    cautionTitle: "Infants",
    caution: "Do not use in infants less than one month of age, in particular premature infants. Do not administer Fenistil Oral drops, solution to a baby aged 1 month to 1 year unless prescribed by a doctor. Do not exceed the prescribed dose [MFR-PIL].",
    adult: [{ ind: "Allergy / itch", text: "20–40 drops TDS; gel 2–4 times daily." }],
    child: [{ ind: "1 month–12 years", text: "2 drops/kg/day in 3 doses (< 1 y on medical advice)." }, { ind: "< 1 month", text: "Contraindicated." }] }
});

FDB_M("antazoline", {
  inn: "Antazoline sulfate (with xylometazoline eye drops)", atc: "R01AC04 R06AX05", cls: "H1 antihistamine — ophthalmic (combined with a vasoconstrictor)",
  linked: ["xylometazoline", "naphazoline", "olopatadine", "ketotifen"],
  forms: ["Eye drops antazoline 0.5% + xylometazoline 0.05% (Otrivine-Antistin); benzalkonium and boric acid [UK-SmPC]."],
  moa: "Antazoline: H1 antagonist with antihistaminic, anticholinergic and local anaesthetic properties; xylometazoline: alpha-agonist vasoconstrictor reducing redness [UK-SmPC].",
  pk: ["No formal studies; may be absorbed systemically [UK-SmPC]."],
  ind: { adult: ["Temporary relief of red, itchy eyes from seasonal or perennial allergy (hay fever, house dust) [UK-SmPC]."], paed: ["12 years and over; not recommended under 12 [UK-SmPC]."] },
  adult: [["Adults", "1–2 drops 2–3 times a day; no more than 7 consecutive days [UK-SmPC]."], ["Elderly and 12 y+", "1 drop 2–3 times a day [UK-SmPC]."]],
  paed: { tiers: ["12 years and over: 1 drop 2–3 times a day [UK-SmPC].", "Under 12: not recommended (systemic effects) [UK-SmPC]."], transition: "Adult dose from 18.", calcNote: "Eye drops — no calculator." },
  adj: { preg: "Not recommended unless essential; do not breast-feed, or interrupt for 48 h after use [UK-SmPC].", other: "Caution in hypertension, heart disease, long QT, hyperthyroidism, diabetes, phaeochromocytoma, urinary retention [UK-SmPC]." },
  tox: { human: "Excess or prolonged use, especially in children, can cause systemic effects; excessive doses in children may cause profound CNS depression [UK-SmPC].", animal: LD, manage: "Supportive; intensive care may be needed in children [UK-SmPC]." },
  contra: ["Hypersensitivity; narrow-angle glaucoma; contact lenses; MAOI now or within 14 days [UK-SmPC]."],
  ae: { common: ["Stinging, blurred vision, eye irritation, headache, drowsiness [UK-SmPC]."], serious: ["Systemic sympathomimetic effects: hypertension, tachycardia (especially small children), arrhythmia [UK-SmPC]", "Rebound redness after prolonged use [UK-SmPC]"] },
  monitor: ["See a doctor if no better after 2 days (exclude infection) [UK-SmPC]."],
  local: notBT(),
  calc: [],
  sources: [UK("Otrivine-Antistin Eye Drops (xylometazoline 0.05%, antazoline 0.5%)", 6294, "2 Apr 2025"), NEML_SRC],
  dose: { tagline: "Antihistamine–decongestant eye drop for allergic red, itchy eyes — 1–2 drops 2–3 times a day, max 7 days.",
    cautionTitle: "Systemic effects",
    caution: "Like other topically applied ophthalmic drugs, Otrivine-Antistin may be absorbed systemically and occasionally cause systemic sympathomimetic effects such as hypertension, nervousness, nausea, dizziness, headache, insomnia, palpitations, tachycardia, and arrhythmia [UK-SmPC].",
    adult: [{ ind: "Allergic conjunctivitis", text: "1–2 drops 2–3 times daily, ≤ 7 days." }],
    child: [{ ind: "≥ 12 years", text: "1 drop 2–3 times daily." }, { ind: "< 12 years", text: "Not recommended." }] }
});

})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-11 — not yet checked for this batch; left empty */
(function(){ const B = {};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
