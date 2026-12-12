/* Clinical Disease Guide — Drug monograph database, batch FX-69 (11 Dec 2026): ambroxol, bromhexine, drotaverine, ebastine, etamsylate.
   No US labels exist for these. Sources: national EU SmPCs (English where available; Slovenian, Dutch and Romanian SmPCs translated faithfully — tag EU-SmPC).
   Research copies in _work/research/intl2/. Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-69 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const ADULT = pop(216, null, null, null);
const EU = (t, url, rev) => ["EU-SmPC", t + " — " + rev, url];

FDB_M("ambroxol", {
  inn: "Ambroxol hydrochloride", atc: "R02AD05 R05CB06", cls: "Mucolytic (secretolytic) — metabolite of bromhexine",
  linked: ["bromhexine", "acetylcysteine", "carbocisteine", "guaifenesin", "dextromethorphan"],
  forms: ["Tablets 30 mg; syrup 3 mg/mL (15 mg/5 mL) [EU-SmPC].", "Also lozenges, sprays, sustained-release capsules and injection in some countries [UNVERIFIED-KNOWLEDGE]."],
  moa: "Stimulates serous bronchial glands, Clara cells and type II pneumocytes; increases surfactant and ciliary activity, lowering mucus stickiness and easing expectoration. Onset ~30 min, lasts 6–12 h [EU-SmPC].",
  pk: ["Rapid, near-complete oral absorption; bioavailability 70–80%; Cmax ~2 h after 30 mg [EU-SmPC].", "~90% protein bound; ~30% first-pass hepatic metabolism, then glucuronidation; inactive metabolites [EU-SmPC].", "Renal excretion, 5–6% unchanged; half-lives 1.3 h (α) and 8.8 h (β) [EU-SmPC]."],
  ind: { adult: ["Acute and chronic respiratory disease with cough and difficult expectoration of viscous mucus [EU-SmPC]."], paed: ["Children 2 years and over (syrup); ages 2–5 only after medical advice [EU-SmPC]."] },
  adult: [["Adults and adolescents over 14 years", "Tablets: 30 mg three times daily; for treatment longer than 10 days, 30 mg twice daily. Syrup: 30 mg (2 spoons) three times daily; longer than 10 days, 15 mg three times daily [EU-SmPC]."], ["Administration", "After meals with fluid; drink more fluid than usual [EU-SmPC]."], ["Self-treatment", "No more than 4–5 days without a doctor [EU-SmPC]."]],
  paed: { tiers: ["5–14 years: syrup 15 mg two to three times daily [EU-SmPC].", "2–5 years: syrup 7.5 mg three times daily, only after medical advice [EU-SmPC].", "Under 2 years: not recommended [UNVERIFIED-KNOWLEDGE]."], transition: "Adult dose from 14 years.", calcNote: "Fixed-dose calculators (adult tablet; child syrup by age)." },
  adj: { renal: "Only after medical advice; metabolites may accumulate in severe renal failure [EU-SmPC].", hepatic: "Severe hepatic impairment: only after medical advice [EU-SmPC].", preg: "Crosses the placenta. Not recommended in the first trimester. Enters breast milk — not recommended while breast-feeding [EU-SmPC].", other: "With cough suppressants, secretions may pool — check the indication carefully [EU-SmPC]." },
  tox: { human: "No specific overdose symptoms; reports match known side effects [EU-SmPC].", animal: "Oral LD50 above 2 g/kg in laboratory animals [EU-SmPC].", manage: "Symptomatic [EU-SmPC]." },
  contra: ["Hypersensitivity to ambroxol or excipients [EU-SmPC]."],
  ae: { common: ["Dysgeusia, nausea, oral and pharyngeal hypoaesthesia [EU-SmPC]."], serious: ["Severe skin reactions — erythema multiforme, SJS/TEN, AGEP [EU-SmPC]", "Anaphylaxis, angioedema [EU-SmPC]"] },
  monitor: ["Stop at once if a progressive rash appears [EU-SmPC].", "Caution in histamine intolerance, peptic ulcer, impaired bronchial clearance; in asthma it may first worsen cough — avoid just before bed [EU-SmPC]."],
  local: notBT("Widely sold over the counter in India and South Asia [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "ambroxol", indication_id: "adult", label: "Productive cough — 30 mg three times daily (adult, > 14 y)", route: "PO", population: pop(168, null, null, null),
      basis: "fixed", dose: { value: 30, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 30, max_daily: 90, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 30, unit: "mg" }, { form: "syrup", strength: 3, unit: "mg/mL" }], rounding: "Whole tablets or 5 mL spoons", flags: ["After 10 days: 30 mg twice daily", "Stop if a spreading rash appears"], sources: ["EU-SmPC"] },
    { drug: "ambroxol", indication_id: "child5", label: "Child 5–14 y — syrup 15 mg two to three times daily", route: "PO", population: pop(60, 168, null, null),
      basis: "fixed", dose: { value: 15, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 15, max_daily: 45, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "syrup", strength: 3, unit: "mg/mL" }], rounding: "5 mL spoon", flags: ["15 mg = 5 mL of 3 mg/mL syrup"], sources: ["EU-SmPC"] },
    { drug: "ambroxol", indication_id: "child2", label: "Child 2–5 y — syrup 7.5 mg three times daily (after medical advice)", route: "PO", population: pop(24, 60, null, null),
      basis: "fixed", dose: { value: 7.5, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 7.5, max_daily: 22.5, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "syrup", strength: 3, unit: "mg/mL" }], rounding: "2.5 mL", flags: ["7.5 mg = 2.5 mL of 3 mg/mL syrup"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Solvolan 30 mg tablets / 3 mg/mL syrup (Krka, Slovenia) — SmPC, translated from Slovenian", "https://krka.si/_assets/Solvolan-tablets-syrup-SmPC-SmPCPIL152227_9.pdf", "updated 31 May 2023"), NEML_SRC],
  dose: { tagline: "Over-the-counter mucolytic for sticky sputum — 30 mg three times daily; watch for severe skin reactions.",
    cautionTitle: "Severe skin reactions",
    caution: "Severe skin reactions such as erythema multiforme, Stevens-Johnson syndrome/toxic epidermal necrolysis and acute generalised exanthematous pustulosis have been reported with ambroxol. If symptoms or signs of a progressive skin rash (sometimes with blisters or mucosal lesions) appear, ambroxol must be stopped immediately and a doctor consulted [EU-SmPC, translated].",
    adult: [{ ind: "Productive cough", text: "30 mg TDS after meals; BD after 10 days.", calc: ["adult"] }],
    child: [{ ind: "5–14 years", text: "Syrup 15 mg two to three times daily.", calc: ["child5"] }, { ind: "2–5 years", text: "Syrup 7.5 mg TDS after medical advice.", calc: ["child2"] }] }
});

FDB_M("bromhexine", {
  inn: "Bromhexine hydrochloride", atc: "R05CB02", cls: "Mucolytic (vasicine derivative; pro-drug of ambroxol)",
  linked: ["ambroxol", "acetylcysteine", "carbocisteine", "guaifenesin"],
  forms: ["Tablets 8 mg (Bisolvon) [EU-SmPC].", "Also oral solution/elixir and injection in some countries [UNVERIFIED-KNOWLEDGE]."],
  moa: "Increases the fluid part of bronchial secretions, lowers viscosity and activates ciliary clearance [EU-SmPC].",
  pk: ["Rapid complete absorption but ~75–80% first-pass; absolute bioavailability ~22% (tablets); food raises levels; dose-linear 8–32 mg [EU-SmPC].", "95% protein bound; Vd ~1200 L; lung tissue levels 1.5–6× plasma [EU-SmPC].", "Hepatic metabolism (incl. active ambroxol); 97% of dose in urine, < 1% unchanged; half-life 7–31 h [EU-SmPC]."],
  ind: { adult: ["Productive cough where expectoration is hindered by tenacious mucus [EU-SmPC]."], paed: ["Children 5 years and over (tablets); contraindicated under 2 years [EU-SmPC]."] },
  adult: [["Adults and children over 10 years", "4–16 mg three times daily [EU-SmPC]."]],
  paed: { tiers: ["5–10 years: 4–8 mg three times daily [EU-SmPC].", "Under 5 years: tablets not suitable; under 2 years contraindicated [EU-SmPC]."], transition: "Adult dose from 10 years.", calcNote: "Fixed-dose calculators." },
  adj: { renal: "No PK data; accumulation of metabolites in severe renal failure cannot be excluded [EU-SmPC].", hepatic: "Clearance may fall in severe hepatic impairment [EU-SmPC].", preg: "Crosses the placenta; avoid in pregnancy unless clearly needed. Do not use while breast-feeding [EU-SmPC].", other: "Raises lung-tissue levels of amoxicillin, erythromycin, doxycycline and cefuroxime [EU-SmPC]." },
  tox: { human: "No specific overdose symptoms; reports resemble known side effects [EU-SmPC].", animal: LD, manage: "Symptomatic [EU-SmPC]." },
  contra: ["Hypersensitivity to bromhexine or excipients; children under 2 years [EU-SmPC]."],
  ae: { common: ["Nausea, upper abdominal pain, dizziness (uncommon) [EU-SmPC]."], serious: ["Severe skin reactions — erythema multiforme, SJS/TEN, AGEP [EU-SmPC]", "Anaphylaxis, bronchospasm [EU-SmPC]"] },
  monitor: ["Seek advice if respiratory symptoms do not improve quickly or worsen [EU-SmPC].", "Caution with active or past peptic ulcer [EU-SmPC]."],
  local: notBT(),
  calc: [
    { drug: "bromhexine", indication_id: "adult", label: "Productive cough — 8 mg three times daily (adult / > 10 y)", route: "PO", population: pop(120, null, null, null),
      basis: "fixed", dose: { value: 8, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 16, max_daily: 48, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 8, unit: "mg" }], rounding: "Half or whole 8 mg tablet", flags: ["Label range 4–16 mg TDS", "Stop if a spreading rash appears"], sources: ["EU-SmPC"] },
    { drug: "bromhexine", indication_id: "child", label: "Child 5–10 y — 4 mg three times daily", route: "PO", population: pop(60, 120, null, null),
      basis: "fixed", dose: { value: 4, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 8, max_daily: 24, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 8, unit: "mg" }], rounding: "Half tablet", flags: ["Label range 4–8 mg TDS"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Bisolvon tabletten 8 mg (RVG 09246, Netherlands) — SmPC, translated from Dutch", "https://www.geneesmiddeleninformatiebank.nl/smpc/h09246_smpc.pdf", "Medicines Evaluation Board register"), NEML_SRC],
  dose: { tagline: "Older mucolytic (turns into ambroxol in the body) — 8 mg three times daily.",
    cautionTitle: "Severe skin reactions",
    caution: "Severe skin reactions such as erythema multiforme, Stevens-Johnson syndrome (SJS)/toxic epidermal necrolysis (TEN) and acute generalised exanthematous pustulosis (AGEP) have been reported with bromhexine hydrochloride. If signs or symptoms of a progressive rash (sometimes with blisters or mucosal lesions) appear, bromhexine must be stopped immediately and medical advice sought [EU-SmPC, translated].",
    adult: [{ ind: "Productive cough", text: "4–16 mg TDS (usually 8 mg).", calc: ["adult"] }],
    child: [{ ind: "5–10 years", text: "4–8 mg TDS.", calc: ["child"] }, { ind: "< 2 years", text: "Contraindicated." }] }
});

FDB_M("drotaverine", {
  inn: "Drotaverine hydrochloride", atc: "A03AD02", cls: "Antispasmodic — papaverine derivative (PDE-4 inhibitor)",
  linked: ["papaverine", "mebeverine", "dicycloverine", "levodopa"],
  forms: ["Tablets 40 mg (No-Spa) and 80 mg (No-Spa forte) [EU-SmPC].", "Injection 40 mg/2 mL (contains sodium metabisulfite and ethanol) [EU-SmPC]."],
  moa: "Inhibits phosphodiesterase IV → raised cAMP → smooth-muscle relaxation in gut, biliary, urinary and vascular muscle; spares PDE III so few cardiac effects [EU-SmPC].",
  pk: ["Rapid complete absorption orally and parenterally; oral Cmax 45–60 min [EU-SmPC].", "95–98% protein bound [EU-SmPC]."],
  ind: { adult: ["Smooth-muscle spasm in biliary disease (gallstones, cholecystitis, cholangitis) and urinary tract disease (renal/ureteric stones, pyelitis, cystitis, bladder spasm) [EU-SmPC].", "Adjunct: GI spasm (peptic ulcer, gastritis, enteritis, colitis) and dysmenorrhoea [EU-SmPC]."], paed: ["Not studied in children; injection contraindicated in children and adolescents [EU-SmPC]."] },
  adult: [["Oral", "120–240 mg a day in 2–3 divided doses [EU-SmPC]."], ["IM", "40–240 mg a day in 1–3 doses [EU-SmPC]."], ["Biliary or renal stone colic", "40–80 mg IV — give lying down (risk of collapse) [EU-SmPC]."]],
  paed: { tiers: ["Not evaluated in children; injection contraindicated [EU-SmPC]."], transition: "Adults.", calcNote: "Fixed-dose calculator (adult oral)." },
  adj: { renal: "Severe renal failure: contraindicated [EU-SmPC].", hepatic: "Severe hepatic failure: contraindicated [EU-SmPC].", preg: "Limited data; caution. Injection not to be used during labour. Not recommended while breast-feeding [EU-SmPC].", other: "Severe heart failure (low-output) contraindicated. Reduces the effect of levodopa — rigidity and tremor may worsen [EU-SmPC]." },
  tox: { human: "Overdose has caused cardiac rhythm and conduction disturbances, including complete bundle-branch block and cardiac arrest, which can be fatal [EU-SmPC].", animal: LD, manage: "Close monitoring; symptomatic and supportive care [EU-SmPC]." },
  contra: ["Hypersensitivity to drotaverine or excipients; (injection) sodium bisulfite hypersensitivity [EU-SmPC].", "Severe hepatic, renal or cardiac failure (low-output syndrome) [EU-SmPC].", "Injection: children and adolescents [EU-SmPC]."],
  ae: { common: ["Rare: nausea, constipation, headache, vertigo, insomnia, palpitations, hypotension [EU-SmPC]."], serious: ["Anaphylactic shock (sometimes fatal) with the injection [EU-SmPC]", "Collapse with IV use [EU-SmPC]"] },
  monitor: ["Blood pressure, especially with IV use or pre-existing hypotension [EU-SmPC]."],
  local: notBT("Commonly used in India for colic and dysmenorrhoea [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "drotaverine", indication_id: "oral", label: "Smooth-muscle spasm — 80 mg two to three times daily (adult)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 80, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 80, max_daily: 240, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 40, unit: "mg" }, { form: "tablet", strength: 80, unit: "mg" }], rounding: "Whole tablets", flags: ["Daily range 120–240 mg in 2–3 doses", "Not in severe liver, kidney or heart failure"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("No-Spa 40 mg / No-Spa forte 80 mg tablets (Romania, MA 5578/2013) — SmPC, translated from Romanian", "https://anm.ro/_/_RCP/RCP_5578_30.04.13.pdf", "2013"), EU("No-Spa 40 mg/2 mL solution for injection (Romania, MA 6973/2014) — SmPC, translated from Romanian", "https://anm.ro/_/_RCP/RCP_6973_10.10.14.pdf", "2014"), NEML_SRC],
  dose: { tagline: "Antispasmodic for biliary, renal and gut colic — 40–80 mg orally up to three times daily.",
    cautionTitle: "IV collapse and overdose",
    caution: "Because of the risk of collapse, intravenous administration should be given only with the patient lying down. Overdose of drotaverine has been associated with cardiac rhythm and conduction disorders, including complete bundle-branch block and cardiac arrest, which may be fatal [EU-SmPC, translated].",
    adult: [{ ind: "Spasm (oral)", text: "120–240 mg/day in 2–3 doses.", calc: ["oral"] }, { ind: "Stone colic", text: "40–80 mg IV, lying down." }],
    child: [{ ind: "—", text: "Not evaluated; injection contraindicated." }] }
});

FDB_M("ebastine", {
  inn: "Ebastine", atc: "R06AX22", cls: "Second-generation H1 antihistamine (pro-drug of carebastine)",
  linked: ["loratadine", "cetirizine", "fexofenadine", "levocetirizine"],
  forms: ["Tablets and orodispersible tablets 10 mg and 20 mg [EU-SmPC]."],
  moa: "Potent, highly selective H1 antagonist with prolonged effect and no anticholinergic action; effect from 1 h, lasting over 24 h [EU-SmPC].",
  pk: ["Extensive first-pass to active carebastine (CYP2J2, 4F12, 3A4); peak 2.6–4 h after 10 mg [EU-SmPC].", "Carebastine half-life 15–19 h (23–26 h renal, 27 h hepatic impairment); > 95% protein bound; steady state in 3–5 days [EU-SmPC]."],
  ind: { adult: ["Seasonal and perennial allergic rhinitis or rhinoconjunctivitis [EU-SmPC].", "Urticaria (10 mg strength) [EU-SmPC]."], paed: ["Rhinitis from 12 years; not established under 12 [EU-SmPC]."] },
  adult: [["Allergic rhinitis (adults and children ≥ 12 y)", "10 mg once daily; 20 mg once daily for severe symptoms [EU-SmPC]."], ["Urticaria (adults > 18 y)", "10 mg once daily [EU-SmPC]."], ["Administration", "With or without food; orodispersible tablet on the tongue, no water needed [EU-SmPC]."]],
  paed: { tiers: ["12 years and over: as adults (rhinitis) [EU-SmPC].", "Under 12 years: not established [EU-SmPC]."], transition: "Adult dosing from 12 years.", calcNote: "Fixed-dose calculator." },
  adj: { renal: "No adjustment in mild, moderate or severe renal impairment [EU-SmPC].", hepatic: "No adjustment in mild–moderate; severe hepatic impairment — do not exceed 10 mg [EU-SmPC].", preg: "Limited data; preferably avoid in pregnancy and breast-feeding [EU-SmPC].", other: "Ketoconazole, itraconazole, erythromycin raise levels; rifampicin lowers them; clarithromycin and josamycin not recommended [EU-SmPC]." },
  tox: { human: "No significant signs up to 100 mg daily; 300–500 mg caused fatigue, dry mouth and accommodation problems; possible cardiovascular effects at high doses; 100 mg/day raised QTc by 10 ms [EU-SmPC].", animal: LD, manage: "No antidote; gastric lavage, ECG and vital-sign monitoring and symptomatic care for at least 48 h [EU-SmPC]." },
  contra: ["Hypersensitivity to ebastine or excipients [EU-SmPC]."],
  ae: { common: ["Headache (very common), somnolence, dry mouth [EU-SmPC]."], serious: ["Rare anaphylaxis, angioedema, hepatitis, cholestasis, tachycardia [EU-SmPC]"] },
  monitor: ["Oral hygiene in long-term use (dry mouth → caries) [EU-SmPC]."],
  local: notBT("Cetirizine and loratadine are the usual alternatives [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "ebastine", indication_id: "rhinitis", label: "Allergic rhinitis — 10 mg once daily (≥ 12 y)", route: "PO", population: pop(144, null, null, null),
      basis: "fixed", dose: { value: 10, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 20, max_daily: 20, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 10, unit: "mg" }, { form: "tablet", strength: 20, unit: "mg" }], rounding: "Whole tablets", flags: ["Severe symptoms: 20 mg once daily", "Severe hepatic impairment: max 10 mg"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Ebateva 10 mg and 20 mg orodispersible tablets (Teva, Sweden) — English SmPC", "https://docetp.mpa.se/LMF/Ebateva%20orodipersible%20tablet%20ENG%20SmPC_09001bee807a0613.pdf", "Swedish Medical Products Agency"), NEML_SRC],
  dose: { tagline: "Once-daily non-sedating antihistamine — 10 mg (20 mg if severe) for hay fever; 10 mg for urticaria.",
    cautionTitle: "Interactions",
    caution: "Since there is a pharmacokinetic interaction with antimycotics of the imidazol type, like ketoconazole and itraconazole, or macrolid antibiotics, like erythromycin, and antituberculosis agents, like rifampicin, care should be taken when prescribing ebastine with drugs belonging to such groups [EU-SmPC].",
    adult: [{ ind: "Allergic rhinitis", text: "10 mg once daily; 20 mg if severe.", calc: ["rhinitis"] }, { ind: "Urticaria", text: "10 mg once daily (adults)." }],
    child: [{ ind: "≥ 12 years", text: "As adults (rhinitis).", calc: ["rhinitis"] }, { ind: "< 12 years", text: "Not established." }] }
});

FDB_M("etamsylate", {
  inn: "Etamsylate (ethamsylate)", atc: "B02BX01", cls: "Systemic haemostatic (capillary stabiliser)",
  linked: ["tranexamic-acid", "phytomenadione", "indometacin", "ibuprofen"],
  forms: ["Injection 250 mg/2 mL (125 mg/mL) with sodium metabisulfite (Dicynene) [EU-SmPC].", "500 mg tablets are sold in some countries for heavy menstrual bleeding [UNVERIFIED-KNOWLEDGE]."],
  moa: "Reduces capillary exudation and blood loss, thought to raise capillary wall resistance and platelet adhesiveness; does not change PT, fibrinolysis or platelet count; no vasoconstriction [EU-SmPC].",
  pk: ["Peak 2–3 min after IV, ~1 h after IM; excreted unchanged, mostly in urine [EU-SmPC]."],
  ind: { adult: ["The Irish injection licence is for neonates only [EU-SmPC]."], paed: ["Prophylaxis and treatment of periventricular haemorrhage in low-birth-weight infants (< 1.5 kg) [EU-SmPC]."] },
  adult: [["Adults", "Injection licensed for neonatal use only in this source [EU-SmPC]."]],
  paed: { tiers: ["Neonates < 1.5 kg: 12.5 mg/kg IV or IM within 1 hour of birth, then every 6 hours for the first 4 days [EU-SmPC]."], transition: "—", calcNote: "Weight-based neonatal calculator." },
  adj: { renal: "Not studied — caution [EU-SmPC].", hepatic: "Not studied — caution [EU-SmPC].", preg: "No human data; caution. Breast-feeding inadvisable during treatment [EU-SmPC].", other: "Incompatible with sodium bicarbonate and compound sodium lactate; use at once if mixed with saline; inactivates thiamine; give before any dextran infusion [EU-SmPC]." },
  tox: { human: "No overdose experience [EU-SmPC].", animal: LD, manage: "Symptomatic [EU-SmPC]." },
  contra: ["Hypersensitivity to etamsylate or excipients; acute porphyria; bronchial asthma with confirmed sulphite hypersensitivity [EU-SmPC]."],
  ae: { common: ["In infants no major side effects reported [EU-SmPC].", "Adults: nausea, diarrhoea, abdominal discomfort, rash, headache, asthenia [EU-SmPC]."], serious: ["Very rare thromboembolism, hypotension, agranulocytosis, neutropenia, thrombocytopenia [EU-SmPC]", "Sulphite allergy up to anaphylactic shock [EU-SmPC]"] },
  monitor: ["Stop if fever develops [EU-SmPC].", "Blood pressure during parenteral use [EU-SmPC]."],
  local: notBT(),
  calc: [
    { drug: "etamsylate", indication_id: "ivh", label: "Neonate < 1.5 kg — 12.5 mg/kg IV/IM every 6 h for 4 days", route: "IV/IM", population: pop(0, 1, null, 1.5),
      basis: "mg_per_kg", dose: { value: 12.5, unit: "mg", per: "dose" }, interval_h: 6, caps: { max_single: 18.75, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "ampoule", strength: 125, unit: "mg/mL" }], rounding: "0.01 mL", flags: ["First dose within 1 hour of birth", "Stop if fever develops", "Contains sulphite; inactivates thiamine"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Dicynene 250 mg/2 mL solution for injection (PA1108/001/001, Ireland) — SmPC", "https://assets.hpra.ie/products/Human/24890/LicenseSPC_PA1108-001-001_17072014154114.pdf", "printed 17 Jul 2014 (Health Products Regulatory Authority)"), NEML_SRC],
  dose: { tagline: "Capillary haemostatic — licensed as an injection to prevent brain haemorrhage in very-low-birth-weight babies.",
    cautionTitle: "Sulphite allergy",
    caution: "Dicynene injection solution contains sodium metabisulphite as antioxidant, which may cause allergic reactions, nausea and diarrhoea in susceptible patients. The allergic reactions may go as far as anaphylactic shock and cause life threatening asthma attacks ... If a hypersensitivity reaction occurs, the administration of Dicynene injection solution must be stopped immediately [EU-SmPC].",
    adult: [{ ind: "—", text: "Injection licensed for neonates only." }],
    child: [{ ind: "Neonate < 1.5 kg", text: "12.5 mg/kg IV/IM within 1 h of birth, then 6-hourly for 4 days.", calc: ["ivh"] }] }
});

})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-11 — not yet checked for this batch; left empty */
(function(){ const B = {};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
