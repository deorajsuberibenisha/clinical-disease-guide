/* Clinical Disease Guide — Drug monograph database, batch FX-91 (12 Dec 2026): brotizolam, flunitrazepam, medazepam, chlorprothixene, sertindole.
   No US or UK labels exist. Sources: German Fachinformation (translated, tag EU-SmPC).
   Research copies in _work/research/intl3/. Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-91 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const ADULT = pop(216, null, null, null);
const EU = (t, url, rev) => ["EU-SmPC", t + " — " + rev, url];
const FI = "Fachinfo-Service (Germany)";

FDB_M("brotizolam", {
  inn: "Brotizolam", atc: "N05CD09", cls: "Short-acting thienotriazolodiazepine hypnotic",
  linked: ["triazolam", "temazepam", "flumazenil"],
  forms: ["Tablets 0.25 mg, scored (Lendormin) [EU-SmPC]."],
  moa: "Thienotriazolo-diazepine (hetrazepine) that binds benzodiazepine receptors with high affinity [EU-SmPC].",
  pk: ["Rapid absorption; peak about 45 min after 0.25 mg [EU-SmPC].", "Short elimination half-life [UNVERIFIED-KNOWLEDGE]; hepatic metabolism by CYP3A4 [EU-SmPC]."],
  ind: { adult: ["Short-term treatment of difficulty falling asleep and staying asleep in adults [EU-SmPC]."], paed: ["Contraindicated under 18 years [EU-SmPC]."] },
  adult: [["Usual", "0.125–0.25 mg (½–1 tablet) just before bed; start with 0.125 mg [EU-SmPC]."], ["Maximum", "0.25 mg per day — do not exceed because of CNS adverse effects [EU-SmPC]."], ["Reduce to 0.125 mg", "Hepatic impairment, elderly or frail patients, chronic respiratory failure with hypercapnia [EU-SmPC]."], ["Duration", "A few days up to 2 weeks; taper when stopping; allow 7–8 h sleep [EU-SmPC]."]],
  paed: { tiers: ["Contraindicated under 18 years [EU-SmPC]."], transition: "Adults only.", calcNote: "No child calculator." },
  adj: { renal: "Usually no adjustment needed [EU-SmPC].", hepatic: "Reduce to 0.125 mg; contraindicated in severe hepatic impairment [EU-SmPC].", preg: "Contraindicated in pregnancy and breastfeeding [EU-SmPC].", other: "Opioids, alcohol and other CNS depressants add sedation and respiratory depression; CYP3A4 inhibitors and inducers change levels [EU-SmPC]." },
  tox: { human: "Overdose is usually not life-threatening alone; with alcohol or other CNS depressants: drowsiness to coma, respiratory depression [EU-SmPC].", animal: LD, manage: "Supportive care; flumazenil can reverse benzodiazepine effects [EU-SmPC]." },
  contra: ["Hypersensitivity to benzodiazepines; myasthenia gravis; severe respiratory insufficiency; sleep apnoea; severe hepatic impairment; history of dependence; acute alcohol, hypnotic, opioid or psychotropic poisoning; pregnancy; breastfeeding; under 18 years [EU-SmPC]."],
  ae: { common: ["Drowsiness, reduced alertness, headache, dizziness [UNVERIFIED-KNOWLEDGE]."], serious: ["Dependence and withdrawal (rebound insomnia, anxiety; seizures in severe cases) [EU-SmPC]", "Paradoxical reactions, especially in elderly people [EU-SmPC]", "Falls from muscle relaxation in elderly people [EU-SmPC]", "Anterograde amnesia [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Use for the shortest time; reassess before continuing beyond 2 weeks [EU-SmPC].", "Not for sole treatment of psychosis or severe depression (suicide risk) [EU-SmPC]."],
  local: notBT("Diazepam is the NEML benzodiazepine [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "brotizolam", indication_id: "adult", label: "Insomnia — 0.125–0.25 mg at bedtime (adult; max 0.25 mg/day)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 0.25, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 0.25, max_daily: 0.25, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 0.25, unit: "mg" }], rounding: "Half tablet", renal_note: "No renal adjustment; elderly, hepatic or hypercapnic patients 0.125 mg.", flags: ["Start 0.125 mg", "Max 2 weeks"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Lendormin 0,25 mg Tabletten (Germany) — Fachinformation, translated from German", "https://fachinfo.de/pdf/001237", "Jun 2018 (" + FI + ")"), NEML_SRC],
  dose: { tagline: "Short-acting hypnotic for short-term insomnia — 0.125–0.25 mg at bedtime, never more than 0.25 mg a day.",
    cautionTitle: "Opioids and dependence",
    caution: "Concomitant use of Lendormin and opioids can lead to sedation, respiratory depression, coma and death. Prescribe together only where no other treatment options exist, at the lowest effective dose and for the shortest duration. Chronic use of benzodiazepines can lead to physical and psychological dependence [EU-SmPC, translated].",
    adult: [{ ind: "Insomnia", text: "0.125 mg → 0.25 mg at bedtime; ≤ 2 weeks.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Contraindicated under 18 years." }] }
});

FDB_M("flunitrazepam", {
  inn: "Flunitrazepam", atc: "N05CD03", cls: "Potent long-acting benzodiazepine hypnotic (controlled)",
  linked: ["nitrazepam", "temazepam", "flumazenil"],
  forms: ["Film-coated tablets 1 mg (Rohypnol) [EU-SmPC]."],
  moa: "Fluorinated, N-methylated analogue of nitrazepam; 1,4-benzodiazepine with mainly hypnotic action [EU-SmPC].",
  pk: ["Rapid, almost complete absorption; peak about 1.2 h after 1 mg; food slows absorption [EU-SmPC].", "Long half-life with active metabolites [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Short-term treatment of sleep disorders in adults [EU-SmPC]."], paed: ["Contraindicated in children and adolescents [EU-SmPC]."] },
  adult: [["Usual", "0.5–1 mg just before bed, swallowed whole [EU-SmPC]."], ["Exceptional", "Up to 2 mg per day [EU-SmPC]."], ["Elderly or frail; chronic respiratory insufficiency", "0.5 mg per day [EU-SmPC]."], ["Duration", "A few days to 2 weeks; maximum 4 weeks including the taper [EU-SmPC]."]],
  paed: { tiers: ["Contraindicated in children and adolescents [EU-SmPC]."], transition: "Adults only.", calcNote: "No child calculator." },
  adj: { renal: "Caution in marked renal impairment; reduce dose if needed [EU-SmPC].", hepatic: "Contraindicated in severe hepatic impairment (risk of encephalopathy); caution otherwise [EU-SmPC].", preg: "Only if clearly necessary; neonatal hypotonia and withdrawal after late use [EU-SmPC].", other: "Alcohol and CNS depressants; opioids — profound sedation, respiratory depression [EU-SmPC]." },
  tox: { human: "Drowsiness, ataxia, dysarthria, nystagmus; rarely areflexia, apnoea, hypotension, coma [EU-SmPC].", animal: LD, manage: "Supportive; flumazenil as antidote with care (seizure risk) [EU-SmPC]." },
  contra: ["Hypersensitivity to benzodiazepines; history of dependence; acute alcohol or drug poisoning; myasthenia gravis; severe respiratory insufficiency; sleep apnoea; severe hepatic impairment; children [EU-SmPC]."],
  ae: { common: ["Drowsiness, reduced alertness, dizziness, headache, ataxia [EU-SmPC]."], serious: ["Abuse by drug-dependent people — must never be prescribed to them [EU-SmPC]", "Anterograde amnesia, reduced by 7–8 h uninterrupted sleep [EU-SmPC]", "Paradoxical reactions; dependence and withdrawal [EU-SmPC]", "Falls and fractures in elderly people [EU-SmPC]"] },
  monitor: ["Caution: untreated acute angle-closure glaucoma, spinal or cerebellar ataxia [EU-SmPC].", "Not a primary treatment for psychosis or depression [EU-SmPC]."],
  local: notBT("Controlled substance; diazepam is the NEML benzodiazepine [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "flunitrazepam", indication_id: "adult", label: "Insomnia — 0.5–1 mg at bedtime (adult; exceptionally 2 mg)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 1, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 2, max_daily: 2, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 1, unit: "mg" }], rounding: "Half tablet", renal_note: "Elderly, frail or respiratory insufficiency: 0.5 mg.", flags: ["Never to people with drug dependence", "Max 4 weeks incl. taper"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Rohypnol 1 mg Filmtabletten (Germany) — Fachinformation, translated from German", "https://fachinfo.de/pdf/006309", "Oct 2018 (" + FI + ")"), NEML_SRC],
  dose: { tagline: "Potent benzodiazepine hypnotic — 0.5–1 mg at bedtime for a few days; high abuse potential.",
    cautionTitle: "Abuse",
    caution: "Rohypnol 1 mg has been shown to be abused by drug-dependent people. We therefore point out expressly that Rohypnol 1 mg must under no circumstances be prescribed to drug-dependent people or to patients with a history of dependence [EU-SmPC, translated].",
    adult: [{ ind: "Insomnia", text: "0.5–1 mg at bedtime (max 2 mg); elderly 0.5 mg.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Contraindicated." }] }
});

FDB_M("medazepam", {
  inn: "Medazepam", atc: "N05BA03", cls: "Long-acting benzodiazepine anxiolytic (prodrug)",
  linked: ["diazepam", "prazepam", "chlordiazepoxide"],
  forms: ["Tablets 10 mg (Rudotel) [EU-SmPC]."],
  moa: "1,4-benzodiazepine with tension-, agitation- and anxiety-relieving effects; a prodrug acting through active metabolites [EU-SmPC].",
  pk: ["Peak 1–2 h; parent half-life about 2 h but active metabolites (e.g. desmethyldiazepam) are long-acting [EU-SmPC]."],
  ind: { adult: ["Symptomatic treatment of acute and chronic tension, agitation and anxiety [EU-SmPC]."], paed: ["Not recommended — too little experience [EU-SmPC]."] },
  adult: [["Usual", "10–30 mg daily in 2–3 doses or as one evening dose [EU-SmPC]."], ["If needed", "Up to 60 mg daily, weighted to the evening; higher doses only in hospital [EU-SmPC]."], ["Elderly, frail, heart failure, hypotension, brain disease, hepatic or renal impairment", "Prescribe with particular care and lower doses [EU-SmPC]."], ["Duration", "Acute: single doses or a few days; review after 2 weeks; do not exceed 4 weeks; taper after > 1 week [EU-SmPC]."]],
  paed: { tiers: ["Not recommended in children and adolescents [EU-SmPC]."], transition: "Adults.", calcNote: "No child calculator." },
  adj: { renal: "Careful dosing [EU-SmPC].", hepatic: "Caution in severe liver damage (e.g. cholestatic jaundice) [EU-SmPC].", preg: "Only exceptionally, for compelling reasons, not at high doses or for long; neonatal floppy infant and withdrawal [EU-SmPC].", other: "Opioids and CNS depressants; alcohol [EU-SmPC]." },
  tox: { human: "Mild: confusion, somnolence, ataxia, dysarthria; severe: respiratory depression, coma [EU-SmPC].", animal: LD, manage: "Supportive; flumazenil [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to medazepam, other benzodiazepines or sunset yellow (E110); history of dependence; myasthenia gravis [EU-SmPC]."],
  ae: { common: ["Dizziness, headache, ataxia [EU-SmPC]."], serious: ["Respiratory depression (rare) [EU-SmPC]", "Falls in elderly people [EU-SmPC]", "Dependence and withdrawal [EU-SmPC]", "Bradycardia (rare) [EU-SmPC]"] },
  monitor: ["Blood count and liver function in long-term therapy [EU-SmPC].", "Caution: acute poisoning with CNS depressants, ataxia, severe liver damage, sleep apnoea [EU-SmPC]."],
  local: notBT("Diazepam is the NEML benzodiazepine [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "medazepam", indication_id: "adult", label: "Anxiety/tension — 10 mg two to three times daily (adult; usual 10–30 mg/day, max 60 mg/day)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 10, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 30, max_daily: 60, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 10, unit: "mg" }], rounding: "Whole tablet", flags: ["Max 4 weeks", "Elderly: lower doses"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Rudotel 10 mg Tabletten (Germany) — Fachinformation, translated from German", "https://fachinfo.de/pdf/020086", "Dec 2022 (" + FI + ")"), NEML_SRC],
  dose: { tagline: "Long-acting benzodiazepine for anxiety and tension — 10–30 mg a day, at most 4 weeks.",
    cautionTitle: "Opioids",
    caution: "Concomitant use of Rudotel and opioids can lead to sedation, respiratory depression, coma and death. Prescribe together only for patients with no alternative treatment options, at the lowest effective dose and for the shortest possible time; monitor closely for respiratory depression and sedation [EU-SmPC, translated].",
    adult: [{ ind: "Anxiety", text: "10–30 mg/day in 2–3 doses (max 60 mg).", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not recommended." }] }
});

FDB_M("chlorprothixene", {
  inn: "Chlorprothixene (hydrochloride)", atc: "N05AF03", cls: "Low-potency thioxanthene antipsychotic",
  linked: ["flupentixol", "zuclopenthixol", "levomepromazine"],
  forms: ["Film-coated tablets 15 mg, 50 mg, 100 mg (Chlorprothixen-neuraxpharm) [EU-SmPC]."],
  moa: "Thioxanthene antagonist at dopamine D1 and D2 receptors, with sedative effect [EU-SmPC].",
  pk: ["Rapid oral absorption with large variation in plasma levels [EU-SmPC]."],
  ind: { adult: ["Damping psychomotor restlessness and agitation in acute psychosis; manic syndromes [EU-SmPC]."], paed: ["Not recommended under 18; contraindicated under 3 years (15/50 mg) and under 6 years (100 mg) [EU-SmPC]."] },
  adult: [["Mild–moderate restlessness", "15–100 mg daily in 1–3 doses [EU-SmPC]."], ["Severe agitation in psychosis or mania", "Acute 100–400 mg daily (occasionally more); maintenance 30–200 mg [EU-SmPC]."], ["Elderly", "Start 15 mg two to three times daily; maximum 90 mg daily [EU-SmPC]."], ["Setting", "Bed rest above 30 mg single or 90 mg daily at start; > 150 mg daily only in hospital [EU-SmPC]."]],
  paed: { tiers: ["Not recommended under 18 years [EU-SmPC]."], transition: "Adults.", calcNote: "No child calculator." },
  adj: { renal: "Caution [EU-SmPC].", hepatic: "Caution [EU-SmPC].", preg: "Not in pregnancy unless benefit outweighs risk; neonatal EPS and withdrawal after third trimester [EU-SmPC].", other: "Drugs that prolong QT are contraindicated; other antipsychotics avoided; CNS depressants; anticholinergics [EU-SmPC]." },
  tox: { human: "Hypotension or hypertension, tachy- or bradycardia, ventricular arrhythmia, sedation to coma, EPS, seizures [EU-SmPC].", animal: LD, manage: "Symptomatic intensive care; ECG monitoring [EU-SmPC]." },
  contra: ["Hypersensitivity to thioxanthenes; circulatory collapse; clouded consciousness or coma; clinically significant cardiovascular disease (bradycardia < 50, recent MI, uncompensated heart failure, hypertrophy, arrhythmias on class IA/III drugs, history of torsades); untreated hypokalaemia or hypomagnesaemia; congenital or acquired long QT (QTc > 450 ms men, > 470 ms women); QT-prolonging drugs; under 3 years (15/50 mg) or 6 years (100 mg) [EU-SmPC]."],
  ae: { common: ["Sedation, dizziness, dry mouth, orthostatic hypotension, tachycardia [UNVERIFIED-KNOWLEDGE].", "Early dyskinesia and dystonia at higher doses [EU-SmPC]."], serious: ["QT prolongation; stop if QTc > 500 ms [EU-SmPC]", "Neuroleptic malignant syndrome [EU-SmPC]", "Higher mortality in elderly people with dementia [EU-SmPC]", "Blood dyscrasias; priapism; venous thromboembolism [EU-SmPC]"] },
  monitor: ["ECG before and during treatment; electrolytes; correct hypokalaemia before starting [EU-SmPC].", "Caution: hepatic/renal insufficiency, phaeochromocytoma, prolactin-dependent tumours, Parkinson's, epilepsy, glaucoma, urinary retention [EU-SmPC]."],
  local: notBT("Chlorpromazine and haloperidol are NEML antipsychotics [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "chlorprothixene", indication_id: "mild", label: "Mild–moderate agitation — 15–100 mg daily in 1–3 doses (adult; 15 mg three times shown)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 15, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 50, max_daily: 100, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 15, unit: "mg" }], rounding: "Whole tablet", flags: ["ECG first", "Elderly max 90 mg/day"], sources: ["EU-SmPC"] },
    { drug: "chlorprothixene", indication_id: "severe", label: "Severe agitation / mania — 100–400 mg daily (adult, in hospital; 100 mg three times shown)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 100, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 200, max_daily: 400, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 100, unit: "mg" }, { form: "tablet", strength: 50, unit: "mg" }], rounding: "Whole tablet", flags: ["> 150 mg/day only as inpatient", "Stop if QTc > 500 ms"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Chlorprothixen-neuraxpharm 15/50/100 mg Filmtabletten (Germany) — Fachinformation, translated from German", "https://fachinfo.de/pdf/023169", "Jun 2022 (" + FI + ")"), NEML_SRC],
  dose: { tagline: "Sedating low-potency antipsychotic — 15–100 mg a day for agitation, up to 400 mg in hospital for severe psychotic or manic agitation.",
    cautionTitle: "QT prolongation",
    caution: "Like other neuroleptics, chlorprothixene can cause QT prolongation. Persistently prolonged QT intervals can increase the risk of dangerous arrhythmias. Chlorprothixen-neuraxpharm is therefore contraindicated in patients with clinically significant cardiovascular disorders. The dose should be reduced if the QT interval is prolonged, and treatment stopped at a QTc interval > 500 ms [EU-SmPC, translated].",
    adult: [{ ind: "Mild–moderate agitation", text: "15–100 mg/day in 1–3 doses.", calc: ["mild"] }, { ind: "Severe agitation, mania", text: "100–400 mg/day; maintenance 30–200 mg.", calc: ["severe"] }],
    child: [{ ind: "—", text: "Not recommended under 18 years." }] }
});

FDB_M("sertindole", {
  inn: "Sertindole", atc: "N05AE03", cls: "Atypical antipsychotic (indole derivative), restricted use",
  linked: ["risperidone", "olanzapine", "quetiapine"],
  forms: ["Film-coated tablets 4 mg, 12 mg, 16 mg, 20 mg (Serdolect) [EU-SmPC]."],
  moa: "Thought to act through selective inhibition of mesolimbic dopaminergic neurons; dopamine D2, serotonin 5-HT2 and alpha-1 antagonist [EU-SmPC].",
  pk: ["Hepatic metabolism (CYP2D6, CYP3A); terminal half-life about 3 days [EU-SmPC].", "Not removed by haemodialysis [EU-SmPC]."],
  ind: { adult: ["Schizophrenia, only in patients intolerant of at least one other antipsychotic; not for rapid relief in acutely disturbed patients [EU-SmPC]."], paed: ["Not recommended — no data [EU-SmPC]."] },
  adult: [["Start", "4 mg once daily for everyone [EU-SmPC]."], ["Titrate", "Increase by 4 mg every 4–5 days to 12–20 mg once daily [EU-SmPC]."], ["Maximum", "20 mg daily; 24 mg only exceptionally [EU-SmPC]."], ["Restart", "After a break > 1 week, re-titrate from 4 mg with a new ECG [EU-SmPC]."]],
  paed: { tiers: ["Not recommended [EU-SmPC]."], transition: "Adults.", calcNote: "No child calculator." },
  adj: { renal: "Usual dose [EU-SmPC].", hepatic: "Mild–moderate: slower titration and lower maintenance dose; severe: contraindicated [EU-SmPC].", preg: "Not established; avoid unless clearly needed [NEP].", other: "Contraindicated with QT-prolonging drugs (class Ia/III antiarrhythmics, thioridazine, some macrolides, quinolones, antihistamines, cisapride, lithium) and CYP3A inhibitors (azoles, clarithromycin, erythromycin, HIV protease inhibitors, diltiazem, verapamil, cimetidine) [EU-SmPC]." },
  tox: { human: "Limited experience; deaths have occurred; QT prolongation and torsades [EU-SmPC].", animal: LD, manage: "Continuous ECG monitoring; supportive [EU-SmPC]." },
  contra: ["Hypersensitivity; untreated hypokalaemia or hypomagnesaemia; clinically relevant cardiovascular disease, decompensated heart failure, hypertrophy, arrhythmia, bradycardia < 50/min; congenital long QT or family history; QTc > 450 ms (men) or > 470 ms (women); QT-prolonging drugs; CYP3A inhibitors; severe hepatic impairment [EU-SmPC]."],
  ae: { common: ["Rhinitis or nasal congestion, reduced ejaculatory volume, dizziness, dry mouth, orthostatic hypotension, weight gain, peripheral oedema, dyspnoea, paraesthesia [EU-SmPC]."], serious: ["QT prolongation, torsades de pointes, sudden death [EU-SmPC]", "Stroke risk in elderly people with dementia [EU-SmPC]", "Venous thromboembolism; seizures [EU-SmPC]"] },
  monitor: ["ECG at baseline, at steady state (about 3 weeks) or on reaching 16 mg, at 3 months, then every 3 months; before and after each dose increase or interacting co-medication; stop if QTc > 500 ms [EU-SmPC].", "Potassium and magnesium before start and with vomiting, diarrhoea or diuretics [EU-SmPC].", "BP during titration [EU-SmPC]."],
  local: notBT("Risperidone and olanzapine are commonly used alternatives [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "sertindole", indication_id: "adult", label: "Schizophrenia — start 4 mg once daily, +4 mg every 4–5 days to 12–20 mg (adult)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 4, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 24, max_daily: 24, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 4, unit: "mg" }, { form: "tablet", strength: 12, unit: "mg" }, { form: "tablet", strength: 16, unit: "mg" }, { form: "tablet", strength: 20, unit: "mg" }], rounding: "Whole tablet", flags: ["ECG before and during", "Only after another antipsychotic failed"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Serdolect 4/12/16/20 mg Filmtabletten (Germany) — Fachinformation, translated from German", "https://fachinfo.de/pdf/009712", "Jan 2026 (" + FI + ")"), NEML_SRC],
  dose: { tagline: "Second-line antipsychotic with strong QT effect — start 4 mg, rise 4 mg every 4–5 days to 12–20 mg, with ECG monitoring.",
    cautionTitle: "QT prolongation — restricted use",
    caution: "Clinical studies have shown that sertindole prolongs the QT interval to a greater extent than some other antipsychotics. Sertindole should therefore only be used in patients who have not tolerated at least one other antipsychotic. ECG monitoring is required before and during treatment [EU-SmPC, translated].",
    adult: [{ ind: "Schizophrenia", text: "4 mg → +4 mg q4–5 days → 12–20 mg OD (max 24).", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not recommended." }] }
});

})();
/* Brands — not yet checked for this batch; left empty */
(function(){ const B = {};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
