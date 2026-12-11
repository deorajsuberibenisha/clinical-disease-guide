/* Clinical Disease Guide — Drug monograph database, batch CU-63 (11 Dec 2026): diethylstilbestrol, …
   Sources: UK SmPC (electronic medicines compendium) and Health Canada product monographs — no current US labels for these products.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-63 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const UK = (t, id, rev) => ["UK-SmPC", t + " — SmPC, revised " + rev + " (electronic medicines compendium)", "https://www.medicines.org.uk/emc/product/" + id + "/smpc"];
const HC = (t, pdf, rev) => ["HC-PM", t + " — Product Monograph, " + rev + " (Health Canada Drug Product Database)", pdf];

FDB_M("diethylstilbestrol", {
  inn: "Diethylstilbestrol", atc: "G03CB02 G03CC05 L02AA01", cls: "Synthetic non-steroidal oestrogen (hormonal therapy of prostate cancer)", risk: "Standard",
  linked: ["bicalutamide", "abiraterone", "goserelin", "aspirin", "estradiol"],
  forms: ["Film-coated tablets 1 mg (contain lactose) [UK-SmPC]."],
  moa: "Oestrogen; suppresses pituitary LH and so testosterone in men with prostate cancer [UNVERIFIED-KNOWLEDGE].",
  pk: ["Oral [UK-SmPC]."],
  ind: { adult: ["Castration-resistant carcinoma of the prostate when alternative therapy is not suitable [UK-SmPC]."], paed: ["Must not be used in children (carcinogenic potential) [UK-SmPC]."] },
  adult: [["Prostate carcinoma", "1–3 mg daily [UK-SmPC]."], ["Elderly", "Adult dose [UK-SmPC]."], ["Thromboprophylaxis", "Thromboembolic complications are frequent — give aspirin 75 mg daily [UK-SmPC]."], ["Breast changes", "Consider breast-bud irradiation before treatment [UK-SmPC]."]],
  paed: { tiers: ["Contraindicated in children and young adults [UK-SmPC]."], transition: "Adult men only.", calcNote: "Fixed adult dose." },
  adj: { renal: "Use with care in renal impairment [UK-SmPC].", hepatic: "Contraindicated in severe or active liver disease; care with hepatic impairment or cholestatic jaundice history [UK-SmPC].", preg: "Strongly contraindicated in pregnancy; high doses in early pregnancy caused vaginal carcinoma in daughters 16–20 years later; not for premenopausal women [UK-SmPC].", other: "Stop if hypertension develops, before surgery, or with any sign of thrombosis [UK-SmPC]." },
  tox: { human: "Nausea and vomiting are the commonest overdose symptoms; no specific antidote [UK-SmPC].", animal: LD, manage: "Symptomatic care with attention to electrolytes [UK-SmPC]." },
  contra: ["Pregnancy; premenopausal women; children and young adults [UK-SmPC].", "Oestrogen-dependent neoplasms of the genital tract; premenopausal breast cancer; endometrial hyperplasia; fibroids [UK-SmPC].", "Undiagnosed vaginal bleeding; history of herpes gestationis; porphyria [UK-SmPC].", "Moderate to severe hypertension; severe or active liver disease; hyperlipoproteinaemia [UK-SmPC].", "Any cardiovascular or cerebrovascular disorder; history of thromboembolism or predisposing conditions (sickle cell anaemia, untreated polycythaemia, pulmonary hypertension) [UK-SmPC]."],
  ae: { common: ["Breast tenderness, enlargement and discharge; gynaecomastia; impotence; testicular atrophy [UK-SmPC].", "Nausea, vomiting; fluid and sodium retention; weight gain [UK-SmPC]."], serious: ["Thrombosis and embolism (cerebral, coronary, venous) [UK-SmPC]", "Hypertension [UK-SmPC]", "Cholestatic jaundice, cholelithiasis [UK-SmPC]"] },
  monitor: ["Blood pressure at regular intervals [UK-SmPC].", "Signs of thrombosis; glucose control in diabetes [UK-SmPC].", "Thyroid tests may be misleading (raised TBG) [UK-SmPC]."],
  local: notBT(),
  calc: [
    { drug: "diethylstilbestrol", indication_id: "adult", label: "Prostate carcinoma, men — 1–3 mg daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 1, value_max: 3, unit: "mg", per: "day" }, interval_h: 24, divided_doses: 1, caps: { max_single: 3, max_daily: 3, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 1, unit: "mg", whole: true }], rounding: "Whole 1 mg tablets",
      flags: ["Add aspirin 75 mg daily (thromboembolism)", "Men only — never in pregnancy or children"], sources: ["UK-SmPC"] }
  ],
  sources: [UK("Diethylstilbestrol 1 mg film-coated tablet", 13401, "31 Jan 2025"), NEML_SRC],
  dose: { tagline: "Oestrogen for castration-resistant prostate cancer — 1–3 mg daily with aspirin 75 mg; high thrombosis risk.",
    caution: "Thromboembolic complications are frequent and patients treated with diethylstilbestrol should be given prophylaxis with aspirin (75 mg daily). [UK-SmPC]",
    adult: [{ ind: "Prostate carcinoma", text: "1–3 mg once daily.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Contraindicated in children." }] }
});

FDB_M("anethole-trithione", {
  inn: "Anethole trithione (anetholtrithion)", atc: "A16AX02", cls: "Sialogogue (saliva stimulant) with choleretic action", risk: "Standard",
  linked: ["pilocarpine"],
  forms: ["Sugar-coated tablets 25 mg (orange-red; Sunset Yellow and Carmine dyes) [HC-PM]."],
  moa: "Choleretic; appears to act directly on salivary-gland secretory cells to reverse drug-induced dry mouth [HC-PM].",
  pk: ["About 30% of an oral dose is absorbed; 80% excreted in urine, the rest in bile [HC-PM].", "Metabolites colour the urine yellow [HC-PM]."],
  ind: { adult: ["Xerostomia: drug-induced hyposalivation (neuroleptics, tranquillisers, antidepressants, antiparkinsonian drugs) or after head-and-neck radiotherapy [HC-PM]."], paed: ["No paediatric dose in the monograph [HC-PM]."] },
  adult: [["Xerostomia", "25 mg three times a day before meals; continuous, or intermittent with 5 drug-free days a month while the causative drug continues; after radiotherapy may be continued indefinitely [HC-PM]."], ["Soft stools", "If persistent, reduce to 25 mg morning and evening [HC-PM]."], ["Onset", "Full effect builds over several days [HC-PM]."]],
  paed: { tiers: ["Not established — no paediatric dose in the monograph [HC-PM]."], transition: "Adults.", calcNote: "Fixed adult dose." },
  adj: { hepatic: "Contraindicated in jaundice and cirrhosis [HC-PM].", preg: "Safety not established; avoid in pregnancy and lactation unless essential [HC-PM]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Symptomatic: gastric lavage, induce diuresis [HC-PM]." },
  contra: ["Jaundice, cirrhosis [HC-PM].", "Biliary tract or common bile duct obstruction [HC-PM]."],
  ae: { common: ["Soft stools (rare) [HC-PM].", "Yellow urine (harmless metabolites) [HC-PM]."], serious: [] },
  monitor: ["Symptom response after several days [HC-PM]."],
  local: notBT("Pilocarpine is the usual alternative for radiotherapy-related dry mouth [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "anethole-trithione", indication_id: "adult", label: "Xerostomia, adults — 25 mg three times daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 25, unit: "mg", per: "dose" }, interval_h: 8, divided_doses: 3, caps: { max_single: 25, max_daily: 75, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 25, unit: "mg", whole: true }], rounding: "Whole tablets",
      flags: ["Before meals", "Soft stools: 25 mg twice daily"], sources: ["HC-PM"] }
  ],
  sources: [HC("SIALOR (anetholtrithion 25 mg tablets), Pharmascience", "https://pdf.hres.ca/dpd_pm/00036455.PDF", "prepared 31 Oct 2003"), NEML_SRC],
  dose: { tagline: "Saliva stimulant for drug- or radiotherapy-induced dry mouth — 25 mg three times daily before meals.",
    adult: [{ ind: "Xerostomia", text: "25 mg TDS before meals.", calc: ["adult"] }],
    child: [{ ind: "—", text: "No paediatric dose." }] }
});

FDB_M("clodronic-acid", {
  inn: "Clodronic acid (clodronate disodium)", atc: "M05BA02", cls: "Bisphosphonate (non-nitrogen) — bone resorption inhibitor", risk: "Standard",
  linked: ["zoledronic-acid", "pamidronic-acid", "ibandronic-acid", "alendronic-acid", "denosumab"],
  forms: ["Capsules 400 mg (clodronate disodium) [HC-PM]."],
  moa: "Binds bone hydroxyapatite and inhibits osteoclast-mediated bone resorption without inhibiting mineralisation [HC-PM].",
  pk: ["Oral bioavailability 1–3% [HC-PM].", "Not metabolised; cleared unchanged by the kidneys; plasma half-life ~5.6 h; ~20% of absorbed drug binds to bone [HC-PM]."],
  ind: { adult: ["Adjunct in osteolysis from bone metastases of malignant tumours [HC-PM].", "Hypercalcaemia of malignancy — after restoring fluid balance and urine output [HC-PM]."], paed: ["Safety and efficacy in children not established [HC-PM]."] },
  adult: [["Usual dose", "1,600 mg (4 capsules) to 2,400 mg (6 capsules) daily, as a single dose or 2 divided doses [HC-PM]."], ["Maximum", "3,200 mg (8 capsules) daily; retreatment after calcium rises again may use up to 3,200 mg/day [HC-PM]."], ["Duration", "Normally 6 months; may be extended or restarted depending on the disease [HC-PM]."], ["How to take", "Swallow whole with plenty of fluid (not milk); no food 1 h before or after; stay upright ≥ 30 min and until the first food of the day [HC-PM]."], ["Hypercalcaemia", "Hydrate first with 0.9% saline (generally ≥ 3 L/day initially) [HC-PM]."]],
  paed: { tiers: ["Not established [HC-PM]."], transition: "Adults.", calcNote: "Fixed adult dose." },
  adj: { renal: "Contraindicated if serum creatinine > 440 µmol/L (5.0 mg/dL); creatinine > 220 µmol/L (2.5 mg/dL) not studied — consider dose reduction or withhold; reduce dose in severe renal impairment [HC-PM].", preg: "Contraindicated in pregnancy and lactation [HC-PM].", other: "Do not combine with other bisphosphonates; avoid with mithramycin and thiazides [HC-PM]." },
  tox: { human: "Overdose may cause hypocalcaemia; one case of kidney failure, liver damage and unconsciousness after 20 g [HC-PM].", animal: LD, manage: "Monitor calcium for several days; oral or IV calcium as needed; gastric lavage for unabsorbed drug [HC-PM]." },
  contra: ["Serum creatinine > 440 µmol/L (5.0 mg/dL) [HC-PM].", "Hypersensitivity to clodronate or other bisphosphonates [HC-PM].", "Severe inflammation of the GI tract [HC-PM].", "Pregnancy and lactation [HC-PM]."],
  ae: { common: ["Nausea, anorexia, diarrhoea — reduce or pause the dose [HC-PM]."], serious: ["Oesophagitis, oesophageal ulcer or perforation [HC-PM]", "Hypocalcaemia [HC-PM]", "Renal impairment (especially with NSAIDs) [HC-PM]", "Osteonecrosis of the jaw; atypical femoral fracture [HC-PM]", "Bronchospasm in aspirin-sensitive asthma; uveitis [HC-PM]"] },
  monitor: ["Serum calcium throughout; phosphate periodically [HC-PM].", "Creatinine/BUN, liver tests and white cell count [HC-PM]."],
  local: notBT(),
  calc: [
    { drug: "clodronic-acid", indication_id: "adult", label: "Bone metastases / hypercalcaemia, adults — 1,600–2,400 mg/day", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 1600, value_max: 2400, unit: "mg", per: "day" }, interval_h: 24, divided_doses: 1, caps: { max_single: 3200, max_daily: 3200, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "capsule", strength: 400, unit: "mg", whole: true }], rounding: "Whole 400 mg capsules",
      renal_note: "Creatinine > 440 µmol/L: contraindicated; > 220 µmol/L: reduce or withhold [HC-PM].",
      flags: ["Once daily or 2 divided doses", "Max 3,200 mg/day", "Empty stomach, upright 30 min, not with milk"], sources: ["HC-PM"] }
  ],
  sources: [HC("CLASTEON (clodronate disodium capsules 400 mg), Knight Therapeutics", "https://pdf.hres.ca/dpd_pm/00082361.PDF", "7 Nov 2025"), NEML_SRC],
  dose: { tagline: "Oral bisphosphonate for bone metastases and hypercalcaemia of malignancy — 1.6–2.4 g/day (max 3.2 g); hydrate first.",
    adult: [{ ind: "Osteolytic metastases / hypercalcaemia of malignancy", text: "1,600–2,400 mg/day in 1–2 doses; max 3,200 mg/day.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not established in children." }] }
});

FDB_M("periciazine", {
  inn: "Periciazine (pericyazine)", atc: "N05AC01", cls: "Phenothiazine antipsychotic (piperidine group), sedating", risk: "Standard",
  linked: ["chlorpromazine", "levomepromazine", "haloperidol", "risperidone"],
  forms: ["Capsules 5 mg, 10 mg, 20 mg [HC-PM].", "Oral drops 10 mg/mL (contain alcohol and sucrose) [HC-PM]."],
  moa: "Phenothiazine neuroleptic [HC-PM].",
  pk: ["Oral [HC-PM]."],
  ind: { adult: ["Adjunctive medication in some psychotic patients [HC-PM].", "Control of residual prevailing hostility, impulsiveness and aggressiveness [HC-PM]."], paed: ["Authorised from 5 years; not recommended under 5 years [HC-PM]."] },
  adult: [["Adults", "5–20 mg in the morning and 10–40 mg in the evening; maintenance at the minimum effective dose (2.5–15 mg morning, 5–30 mg evening suggested) [HC-PM]."], ["Elderly", "Start about 5 mg/day total and increase gradually; > 30 mg/day rarely needed [HC-PM]."], ["Titration", "Do not exceed the lower doses initially; increase gradually; caution above these doses [HC-PM]."], ["Drowsiness", "Give twice daily with the larger part in the evening [HC-PM]."]],
  paed: { tiers: ["5 years and over: 2.5–10 mg in the morning and 5–30 mg in the evening — about 1–3 mg per year of age per day [HC-PM].", "Under 5 years: not recommended [HC-PM]."], transition: "Adult dosing in adults.", calcNote: "Unequal morning/evening doses and age-based child dosing — no calculator; use the text." },
  adj: { renal: "Contraindicated in renal insufficiency [HC-PM].", hepatic: "Contraindicated in liver insufficiency or history of liver disease [HC-PM].", preg: "Not established — avoid unless benefit justifies risk; third-trimester exposure risks neonatal extrapyramidal and withdrawal symptoms [HC-PM].", other: "Glycaemic monitoring in diabetes or diabetes risk [HC-PM]." },
  tox: { human: "Agitation, delirium, lethargy or coma, dystonia, convulsions, hypotension, cardiovascular collapse, arrhythmias, hypothermia [HC-PM].", animal: LD, manage: "Gastric lavage when indicated; supportive care; for a pressor use norepinephrine or phenylephrine [HC-PM]." },
  contra: ["Hypersensitivity to periciazine or other phenothiazines [HC-PM].", "Circulatory collapse; coma or depressed consciousness, especially from CNS depressants [HC-PM].", "With spinal or regional anaesthesia; children undergoing surgery [HC-PM].", "Blood dyscrasias or agranulocytosis history [HC-PM].", "Risk of angle-closure glaucoma or urinary retention [HC-PM].", "Severe depression; phaeochromocytoma; subcortical brain damage [HC-PM].", "Renal or liver insufficiency; history of liver disease [HC-PM]."],
  ae: { common: ["Drowsiness, impaired psychomotor activity [HC-PM].", "Hypotension; extrapyramidal symptoms [HC-PM]."], serious: ["QT prolongation, torsade de pointes [HC-PM]", "Agranulocytosis and other blood dyscrasias [HC-PM]", "Neuroleptic malignant syndrome [HC-PM]", "Tardive dyskinesia [HC-PM]"] },
  monitor: ["Blood counts; ECG where QT risk (bradycardia, low potassium) [HC-PM].", "Blood glucose in diabetes [HC-PM].", "Signs of tardive dyskinesia [HC-PM]."],
  local: notBT("Chlorpromazine and haloperidol are the NEML alternatives [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [HC("NEULEPTIL (periciazine capsules; oral drops), Searchlight Pharma", "https://pdf.hres.ca/dpd_pm/00081810.PDF", "authorised 19 Sep 2025"), NEML_SRC],
  dose: { tagline: "Sedating phenothiazine for residual hostility and aggression — adults 5–20 mg morning + 10–40 mg evening; elderly start 5 mg/day.",
    boxedTitle: "Increased mortality in elderly patients with dementia",
    boxed: "Studies with various medicines of the group to which NEULEPTIL belongs, when used in the elderly patients with dementia, have been associated with an increased rate of death. NEULEPTIL is not indicated in elderly patients with dementia. [HC-PM]",
    adult: [{ ind: "Adjunct in psychosis / hostility, aggression", text: "5–20 mg in the morning + 10–40 mg in the evening; lowest dose first." }, { ind: "Elderly", text: "About 5 mg/day total to start; > 30 mg/day rarely needed." }],
    child: [{ ind: "≥ 5 years", text: "2.5–10 mg morning + 5–30 mg evening (about 1–3 mg per year of age per day)." }] }
});

FDB_M("estrone", {
  inn: "Estrone", atc: "G03CA07 G03CC04", cls: "Natural oestrogen — vaginal cream", risk: "Standard",
  linked: ["estradiol", "estriol", "conjugated-estrogens", "medroxyprogesterone"],
  forms: ["Vaginal cream 0.1% w/w (1 mg/g) with calibrated applicator (0.5 g steps); contains mineral oil [HC-PM]."],
  moa: "Oestrogen replacement to the vaginal epithelium [UNVERIFIED-KNOWLEDGE].",
  pk: ["Intravaginal [HC-PM]."],
  ind: { adult: ["Symptoms of vulvovaginal atrophy due to oestrogen deficiency — short-term use [HC-PM]."], paed: ["Not indicated under 16 years [HC-PM]."] },
  adult: [["Vulvovaginal atrophy", "0.5–4 g cream per day intravaginally, adjusted to the lowest amount that controls symptoms; start at the lowest dose; give cyclically (e.g. 3 weeks on, 1 week off); short-term [HC-PM]."], ["Intact uterus", "Add an appropriate progestin to prevent endometrial hyperplasia/carcinoma [HC-PM]."], ["Missed dose", "Restart at the next scheduled dose; do not double [HC-PM]."]],
  paed: { tiers: ["Not indicated (< 16 years) [HC-PM]."], transition: "Adults.", calcNote: "Topical cream by applicator — no calculator." },
  adj: { hepatic: "Contraindicated while liver tests remain abnormal [HC-PM].", preg: "Contraindicated in known or suspected pregnancy and in breastfeeding [HC-PM].", other: "Mineral oil in the cream is not compatible with latex condoms [HC-PM]." },
  tox: { human: "Nausea, breast discomfort, fluid retention, bloating or vaginal bleeding; ingestion by children has not caused serious acute effects [HC-PM].", animal: LD, manage: "Symptomatic [HC-PM]." },
  contra: ["Liver dysfunction or disease until liver tests normalise [HC-PM].", "Oestrogen- or progestin-dependent cancer; endometrial hyperplasia; known, suspected or past breast cancer [HC-PM].", "Undiagnosed abnormal genital bleeding; known or suspected pregnancy; breastfeeding [HC-PM].", "Active or past arterial thromboembolic disease or venous thromboembolism; active thrombophlebitis [HC-PM].", "Visual loss from ophthalmic vascular disease; classical migraine [HC-PM]."],
  ae: { common: ["Breast discomfort, bloating, vaginal bleeding [HC-PM]."], serious: ["Endometrial hyperplasia/carcinoma without a progestin [HC-PM]", "Breast cancer, stroke, VTE (class risks from WHI) [HC-PM]"] },
  monitor: ["Review need regularly; lowest dose, shortest time [HC-PM].", "Investigate abnormal bleeding [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [HC("ESTRAGYN Vaginal Cream (estrone 0.1%), Searchlight Pharma", "https://pdf.hres.ca/dpd_pm/00036132.PDF", "revised 17 Aug 2016"), NEML_SRC],
  dose: { tagline: "Vaginal oestrogen cream for atrophic vaginitis — 0.5–4 g daily, cyclic, lowest dose, short term; add a progestin if the uterus is intact.",
    boxedTitle: "Oestrogens: WHI risks (heart attack, stroke, breast cancer, blood clots)",
    boxed: "The Women's Health Initiative (WHI) trial examined the health benefits and risks of oral combined estrogen plus progestin therapy (n=16,608) and oral estrogen-alone therapy (n=10,739) in postmenopausal women aged 50 to 79 years. The estrogen plus progestin arm of the WHI trial (mean age 63.3 years) indicated an increased risk of myocardial infarction (MI), stroke, invasive breast cancer, pulmonary emboli and deep vein thrombosis in postmenopausal women receiving treatment with combined conjugated equine estrogens (CEE, 0.625 mg/day and medroxyprogesterone acetate (MPA, 2.5 mg/day) for 5.2 years compared to those receiving placebo. The estrogen-alone arm of the WHI trial (mean age 63.6 years) indicated an increased risk of stroke and deep vein thrombosis in hysterectomized women treated with CEE alone (0.625 mg/day) for 6.8 years compared to those receiving placebo. Therefore, the following should be given consideration at the time of prescribing: Estrogens with or without progestins should not be prescribed for primary or secondary prevention of cardiovascular diseases. Estrogens with or without progestins should be prescribed at the lowest effective dose for the approved indication. Estrogens with or without progestins should be prescribed for the shortest period possible for the approved indication. [HC-PM]",
    adult: [{ ind: "Vulvovaginal atrophy", text: "0.5–4 g cream intravaginally daily, cyclic (3 weeks on, 1 off); lowest effective amount." }],
    child: [{ ind: "—", text: "Not indicated under 16 years." }] }
});

/*NEXT*/
})();
