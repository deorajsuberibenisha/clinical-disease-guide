/* Clinical Disease Guide — Drug monograph database, batch FX-74 (11 Dec 2026): racecadotril, cloperastine, butamirate, diosmin, flutrimazole.
   No US or UK labels exist for these. Sources: Spanish AEMPS technical sheets and a Romanian SmPC (translated, tag EU-SmPC).
   Research copies in _work/research/intl2/. Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-74 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const ADULT = pop(216, null, null, null);
const EU = (t, url, rev) => ["EU-SmPC", t + " — " + rev, url];
const CIMA = "Spanish Agency of Medicines (CIMA)";

FDB_M("racecadotril", {
  inn: "Racecadotril", atc: "A07XA04", cls: "Antisecretory antidiarrhoeal (enkephalinase inhibitor)",
  linked: ["oral-rehydration-salts", "zinc-sulfate", "loperamide"],
  forms: ["Capsules 100 mg (adults) [EU-SmPC].", "Granules for oral suspension 10 mg (infants) and 30 mg (children) sachets [EU-SmPC].", "Oral suspension 4 mg/mL in some countries [EU-SmPC]."],
  moa: "Prodrug of thiorphan, which inhibits enkephalinase (neutral endopeptidase); this protects gut enkephalins and reduces intestinal hypersecretion without slowing transit [UNVERIFIED-KNOWLEDGE].",
  pk: ["Rapid oral absorption; quickly hydrolysed to the active metabolite thiorphan (90% protein bound) [EU-SmPC].", "Peak enkephalinase inhibition ~2 h; effect lasts ~8 h; half-life (as enzyme inhibition) ~3 h [EU-SmPC]."],
  ind: { adult: ["Symptomatic treatment of acute diarrhoea in adults, with diet measures [EU-SmPC]."], paed: ["Add-on to oral rehydration for acute diarrhoea in infants over 3 months and children, when rehydration alone is not enough [EU-SmPC]."] },
  adult: [["Acute diarrhoea", "100 mg first dose at any time, then 100 mg three times daily, preferably before main meals, until 2 normal stools [EU-SmPC].", ], ["Duration", "Spanish adult capsule sheet: no more than 48 hours; children's sachets: no more than 7 days [EU-SmPC]."]],
  paed: { tiers: ["3 months and over: 1.5 mg/kg per dose three times daily at regular intervals, with oral rehydration [EU-SmPC].", "< 9 kg: one 10 mg sachet; 9–13 kg: two 10 mg sachets; 13–27 kg: one 30 mg sachet; > 27 kg: two 30 mg sachets — each three times daily [EU-SmPC].", "Under 3 months: no trial data — do not use [EU-SmPC]."], transition: "Adult capsules from 18 years.", calcNote: "Weight-based 1.5 mg/kg per dose (child); fixed 100 mg (adult)." },
  adj: { renal: "Children: do not use in renal impairment (no data); adults: caution [EU-SmPC].", hepatic: "Children: do not use in hepatic impairment; adults: caution [EU-SmPC].", preg: "Should not be given in pregnancy or breast-feeding (no data) [EU-SmPC].", other: "ACE inhibitors (and to a lesser degree ARBs, mTOR inhibitors, gliptins, sacubitril, alteplase) raise the risk of bradykinin-mediated angioedema — combination not recommended [EU-SmPC]." },
  tox: { human: "No overdose cases; adults have taken > 2 g at once (20 × dose) without harm [EU-SmPC].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity; hereditary fructose intolerance, glucose–galactose malabsorption or sucrase–isomaltase deficiency (sachets contain sucrose) [EU-SmPC]."],
  ae: { common: ["Headache (adults) [EU-SmPC]."], serious: ["Severe skin reactions incl. DRESS — stop and never restart [EU-SmPC]", "Angioedema of face, lips, tongue, larynx [EU-SmPC]", "Anaphylactic shock [EU-SmPC]"] },
  monitor: ["Hydration status — racecadotril does not replace rehydration [EU-SmPC].", "Bloody stool, pus or fever suggests invasive infection — do not use [EU-SmPC]."],
  local: notBT("WHO-based Bhutan care for child diarrhoea is ORS plus zinc [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "racecadotril", indication_id: "adult", label: "Acute diarrhoea — 100 mg three times daily (adult)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 100, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 100, max_daily: 400, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "capsule", strength: 100, unit: "mg" }], rounding: "Whole capsule", flags: ["Day 1 may include an extra first dose (4 capsules that day)", "Stop after 2 normal stools", "Not with ACE inhibitors (angioedema)"], sources: ["EU-SmPC"] },
    { drug: "racecadotril", indication_id: "child", label: "Acute diarrhoea with ORS — 1.5 mg/kg three times daily (3 months–17 y)", route: "PO", population: pop(3, 216, null, null),
      basis: "mg_per_kg", dose: { value: 1.5, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 60, max_daily: 180, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "sachet", strength: 10, unit: "mg" }, { form: "sachet", strength: 30, unit: "mg" }], rounding: "Whole sachets by weight band (<9 kg 10 mg; 9–13 kg 20 mg; 13–27 kg 30 mg; >27 kg 60 mg)", flags: ["Always with oral rehydration", "Max 7 days", "Stop at once for skin reaction or angioedema"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Hidrasec 100 mg cápsulas duras (Spain, AEMPS ficha técnica 77809) — translated from Spanish", "https://cima.aemps.es/cima/pdfs/ft/77809/FT_77809.pdf", CIMA), EU("Tiorfan Niños 30 mg granulado (AEMPS 64809) — translated from Spanish", "https://cima.aemps.es/cima/pdfs/ft/64809/FT_64809.pdf", CIMA), EU("Tiorfan Lactantes 10 mg granulado (AEMPS 64816) — translated from Spanish", "https://cima.aemps.es/cima/pdfs/es/ft/64816/FT_64816.html.pdf", CIMA), NEML_SRC],
  dose: { tagline: "Antisecretory add-on to ORS for acute diarrhoea — 1.5 mg/kg three times daily in children, 100 mg in adults.",
    cautionTitle: "Severe skin reactions and angioedema",
    caution: "Serious cutaneous adverse reactions (SCAR) including DRESS, which may be life-threatening or fatal, have been reported ... If DRESS develops, racecadotril must not be restarted in this patient at any time. If angioedema occurs, racecadotril must be stopped ... Racecadotril must not be reintroduced [EU-SmPC, translated].",
    adult: [{ ind: "Acute diarrhoea", text: "100 mg, then 100 mg TDS.", calc: ["adult"] }],
    child: [{ ind: "≥ 3 months", text: "1.5 mg/kg TDS with ORS.", calc: ["child"] }] }
});

FDB_M("cloperastine", {
  inn: "Cloperastine (fendizoate / hydrochloride)", atc: "R05DB21", cls: "Non-opioid antitussive with antihistamine action",
  linked: ["dextromethorphan", "butamirate", "codeine"],
  forms: ["Syrup 3.54 mg/mL cloperastine fendizoate (= 2 mg/mL cloperastine hydrochloride) [EU-SmPC].", "Coated tablets 10 mg; lozenges 17.7 mg fendizoate [EU-SmPC]."],
  moa: "Non-opioid central and peripheral antitussive acting selectively on the medullary cough centre without CNS depression; mild bronchospasmolytic and antihistamine effects; no dependence [EU-SmPC].",
  pk: ["Good oral absorption; onset 20–30 minutes [EU-SmPC]."],
  ind: { adult: ["Unproductive cough — irritative or nervous cough [EU-SmPC]."], paed: ["Children 2 years and over [EU-SmPC]."] },
  adult: [["Adults and adolescents > 12 y", "Syrup 10 mL three times daily, or 1 tablet three times daily; morning, midday and night; for 7 days [EU-SmPC]."], ["Elderly", "Can be used with extra caution [EU-SmPC]."]],
  paed: { tiers: ["7–12 years: 5 mL syrup twice daily [EU-SmPC].", "5–6 years: 3 mL twice daily [EU-SmPC].", "2–4 years: 2 mL twice daily [EU-SmPC].", "Under 2 years: contraindicated [EU-SmPC]."], transition: "Adult dose above 12 years.", calcNote: "Calculators in mg cloperastine hydrochloride equivalent (syrup 2 mg/mL)." },
  adj: { preg: "Should not be used in pregnancy or breast-feeding (contraindicated in the label) [EU-SmPC].", other: "Adds to alcohol, sedatives, opioids, benzodiazepines; anticholinergics and MAOIs (contraindicated) potentiate antimuscarinic effects; avoid with expectorants/mucolytics [EU-SmPC]." },
  tox: { human: "Massive overdose: excitation, then respiratory depression [EU-SmPC].", animal: LD, manage: "Gastric lavage, correct acidosis and electrolyte loss; sedatives for excitation [EU-SmPC]." },
  contra: ["Hypersensitivity, incl. to antihistamines; with MAOIs; pregnancy and breast-feeding; children under 2 years [EU-SmPC]."],
  ae: { common: ["Uncommon somnolence, dizziness, tremor; dry mouth at high dose [EU-SmPC]."], serious: ["Dystonia (uncommon) [EU-SmPC]", "Very rare anaphylaxis, urticaria [EU-SmPC]"] },
  monitor: ["Anticholinergic risks: raised eye pressure, prostatic enlargement, urinary obstruction, arrhythmia, myasthenia [EU-SmPC].", "Chronic cough (smoking, emphysema, asthma): suppressing cough can impair clearance [EU-SmPC]."],
  local: notBT(),
  calc: [
    { drug: "cloperastine", indication_id: "adult", label: "Dry cough — 10 mL syrup (20 mg) three times daily (≥ 12 y)", route: "PO", population: pop(144, null, null, null),
      basis: "fixed", dose: { value: 20, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 20, max_daily: 60, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "syrup (as hydrochloride)", strength: 2, unit: "mg/mL" }], rounding: "10 mL", flags: ["7 days", "Causes drowsiness — no alcohol"], sources: ["EU-SmPC"] },
    { drug: "cloperastine", indication_id: "7to12", label: "Child 7–12 y — 5 mL syrup (10 mg) twice daily", route: "PO", population: pop(84, 144, null, null),
      basis: "fixed", dose: { value: 10, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 10, max_daily: 20, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "syrup (as hydrochloride)", strength: 2, unit: "mg/mL" }], rounding: "5 mL", flags: ["7 days"], sources: ["EU-SmPC"] },
    { drug: "cloperastine", indication_id: "5to6", label: "Child 5–6 y — 3 mL syrup (6 mg) twice daily", route: "PO", population: pop(60, 84, null, null),
      basis: "fixed", dose: { value: 6, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 6, max_daily: 12, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "syrup (as hydrochloride)", strength: 2, unit: "mg/mL" }], rounding: "3 mL", flags: ["7 days"], sources: ["EU-SmPC"] },
    { drug: "cloperastine", indication_id: "2to4", label: "Child 2–4 y — 2 mL syrup (4 mg) twice daily", route: "PO", population: pop(24, 60, null, null),
      basis: "fixed", dose: { value: 4, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 4, max_daily: 8, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "syrup (as hydrochloride)", strength: 2, unit: "mg/mL" }], rounding: "2 mL", flags: ["Never under 2 years", "7 days"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Flutox 3,54 mg/ml jarabe / 10 mg comprimidos recubiertos (Spain, AEMPS ficha técnica 57849) — translated from Spanish", "https://cima.aemps.es/cima/pdfs/es/ft/57849/57849_ft.pdf", CIMA), NEML_SRC],
  dose: { tagline: "Non-opioid cough suppressant for dry cough — 10 mL syrup three times daily in adults; from 2 years in children.",
    cautionTitle: "Anticholinergic effects and chronic cough",
    caution: "Because of its anticholinergic effects, use of cloperastine should be evaluated in patients with raised intraocular pressure, prostatic hypertrophy, urinary bladder obstruction, hypertension, cardiac arrhythmia, myasthenia gravis ... In chronic cough such as that with smoking, emphysema or asthma, inhibiting the cough reflex may impair expectoration and increase airway resistance [EU-SmPC, translated].",
    adult: [{ ind: "Dry cough", text: "10 mL TDS × 7 days.", calc: ["adult"] }],
    child: [{ ind: "7–12 y", text: "5 mL BD.", calc: ["7to12"] }, { ind: "5–6 y", text: "3 mL BD.", calc: ["5to6"] }, { ind: "2–4 y", text: "2 mL BD.", calc: ["2to4"] }, { ind: "< 2 y", text: "Contraindicated." }] }
});

FDB_M("butamirate", {
  inn: "Butamirate citrate", atc: "R05DB13", cls: "Centrally acting non-opioid antitussive",
  linked: ["cloperastine", "dextromethorphan", "codeine"],
  forms: ["Syrup 7.5 mg/5 mL (Sinecod) [EU-SmPC].", "Oral drops 5 mg/mL and 50 mg modified-release tablets in some countries [UNVERIFIED-KNOWLEDGE]."],
  moa: "Cough-centre depressant not related to opium alkaloids; exact mechanism unknown; non-specific anticholinergic and bronchospasmolytic effects; no tolerance or dependence [EU-SmPC].",
  pk: ["Rapid absorption; complete hydrolysis to 2-phenylbutyric acid and diethylaminoethoxyethanol (both antitussive) [EU-SmPC].", "Peak within ~1 h; phenylbutyric acid ~90% protein bound [EU-SmPC]."],
  ind: { adult: ["Symptomatic treatment of non-productive cough of various causes [EU-SmPC]."], paed: ["Children 3 years and over (syrup) [EU-SmPC]."] },
  adult: [["Adults", "15 mL syrup four times daily [EU-SmPC]."], ["Self-care limit", "Maximum one week without a prescription; re-assess if cough lasts > 7 days [EU-SmPC]."]],
  paed: { tiers: ["3–6 years: 5 mL three times daily [EU-SmPC].", "6–12 years: 10 mL three times daily [EU-SmPC].", "Over 12 years: 15 mL three times daily [EU-SmPC].", "Under 3 years: contraindicated (syrup) [EU-SmPC]."], transition: "Adult QDS dosing from 18.", calcNote: "Fixed age-band calculators (syrup 1.5 mg/mL)." },
  adj: { preg: "Avoid in the first trimester; later only if strictly needed; avoid in breast-feeding [EU-SmPC].", other: "Do not combine with expectorants — mucus stasis, bronchospasm and infection risk [EU-SmPC]." },
  tox: { human: "Somnolence, nausea, vomiting, diarrhoea, dizziness, hypotension [EU-SmPC].", animal: LD, manage: "Gastric lavage, activated charcoal, support vital functions; no specific antidote [EU-SmPC]." },
  contra: ["Hypersensitivity; severe respiratory insufficiency; children under 3 years (syrup) [EU-SmPC]."],
  ae: { common: ["Rare somnolence, nausea, diarrhoea, urticaria [EU-SmPC]."], serious: ["None listed beyond rare allergic skin reactions [EU-SmPC]"] },
  monitor: ["Cough lasting > 7 days needs review [EU-SmPC].", "Contains sorbitol — not in hereditary fructose intolerance [EU-SmPC]."],
  local: notBT(),
  calc: [
    { drug: "butamirate", indication_id: "adult", label: "Dry cough — 15 mL syrup (22.5 mg) four times daily (adult)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 22.5, unit: "mg", per: "dose" }, interval_h: 6, caps: { max_single: 22.5, max_daily: 90, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "syrup", strength: 1.5, unit: "mg/mL" }], rounding: "15 mL", flags: ["Max 1 week self-care", "Not with expectorants"], sources: ["EU-SmPC"] },
    { drug: "butamirate", indication_id: "12to18", label: "Adolescent > 12 y — 15 mL (22.5 mg) three times daily", route: "PO", population: pop(144, 216, null, null),
      basis: "fixed", dose: { value: 22.5, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 22.5, max_daily: 67.5, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "syrup", strength: 1.5, unit: "mg/mL" }], rounding: "15 mL", flags: ["Not with expectorants"], sources: ["EU-SmPC"] },
    { drug: "butamirate", indication_id: "6to12", label: "Child 6–12 y — 10 mL (15 mg) three times daily", route: "PO", population: pop(72, 144, null, null),
      basis: "fixed", dose: { value: 15, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 15, max_daily: 45, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "syrup", strength: 1.5, unit: "mg/mL" }], rounding: "10 mL", flags: ["Not with expectorants"], sources: ["EU-SmPC"] },
    { drug: "butamirate", indication_id: "3to6", label: "Child 3–6 y — 5 mL (7.5 mg) three times daily", route: "PO", population: pop(36, 72, null, null),
      basis: "fixed", dose: { value: 7.5, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 7.5, max_daily: 22.5, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "syrup", strength: 1.5, unit: "mg/mL" }], rounding: "5 mL", flags: ["Never under 3 years"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Sinecod 7,5 mg/5 ml sirop (Romania, ANMDMR RCP 11737, 2019) — translated from Romanian", "https://anm.ro/_/_RCP/RCP_11737_24.04.19.pdf", "National Agency for Medicines, Romania"), NEML_SRC],
  dose: { tagline: "Non-opioid cough suppressant for dry cough — syrup 5–15 mL three or four times daily by age.",
    cautionTitle: "Do not combine with expectorants",
    caution: "Because butamirate inhibits the cough reflex, simultaneous use of expectorants should be avoided, as it may lead to stagnation of mucus in the respiratory tract, increasing the risk of bronchospasm and airway infection. If cough persists for more than 7 days, the patient must be re-evaluated [EU-SmPC, translated].",
    adult: [{ ind: "Dry cough", text: "15 mL QDS.", calc: ["adult"] }],
    child: [{ ind: "> 12 y", text: "15 mL TDS.", calc: ["12to18"] }, { ind: "6–12 y", text: "10 mL TDS.", calc: ["6to12"] }, { ind: "3–6 y", text: "5 mL TDS.", calc: ["3to6"] }, { ind: "< 3 y", text: "Contraindicated." }] }
});

FDB_M("diosmin", {
  inn: "Diosmin", atc: "C05CA03", cls: "Venotonic bioflavonoid (capillary stabiliser)",
  linked: ["calcium-dobesilate"],
  forms: ["Film-coated tablets 500 mg diosmin [EU-SmPC].", "Micronised purified flavonoid fraction 500 mg (diosmin 450 mg + hesperidin 50 mg) and 1000 mg products [UNVERIFIED-KNOWLEDGE]."],
  moa: "Raises venous wall tone and reduces stasis; normalises capillary permeability and strengthens capillary resistance [EU-SmPC].",
  pk: ["Converted by gut flora to diosmetin, which is absorbed; oral bioavailability ~58% [EU-SmPC].", "Extensively metabolised to phenolic acids excreted in urine [EU-SmPC]."],
  ind: { adult: ["Symptoms of mild chronic venous insufficiency in adults [EU-SmPC].", "Haemorrhoidal crisis — common practice with the micronised fraction (higher short-term dosing) [UNVERIFIED-KNOWLEDGE]."], paed: ["Not established under 18 years [EU-SmPC]."] },
  adult: [["Venous insufficiency", "500 mg twice daily (midday and evening) with meals; review if no improvement in 2 weeks; continue up to 2–3 months if needed [EU-SmPC]."]],
  paed: { tiers: ["No data under 18 years [EU-SmPC]."], transition: "Adults.", calcNote: "Fixed-dose calculator." },
  adj: { preg: "No harm seen in limited data, but extra caution; not advised while breast-feeding [EU-SmPC].", other: "No interactions reported [EU-SmPC]." },
  tox: { human: "No overdose reported; very wide therapeutic margin [EU-SmPC].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity [EU-SmPC]."],
  ae: { common: ["Malaise, diarrhoea; uncommon dyspepsia, nausea [EU-SmPC]."], serious: ["Rare dizziness, headache [EU-SmPC]"] },
  monitor: ["Not for prolonged use without medical review [EU-SmPC].", "Contains lactose [EU-SmPC]."],
  local: notBT(),
  calc: [
    { drug: "diosmin", indication_id: "cvi", label: "Chronic venous insufficiency — 500 mg twice daily (adult)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 500, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 500, max_daily: 1000, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 500, unit: "mg" }], rounding: "Whole tablet", flags: ["With meals", "Review at 2 weeks; up to 2–3 months"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Variliv Diosmina 500 mg comprimidos recubiertos con película (Spain, AEMPS ficha técnica 76945) — translated from Spanish", "https://cima.aemps.es/cima/pdfs/ft/76945/FT_76945.pdf", CIMA), NEML_SRC],
  dose: { tagline: "Venotonic flavonoid for heavy, aching legs of venous insufficiency — 500 mg twice daily with meals.",
    cautionTitle: "Use under review",
    caution: "Patients should be warned not to use the medicine for prolonged periods without medical supervision [EU-SmPC, translated].",
    adult: [{ ind: "Venous insufficiency", text: "500 mg BD with meals.", calc: ["cvi"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("flutrimazole", {
  inn: "Flutrimazole", atc: "D01AC16 G01AF18", cls: "Imidazole antifungal (topical)",
  linked: ["clotrimazole", "miconazole", "ketoconazole", "terbinafine"],
  forms: ["Cream 1% (10 mg/g; contains benzyl alcohol 10 mg/g and cetostearyl alcohol) [EU-SmPC].", "Other 1% topical forms (solution, powder) and vaginal forms in some countries [UNVERIFIED-KNOWLEDGE]."],
  moa: "Imidazole antifungal [EU-SmPC].",
  pk: ["Very low skin absorption — no radioactivity in plasma; 0.65% of a labelled dose recovered in urine [EU-SmPC]."],
  ind: { adult: ["Tinea pedis, cruris, corporis, faciei/barbae, inguinalis [EU-SmPC].", "Cutaneous candidiasis [EU-SmPC].", "Pityriasis versicolor [EU-SmPC]."], paed: ["Children over 10 years [EU-SmPC]."] },
  adult: [["Skin fungal infection", "Apply once daily (at night for folds — toes, under breasts, groin) to the lesion and surrounding skin; whole trunk for pityriasis versicolor [EU-SmPC]."], ["Duration", "Tinea pedis 4 weeks; tinea corporis 2–3 weeks; candidiasis 2–4 weeks; pityriasis versicolor 1–2 weeks; reconsider diagnosis if no improvement at 4 weeks [EU-SmPC]."]],
  paed: { tiers: ["Over 10 years: as adults [EU-SmPC].", "Under 10 years: safety not established [EU-SmPC]."], transition: "Adult regimen from 10.", calcNote: "Topical — no calculator." },
  adj: { preg: "Prefer to avoid in 2nd and 3rd trimesters; first trimester only if essential; breast-feeding — weigh benefit [EU-SmPC].", other: "No interactions described [EU-SmPC]." },
  tox: { human: "Accidental ingestion of a large amount: symptomatic treatment [EU-SmPC].", animal: LD, manage: "Symptomatic [EU-SmPC]." },
  contra: ["Hypersensitivity to flutrimazole, other imidazoles or excipients [EU-SmPC]."],
  ae: { common: ["Mild burning, irritation, itching, redness at the site [EU-SmPC]."], serious: ["Skin hypersensitivity — stop [EU-SmPC]"] },
  monitor: ["Confirm with KOH microscopy and/or culture where possible [EU-SmPC].", "No occlusive dressings [EU-SmPC]."],
  local: notBT("Clotrimazole cream is the usual NEML-type alternative [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [EU("Micetal 10 mg/g crema (Spain, AEMPS ficha técnica 60461) — translated from Spanish", "https://cima.aemps.es/cima/pdfs/ft/60461/FT_60461.pdf", CIMA), NEML_SRC],
  dose: { tagline: "Once-daily imidazole cream for tinea, skin candida and pityriasis versicolor.",
    cautionTitle: "Not for scalp or nail ringworm",
    caution: "Because topical drugs do not penetrate infected follicles, this medicine is not indicated for dermatophyte infections such as tinea capitis and tinea unguium; these need systemic treatment. Not for ophthalmic use or mucosal areas [EU-SmPC, translated].",
    adult: [{ ind: "Tinea / candida / PV", text: "Apply once daily for 1–4 weeks." }],
    child: [{ ind: "> 10 years", text: "As adults." }] }
});

})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-11 — not yet checked for this batch; left empty */
(function(){ const B = {};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
