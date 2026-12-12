/* Clinical Disease Guide — Drug monograph database, batch FX-88 (12 Dec 2026): nomegestrol, medrogestone, sulbutiamine, oxitriptan, iproniazide.
   No US or UK labels exist. Sources: German Fachinformation (translated, tag EU-SmPC).
   Research copies in _work/research/intl2/. Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-88 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const ADULT = pop(216, null, null, null);
const EU = (t, url, rev) => ["EU-SmPC", t + " — " + rev, url];
const FI = "Fachinfo-Service (Germany)";
const BD = "BDPM (France), RCP updated 30/11/2026", BU = id => "https://base-donnees-publique.medicaments.gouv.fr/medicament/" + id + "/extrait";
const MENING = "Because of the risk of meningioma, beyond the first year of treatment this progestogen must be prescribed and dispensed only with the patient's signed information form, renewed yearly; the benefit must be reassessed every year. As the meningioma risk rises with dose and duration, use the lowest effective dose for the shortest time [EU-SmPC, translated].";
const PCONTRA = "Hypersensitivity; known, suspected or past breast cancer; venous thromboembolism (past or current) or known thrombophilia; active or recent arterial thromboembolic disease; acute or past liver disease until LFTs normalise; undiagnosed genital bleeding; porphyria; current or past meningioma [EU-SmPC].";

FDB_M("nomegestrol", {
  inn: "Nomegestrol acetate", atc: "G03DB04", cls: "Progestogen (19-norprogesterone derivative)",
  linked: ["dydrogesterone", "medroxyprogesterone", "progesterone", "cyproterone"],
  forms: ["Scored tablets 5 mg (Lutenyl); also with estradiol in a combined pill [EU-SmPC]."],
  moa: "Progesterone-receptor agonist [EU-SmPC].",
  pk: ["Not detailed here [NEP]."],
  ind: { adult: ["Premenopausal menstrual disorders from progesterone deficiency (cycle-length problems, functional bleeding incl. fibroids, dysmenorrhoea, PMS, cyclical mastalgia); with an estrogen for artificial cycles after menopause — only when other options are inappropriate [EU-SmPC]."], paed: ["Not applicable [NEP]."] },
  adult: [["Usual", "5 mg once daily [EU-SmPC]."], ["Premenopausal", "Days 16–25 of the cycle (10 days) [EU-SmPC]."], ["Postmenopausal (sequential HRT)", "12–14 days per month [EU-SmPC]."]],
  paed: { tiers: ["Not applicable [NEP]."], transition: "Adults.", calcNote: "Fixed-dose calculator." },
  adj: { hepatic: "Acute or past liver disease: contraindicated until normal [EU-SmPC].", preg: "No indication — stop at once if pregnancy found [EU-SmPC]." },
  tox: { human: "Nausea, vomiting [EU-SmPC].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: [PCONTRA.replace("undiagnosed genital bleeding;", "undiagnosed genital bleeding; untreated endometrial hyperplasia; estrogen-dependent tumours;")],
  ae: { common: ["Breast tenderness, weight change, menstrual irregularity [UNVERIFIED-KNOWLEDGE]."], serious: ["Meningioma (rare; dose- and duration-dependent) [EU-SmPC]", "Venous thromboembolism [EU-SmPC class]", "Benign breast tumour; fibroid enlargement [EU-SmPC]"] },
  monitor: ["Brain MRI if symptoms suggest meningioma (headache, visual or neurological change) [UNVERIFIED-KNOWLEDGE].", "Yearly benefit review [EU-SmPC]."],
  local: notBT("Medroxyprogesterone or norethisterone [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "nomegestrol", indication_id: "adult", label: "Menstrual disorders — 5 mg once daily, cycle days 16–25 (adult)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 5, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 5, max_daily: 5, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 5, unit: "mg" }], rounding: "Whole tablet", flags: ["Meningioma risk — yearly review", "Not with meningioma history"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Lutenyl, comprimé sécable (France) — RCP, translated from French", BU("63408595"), BD), NEML_SRC],
  dose: { tagline: "French progestogen for menstrual disorders — 5 mg on days 16–25; meningioma rules apply.",
    cautionTitle: "Meningioma", caution: MENING,
    adult: [{ ind: "Menstrual disorders", text: "5 mg OD, days 16–25.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not applicable." }] }
});

FDB_M("medrogestone", {
  inn: "Medrogestone", atc: "G03DB03", cls: "Progestogen (17-methylprogesterone derivative)",
  linked: ["dydrogesterone", "medroxyprogesterone", "nomegestrol"],
  forms: ["Tablets 5 mg (Colprone) [EU-SmPC]."],
  moa: "Synthetic progestogen [EU-SmPC].",
  pk: ["Passes into breast milk [EU-SmPC]."],
  ind: { adult: ["Progesterone-deficiency disorders (irregular cycles, PMS, mastalgia); functional bleeding and fibroid menorrhagia; endometriosis; artificial cycle with estrogen; dysmenorrhoea [EU-SmPC]."], paed: ["Adults only [EU-SmPC]."] },
  adult: [["Deficiency, bleeding, dysmenorrhoea", "5–10 mg a day on cycle days 16–25 [EU-SmPC]."], ["Endometriosis", "5–15 mg a day days 5–25 or continuously [EU-SmPC]."], ["With estrogen (HRT)", "5–10 mg for the last 12–14 days of estrogen [EU-SmPC]."]],
  paed: { tiers: ["Reserved for adults [EU-SmPC]."], transition: "Adults.", calcNote: "Fixed-dose calculator." },
  adj: { hepatic: "Acute or past liver disease: contraindicated until normal [EU-SmPC].", preg: "Early inadvertent exposure — no malformative risk shown; passes into milk [EU-SmPC]." },
  tox: { human: "Nausea, withdrawal bleeding [EU-SmPC].", animal: LD, manage: "Symptomatic [EU-SmPC]." },
  contra: [PCONTRA],
  ae: { common: ["Breast tenderness, spotting [UNVERIFIED-KNOWLEDGE]."], serious: ["Meningioma [EU-SmPC]", "Venous thromboembolism [EU-SmPC]"] },
  monitor: ["Yearly benefit review [EU-SmPC]."],
  local: notBT("Medroxyprogesterone or norethisterone [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "medrogestone", indication_id: "adult", label: "Menstrual disorders — 5–10 mg once daily, cycle days 16–25 (adult; endometriosis up to 15 mg)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 5, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 15, max_daily: 15, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 5, unit: "mg" }], rounding: "Whole tablet", flags: ["Meningioma risk — yearly review"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Colprone 5 mg, comprimé (France) — RCP, translated from French", BU("69346531"), BD), NEML_SRC],
  dose: { tagline: "Progestogen for cycle disorders, fibroid bleeding and endometriosis — 5–15 mg/day.",
    cautionTitle: "Meningioma", caution: MENING.replace("dose and duration", "age, dose and duration"),
    adult: [{ ind: "Menstrual disorders", text: "5–10 mg days 16–25; endometriosis 5–15 mg.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Adults only." }] }
});

FDB_M("sulbutiamine", {
  inn: "Sulbutiamine", atc: "A11DA02", cls: "Lipophilic thiamine derivative",
  linked: ["thiamine", "benfotiamine"],
  forms: ["Coated tablets 200 mg (Arcalion) [EU-SmPC]."],
  moa: "Thiamine prodrug crossing the blood–brain barrier [UNVERIFIED-KNOWLEDGE].",
  pk: ["Metabolised to thiamine [EU-SmPC]."],
  ind: { adult: ["Some states of physical or mental inhibition with reduced activity and apathy (not a substitute for antidepressants in depression) [EU-SmPC]."], paed: ["Must not be used [EU-SmPC]."] },
  adult: [["Usual", "400–600 mg (2–3 tablets) a day with breakfast and lunch [EU-SmPC]."], ["Duration", "Max 4 weeks [EU-SmPC]."]],
  paed: { tiers: ["Not to be used [EU-SmPC]."], transition: "Adults.", calcNote: "Fixed-dose calculator." },
  adj: { preg: "Preferably avoid; do not use in breast-feeding [EU-SmPC].", other: "Diuretics raise thiamine excretion; may potentiate neuromuscular blockers [EU-SmPC]." },
  tox: { human: "Transient agitation, euphoria, tremor [EU-SmPC].", animal: LD, manage: "As judged by the doctor [EU-SmPC]." },
  contra: ["Hypersensitivity [EU-SmPC]."],
  ae: { common: ["Uncommon: agitation, headache, tremor, nausea, vomiting, rash [EU-SmPC]."], serious: ["Allergic reactions (sunset yellow dye) [EU-SmPC]"] },
  monitor: ["Treat true depression specifically [EU-SmPC]."],
  local: notBT("Thiamine is available if deficiency is the issue [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "sulbutiamine", indication_id: "adult", label: "Asthenia / apathy — 200 mg with breakfast and lunch (adult; 2–3 tablets/day, ≤ 4 weeks)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 200, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 400, max_daily: 600, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 200, unit: "mg" }], rounding: "Whole tablet", flags: ["Max 4 weeks"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Arcalion 200 mg, comprimé enrobé (France) — RCP, translated from French", BU("64384738"), BD), NEML_SRC],
  dose: { tagline: "Thiamine derivative for functional asthenia — 400–600 mg/day for up to 4 weeks.",
    cautionTitle: "Not an antidepressant", caution: "In a confirmed depressive episode this medicine does not replace specific antidepressant treatment. Treatment is limited to 4 weeks; not for children [EU-SmPC, translated].",
    adult: [{ ind: "Asthenia", text: "2–3 tablets/day, morning and midday.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not to be used." }] }
});

FDB_M("oxitriptan", {
  inn: "Oxitriptan (L-5-hydroxytryptophan)", atc: "N06AX01", cls: "Serotonin precursor",
  linked: ["clonazepam", "levetiracetam", "piracetam"],
  forms: ["Capsules 100 mg (Levotonine) [EU-SmPC]."],
  moa: "Precursor converted to serotonin [UNVERIFIED-KNOWLEDGE].",
  pk: ["Peripheral decarboxylase inhibitors (carbidopa, benserazide) raise levels [EU-SmPC]."],
  ind: { adult: ["Post-anoxic (Lance–Adams) myoclonus [EU-SmPC]."], paed: ["Children: weight-based [EU-SmPC]."] },
  adult: [["Adults and > 15 y", "700 mg–1 g a day (7–10 capsules) with meals, reached over 2–4 weeks [EU-SmPC]."], ["Response", "Usually within ~7 days [EU-SmPC]."]],
  paed: { tiers: ["Under 15: 0.3–7 mg/kg/day, max 10 mg/kg/day [EU-SmPC].", "Under 6: open capsule and dissolve in water [EU-SmPC]."], transition: "Adult dosing from 15.", calcNote: "Adult fixed-dose calculator; child dose by titration (no block)." },
  adj: { renal: "Severe impairment contraindicated [EU-SmPC].", preg: "Preferably avoid; avoid breast-feeding [EU-SmPC].", other: "Contraindicated with non-selective MAOIs (2 weeks gap); serotonergic drugs — serotonin syndrome [EU-SmPC]." },
  tox: { human: "No human data; serotonin syndrome with serotonergic combinations [EU-SmPC].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity; severe renal failure; small-bowel carcinoid tumours; with non-selective MAOIs [EU-SmPC]."],
  ae: { common: ["~30% have dose-related effects (GI upset etc.), reduced by slow titration [EU-SmPC]."], serious: ["Withdrawal (tremor, confusion, status epilepticus) after abrupt stop of high doses [EU-SmPC]", "Sulfite allergy, bronchospasm [EU-SmPC]"] },
  monitor: ["Check renal and cardiac disease before starting [EU-SmPC].", "Interferes with urinary 5-HIAA tests [EU-SmPC]."],
  local: notBT("Clonazepam or levetiracetam for myoclonus [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "oxitriptan", indication_id: "adult", label: "Post-anoxic myoclonus (target) — 300 mg three times daily (adult; 700–1000 mg/day after 2–4 week titration)", route: "PO", population: pop(180, null, null, null),
      basis: "fixed", dose: { value: 300, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 400, max_daily: 1000, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "capsule", strength: 100, unit: "mg" }], rounding: "Whole capsule", flags: ["Titrate over 2–4 weeks", "Never with MAOIs"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Levotonine 100 mg, gélule (France) — RCP, translated from French", BU("62469022"), BD), NEML_SRC],
  dose: { tagline: "Serotonin precursor for Lance–Adams post-anoxic myoclonus — titrate to 700 mg–1 g a day.",
    cautionTitle: "MAOI interaction and withdrawal", caution: "Contraindicated with non-selective MAOIs (risk of serotonin syndrome). After doses above the maximum, abrupt stopping has caused withdrawal with tremor, coryza, confusion and, in predisposed patients, status epilepticus [EU-SmPC, translated].",
    adult: [{ ind: "Myoclonus", text: "700–1000 mg/day after titration.", calc: ["adult"] }],
    child: [{ ind: "< 15 y", text: "0.3–7 mg/kg/day (max 10)." }] }
});

FDB_M("iproniazide", {
  inn: "Iproniazid", atc: "N06AF05", cls: "Irreversible non-selective MAO inhibitor (hydrazine)",
  linked: ["phenelzine", "tranylcypromine", "moclobemide"],
  forms: ["Scored tablets 50 mg (Marsilid) [EU-SmPC]."],
  moa: "Irreversible MAO-A/B inhibitor [UNVERIFIED-KNOWLEDGE].",
  pk: ["Full effect after 1–3 weeks [EU-SmPC]."],
  ind: { adult: ["Major depressive episodes (not first-line) [EU-SmPC]."], paed: ["No data [EU-SmPC]."] },
  adult: [["Start", "Gradual, to 50–100 mg a day (up to 150 mg if needed) [EU-SmPC]."], ["Maintenance", "50 mg or 25 mg a day or every 2 days [EU-SmPC]."], ["No response at 3–4 weeks", "Taper and stop [EU-SmPC]."]],
  paed: { tiers: ["No data [EU-SmPC]."], transition: "Adults.", calcNote: "Fixed-dose calculator." },
  adj: { hepatic: "Contraindicated [EU-SmPC].", preg: "Not advised; contraindicated in breast-feeding [EU-SmPC].", other: "Contraindicated with bupropion, dextromethorphan, entacapone, SSRIs, SNRIs/tricyclics, oxitriptan, pethidine, tramadol, midodrine, reserpine, indirect sympathomimetics, tetrabenazine, MAO-metabolised triptans; tyramine-rich foods, excess caffeine [EU-SmPC]." },
  tox: { human: "Ataxia, stupor, agitation, sweating, tachycardia, fever, fasciculation, seizures; hypotension or hypertension [EU-SmPC].", animal: LD, manage: "Decontaminate; control seizures; supportive [EU-SmPC]." },
  contra: ["Hypersensitivity; hepatic insufficiency; phaeochromocytoma; breast-feeding; listed drug combinations; tyramine- or tryptophan-rich foods [EU-SmPC]."],
  ae: { common: ["Orthostatic hypotension, dizziness, headache, constipation, urinary retention, dry mouth, sweating, insomnia [EU-SmPC]."], serious: ["Hypertensive crisis (occipital headache, neck stiffness, vomiting) — can be fatal [EU-SmPC]", "Cytolytic hepatitis [EU-SmPC]", "Pyridoxine-responsive neuropathy, seizures [EU-SmPC]", "Suicidality, mood switch [EU-SmPC]"] },
  monitor: ["Severe headache → check BP (hypertensive crisis) [EU-SmPC].", "Tyramine diet education; washout before other antidepressants [EU-SmPC].", "Anaesthesia risks [EU-SmPC]."],
  local: notBT("Use NEML antidepressants (fluoxetine, amitriptyline) [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "iproniazide", indication_id: "adult", label: "Depression — 50 mg once daily (adult; attack 50–100 mg/day, max 150 mg)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 50, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 150, max_daily: 150, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 50, unit: "mg" }], rounding: "Half or whole tablet", flags: ["Tyramine-free diet", "Many fatal interactions"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Marsilid 50 mg, comprimé sécable (France) — RCP, translated from French", BU("61561635"), BD), NEML_SRC],
  dose: { tagline: "Historic hydrazine MAOI still marketed in France for resistant depression — 50–150 mg/day with strict diet.",
    cautionTitle: "Hypertensive crisis", caution: "Tyramine- and tryptophan-rich foods (fermented cheese, some wines and beers, poultry liver, yeast extracts, game), excess caffeine and cyclamates can trigger hypertensive reactions; hypertensive crises can be fatal through vascular collapse or cerebral haemorrhage [EU-SmPC, translated].",
    adult: [{ ind: "Depression", text: "50–100 mg/day (max 150) → maintenance 25–50 mg.", calc: ["adult"] }],
    child: [{ ind: "—", text: "No data." }] }
});

})();
(function(){ const B = {};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
