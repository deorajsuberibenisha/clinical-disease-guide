/* Clinical Disease Guide — Drug monograph database, batch CU-104 (13 Dec 2026): see FDB_M records below — current FDA labels (DailyMed set IDs).
   Sources: current FDA labels (DailyMed set IDs) — fixed-dose combination products; shown in the A–Z via fdbExtra.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-104 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const UK = (t, id, rev) => ["UK-SmPC", t + " — SmPC, revised " + rev + " (electronic medicines compendium)", "https://www.medicines.org.uk/emc/product/" + id + "/smpc"];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const EMA = (t, slug, rev) => ["EMA", t + " — EU SmPC (EPAR product information), " + rev + " (European Medicines Agency)", "https://www.ema.europa.eu/en/medicines/human/EPAR/" + slug];
const TB = ["WHO-TB", "WHO consolidated operational handbook on tuberculosis, Module 4: treatment and care — WHO, April 2025", "https://iris.who.int/handle/10665/381095"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const FDA = (t, setid, eff) => ["FDA", t + " — label effective " + eff + " (DailyMed)", CU_DM(setid)];
const NEO = pop(0, 1, null, null);
const DISC = "Discontinued in the US — last FDA label shown; check local availability.";
const ONC = "High-alert — antineoplastic agents are on the ISMP list of high-alert medications [ISMP]";
const RADIO = "Radiopharmaceutical — trained staff and radiation safety";
const HC = (t, pdf, rev) => ["HC-PM", t + " — Product Monograph, " + rev + " (Health Canada Drug Product Database)", pdf];

const OPI = "High-alert — opioids are on the ISMP list of high-alert medications [ISMP]";
const INS = "High-alert — insulin is on the ISMP list of high-alert medications [ISMP]";
const COMBO = "Fixed-dose combination — see the single-ingredient monographs for full detail of each component.";

FDB_M("levodopa-carbidopa-entacapone", {
  inn: "Levodopa + carbidopa + entacapone", atc: "N04BA03", cls: "Dopamine precursor + decarboxylase inhibitor + COMT inhibitor", risk: "Standard",
  linked: ["levodopa-carbidopa", "entacapone", "levodopa"],
  forms: ["Tablets carbidopa/levodopa (1:4) with entacapone 200 mg: 12.5/50, 18.75/75, 25/100, 31.25/125, 37.5/150, 50/200 mg levodopa strengths [FDA]."],
  moa: "Entacapone (peripheral COMT inhibition) prolongs levodopa effect [FDA].",
  pk: ["One tablet per dosing interval [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Parkinson's disease: substitute for the same separate components, or replace carbidopa/levodopa in patients with end-of-dose wearing-off [FDA]."], paed: ["Not established [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Substitution", "Use the strength matching the current carbidopa/levodopa dose with entacapone 200 mg per dose [FDA]."], ["Maximum", "8 tablets/day (entacapone 1,600 mg) for most strengths; 6 tablets/day for the 50/200 mg strength [UNVERIFIED-KNOWLEDGE]."], ["Before starting", "Check vitamin B6 [FDA]."]],
  paed: { tiers: ["Not established [UNVERIFIED-KNOWLEDGE]."], transition: "Adults.", calcNote: "Tablet strengths; no calculator." },
  adj: { hepatic: "Use with care in hepatic impairment or biliary obstruction [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Agitation, dyskinesia [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Non-selective MAO inhibitors (stop ≥ 2 weeks before) [FDA].", "Narrow-angle glaucoma [FDA]."],
  ae: { common: ["Dyskinesia, hyperkinesia, diarrhoea, nausea, abdominal pain, vomiting, dry mouth, urine discoloration [FDA]."], serious: ["Hallucinations; impulse-control disorders; sleep attacks [FDA]", "Orthostatic hypotension; withdrawal-emergent hyperpyrexia [FDA]"] },
  monitor: ["Motor response, dyskinesia, BP [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Carbidopa, levodopa and entacapone tablets (generic of STALEVO) — Rising", "2f8e82d7-6baf-456a-b8c3-4fda6e317902", "2026-04-08"), NEML_SRC],
  dose: { tagline: "Carbidopa/levodopa + entacapone — one tablet per dose replacing the separate components; for wearing-off.",
    adult: [{ ind: "Parkinson's disease", text: "Strength matched to current levodopa dose." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("olanzapine-fluoxetine", {
  inn: "Olanzapine + fluoxetine", atc: "N05AH53", cls: "Atypical antipsychotic + SSRI (fixed-dose combination)", risk: "Standard",
  linked: ["olanzapine", "fluoxetine"],
  forms: ["Capsules (olanzapine/fluoxetine) 3/25, 6/25, 6/50, 12/25, 12/50 mg [FDA]."],
  moa: "D2/5-HT2A antagonism plus serotonin reuptake inhibition [FDA].",
  pk: ["Once daily in the evening [FDA]."],
  ind: { adult: ["Acute depressive episodes in bipolar I disorder [FDA].", "Treatment-resistant depression (no response to 2 adequate antidepressant trials) [FDA]."], paed: ["Bipolar I depression, 10–17 years [FDA]."] },
  adult: [["Starting", "6/25 mg once daily in the evening [FDA]."], ["Maximum", "12/50 mg once daily [FDA]."], ["Hypotension risk, hepatic impairment, slow metabolism", "Start 3/25 to 6/25 mg; escalate cautiously [FDA]."]],
  paed: { tiers: ["10–17 years (bipolar depression): start 3/25 mg once daily; max 12/50 mg [FDA]."], transition: "Adult start from 18 years.", calcNote: "Capsule strengths; no calculator." },
  adj: { hepatic: "Lower start [FDA]." },
  tox: { human: "Sedation, tachycardia, seizures, QT prolongation [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive; ECG [UNVERIFIED-KNOWLEDGE]." },
  contra: ["MAOIs for psychiatric use within 14 days before or 5 weeks after [FDA].", "Pimozide or thioridazine [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Sedation, weight gain, increased appetite, dry mouth, fatigue, oedema, tremor, poor attention, blurred vision (adults) [FDA]."], serious: ["Suicidal thoughts in young people [FDA]", "Increased mortality in elderly with dementia psychosis [FDA]", "Hyperglycaemia, dyslipidaemia; serotonin syndrome; NMS; DRESS [FDA]"] },
  monitor: ["Glucose, lipids, weight, mood/suicidality [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Olanzapine and fluoxetine capsules (generic of SYMBYAX) — Teva", "3c28cf18-01a3-468a-ab3e-8aa82f918251", "2026-03-31"), NEML_SRC],
  dose: { tagline: "Olanzapine + fluoxetine — 6/25 mg each evening, max 12/50 mg; bipolar depression and treatment-resistant depression.",
    boxedTitle: "Suicidal thoughts and behaviours; increased mortality in elderly patients with dementia-related psychosis", boxed: "Suicidal Thoughts and Behaviors — Antidepressants increased the risk of suicidal thoughts and behavior in children, adolescents, and young adults in short-term studies. These studies did not show an increase in the risk of suicidal thoughts and behavior with antidepressant use in patients over age 24; there was a reduction in risk with antidepressant use in patients aged 65 and older. In patients of all ages who are started on antidepressant therapy, monitor closely for worsening and emergence of suicidal thoughts and behaviors. Advise families and caregivers of the need for close observation and communication with the healthcare provider. Olanzapine and fluoxetine capsules are not approved for use in children less than 10 years of age. Increased Mortality in Elderly Patients with Dementia-Related Psychosis — Elderly patients with dementia-related psychosis treated with antipsychotic drugs are at an increased risk of death. Olanzapine and fluoxetine capsules are not approved for the treatment of patients with dementia-related psychosis. [FDA]",
    adult: [{ ind: "Bipolar I depression / TRD", text: "6/25 mg nightly → max 12/50 mg." }],
    child: [{ ind: "Bipolar depression 10–17 y", text: "3/25 mg nightly → max 12/50 mg." }] }
});

FDB_M("perphenazine-amitriptyline", {
  inn: "Perphenazine + amitriptyline", atc: "N06CA01", cls: "Phenothiazine antipsychotic + tricyclic antidepressant", risk: "Standard",
  linked: ["perphenazine", "amitriptyline", "chlordiazepoxide-amitriptyline"],
  forms: ["Tablets (perphenazine/amitriptyline) 2/10, 2/25, 4/10, 4/25, 4/50 mg [FDA]."],
  moa: "D2 antagonism plus noradrenaline/serotonin reuptake inhibition [UNVERIFIED-KNOWLEDGE].",
  pk: ["Divided doses [FDA]."],
  ind: { adult: ["Moderate–severe anxiety/agitation with depressed mood; depression with severe anxiety; depression and anxiety with chronic physical disease; depression with schizophrenia [FDA]."], paed: ["Not recommended in children [FDA]."] },
  adult: [["Anxiety with depression", "2/25 or 4/25 mg 3–4 times daily, or 4/50 mg twice daily [FDA]."], ["Schizophrenia with depression", "4/25 mg combination recommended initially [FDA]."], ["Maximum", "Perphenazine 16 mg and amitriptyline 200 mg daily [FDA]."]],
  paed: { tiers: ["Not recommended [FDA]."], transition: "Adults.", calcNote: "Tablets; no calculator." },
  adj: { other: "Elderly: lower doses [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "TCA toxicity: arrhythmia, seizures, coma, anticholinergic syndrome [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "ECG; sodium bicarbonate for QRS widening; supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["CNS depression from drugs [FDA].", "Bone marrow depression [FDA].", "Hypersensitivity to phenothiazines or amitriptyline [FDA].", "MAOIs; recovery phase after MI [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Drowsiness, dry mouth, constipation, blurred vision, dizziness [UNVERIFIED-KNOWLEDGE]."], serious: ["Tardive dyskinesia; NMS [FDA]", "Arrhythmia; seizures; agranulocytosis [FDA]", "Suicidality; increased mortality in dementia [FDA]"] },
  monitor: ["Mood, movement disorders, ECG in cardiac disease [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Perphenazine and amitriptyline hydrochloride tablets — Mylan", "e2937445-c015-c9a5-52f8-a2959da97290", "2025-08-30"), NEML_SRC],
  dose: { tagline: "Perphenazine + amitriptyline — 2/25 or 4/25 mg 3–4 times daily (max 16/200 mg/day) for anxiety with depression.",
    boxedTitle: "Increased mortality in elderly patients with dementia-related psychosis; suicidality", boxed: "Increased Mortality in Elderly Patients with Dementia-Related Psychosis Elderly patients with dementia-related psychosis treated with antipsychotic drugs are at an increased risk of death. Analyses of seventeen placebo-controlled trials (modal duration of 10 weeks), largely in patients taking atypical antipsychotic drugs, revealed a risk of death in drug-treated patients of between 1.6 to 1.7 times the risk of death in placebo-treated patients. Over the course of a typical 10-week controlled trial, the rate of death in drug-treated patients was about 4.5%, compared to a rate of about 2.6% in the placebo group. Although the causes of death were varied, most of the deaths appeared to be either cardiovascular (e.g., heart failure, sudden death) or infectious (e.g., pneumonia) in nature. Observational studies suggest that, similar to atypical antipsychotic drugs, treatment with conventional antipsychotic drugs may increase mortality. The extent to which the findings of increased mortality in observational studies may be attributed to the antipsychotic drug as opposed to some characteristic(s) of the patients is not clear. Perphenazine and amitriptyline hydrochloride is not approved for the treatment of patients with dementia-related psychosis. Suicidality and Antidepressant Drugs Antidepressants increased the risk compared to placebo of suicidal thinking and behavior (suicidality) in children, adolescents and young adults in short-term studies of major depressive disorder (MDD) and other psychiatric disorders. Anyone considering the use of perphenazine and amitriptyline or any other antidepressant in a child, adolescent, or young adult must balance this risk with the clinical need. Short-term studies did not show an increase in the risk of suicidality with antidepressants compared to placebo in adults beyond age 24; there was a reduction in risk with antidepressants compared to placebo in adults aged 65 and older. Depression and certain other psychiatric disorders are themselves associated with increases in the risk of suicide. Patients of all ages who are started on antidepressant therapy should be monitored appropriately and observed closely for clinical worsening, suicidality, or unusual changes in behavior. Families and caregivers should be advised of the need for close observation and communication with the prescriber. Perphenazine and amitriptyline hydrochloride is not approved for use in pediatric patients. [FDA]",
    adult: [{ ind: "Anxiety/agitation with depression", text: "2/25–4/25 mg TDS–QDS; max 16/200 mg/day." }],
    child: [{ ind: "—", text: "Not recommended." }] }
});

FDB_M("chlordiazepoxide-amitriptyline", {
  inn: "Chlordiazepoxide + amitriptyline", atc: "N06CA01", cls: "Benzodiazepine + tricyclic antidepressant", risk: "Standard",
  linked: ["chlordiazepoxide", "amitriptyline", "perphenazine-amitriptyline"],
  forms: ["Tablets (chlordiazepoxide/amitriptyline) 5/12.5, 10/25 mg [FDA]."],
  moa: "GABA-A potentiation plus TCA reuptake inhibition [UNVERIFIED-KNOWLEDGE].",
  pk: ["Divided doses, larger portion at bedtime [FDA]."],
  ind: { adult: ["Moderate–severe depression with moderate–severe anxiety [FDA]."], paed: ["Not recommended < 12 years [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["10/25 mg tablets", "Initially 3–4 tablets daily in divided doses; up to 6 daily if needed [FDA]."], ["5/12.5 mg tablets", "3–4 tablets daily for patients who do not tolerate higher doses [UNVERIFIED-KNOWLEDGE]."], ["Maintenance", "Smallest effective dose; may be single bedtime dose [FDA]."]],
  paed: { tiers: ["Not recommended [UNVERIFIED-KNOWLEDGE]."], transition: "Adults.", calcNote: "Tablets; no calculator." },
  adj: { other: "Elderly: lower doses [FDA]." },
  tox: { human: "TCA toxicity plus benzodiazepine sedation [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "ECG; bicarbonate for QRS widening; flumazenil not advised (seizure risk) [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to benzodiazepines or TCAs [FDA].", "MAO inhibitors [FDA].", "Acute recovery after MI [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Drowsiness, dry mouth, constipation, blurred vision, dizziness, bloating [FDA]."], serious: ["Respiratory depression with opioids [FDA]", "Dependence and withdrawal; abuse [FDA]", "Suicidality; arrhythmia [FDA]"] },
  monitor: ["Mood, sedation, dependence; ECG in cardiac disease [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Chlordiazepoxide and amitriptyline hydrochloride tablets (generic of LIMBITROL) — Mylan", "66a756f2-ac77-451c-a19a-08896d73b15c", "2026-03-15"), NEML_SRC],
  dose: { tagline: "Chlordiazepoxide + amitriptyline — 10/25 mg 3–4 tablets daily (up to 6) for depression with anxiety; benzodiazepine warnings.",
    boxedTitle: "Risks with opioids; abuse, misuse and addiction; dependence and withdrawal; suicidal thoughts", boxed: "Concomitant use of benzodiazepines and opioids may result in profound sedation, respiratory depression, coma, and death. Reserve concomitant prescribing of these drugs for patients for whom alternative treatment options are inadequate. Limit dosages and durations to the minimum required. Follow patients for signs and symptoms of respiratory depression and sedation. • The use of benzodiazepines, including chlordiazepoxide and amitriptyline hydrochloride tablets, exposes users to risks of abuse, misuse, and addiction, which can lead to overdose or death. Abuse and misuse of benzodiazepines commonly involve concomitant use of other medications, alcohol, and/or illicit substances, which is associated with an increased frequency of serious adverse outcomes. Before prescribing chlordiazepoxide and amitriptyline hydrochloride tablets and throughout treatment, assess each patient’s risk for abuse, misuse, and addiction. • The continued use of benzodiazepines, including chlordiazepoxide and amitriptyline hydrochloride tablets, may lead to clinically significant physical dependence. The risks of dependence and withdrawal increase with longer treatment duration and higher daily dose. Abrupt discontinuation or rapid dosage reduction of chlordiazepoxide and amitriptyline hydrochloride tablets after continued use may precipitate acute withdrawal reactions, which can be life-threatening. To reduce the risk of withdrawal reactions, use a gradual taper to discontinue chlordiazepoxide and amitriptyline hydrochloride tablets or reduce the dosage. • Antidepressants increased the risk of suicidal thoughts and behaviors in pediatric and young adult patients in short-term studies. Closely monitor all antidepressant-treated patients for clinical worsening, and for emergence of suicidal thoughts and behaviors. Chlordiazepoxide and amitriptyline hydrochloride tablets are not approved for use in pediatric patients. [FDA]",
    adult: [{ ind: "Depression with anxiety", text: "10/25 mg 3–4 tablets/day (max 6)." }],
    child: [{ ind: "—", text: "Not recommended." }] }
});

FDB_M("chlordiazepoxide-clidinium", {
  inn: "Chlordiazepoxide + clidinium bromide", atc: "A03CA02", cls: "Benzodiazepine + antimuscarinic", risk: "Standard",
  linked: ["chlordiazepoxide", "dicycloverine"],
  forms: ["Capsules 5 mg chlordiazepoxide / 2.5 mg clidinium [FDA]."],
  moa: "Anxiolysis plus antispasmodic antimuscarinic action [UNVERIFIED-KNOWLEDGE].",
  pk: ["Before meals and at bedtime [FDA]."],
  ind: { adult: ["Emotional and somatic factors in GI disorders; adjunct in peptic ulcer, irritable bowel syndrome and acute enterocolitis [FDA]."], paed: ["Not established [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Usual", "1–2 capsules 3–4 times daily before meals and at bedtime [FDA]."], ["Elderly", "Start ≤ 2 capsules daily; increase gradually [UNVERIFIED-KNOWLEDGE]."]],
  paed: { tiers: ["Not established [UNVERIFIED-KNOWLEDGE]."], transition: "Adults.", calcNote: "Capsules; no calculator." },
  adj: { other: "Elderly: smallest effective dose (ataxia, oversedation, confusion) [FDA]." },
  tox: { human: "Sedation, anticholinergic toxicity [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Glaucoma [FDA].", "Prostatic hypertrophy, bladder-neck obstruction [FDA].", "Hypersensitivity to either component [FDA]."],
  ae: { common: ["Drowsiness, ataxia, confusion, dry mouth, blurred vision, constipation, urinary hesitancy [UNVERIFIED-KNOWLEDGE]."], serious: ["Respiratory depression with opioids [FDA]", "Dependence and withdrawal [FDA]"] },
  monitor: ["Sedation, dependence, urinary retention [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Chlordiazepoxide HCl and clidinium bromide capsules (generic of LIBRAX) — Chartwell", "a0d735c2-e7a9-4843-a78d-203c9598682d", "2025-12-10"), NEML_SRC],
  dose: { tagline: "Chlordiazepoxide + clidinium — 1–2 capsules before meals and at bedtime for functional GI disorders.",
    boxedTitle: "Risks from concomitant use with opioids", boxed: "Concomitant use of benzodiazepines and opioids may result in profound sedation, respiratory depression, coma, and death. Reserve concomitant prescribing of these drugs for use in patients for whom alternative treatment options are inadequate. Limit dosages and durations to the minimum required. Follow patients for signs and symptoms of respiratory depression and sedation. [FDA]",
    adult: [{ ind: "IBS / functional GI disorder", text: "1–2 capsules TDS–QDS." }],
    child: [{ ind: "—", text: "Not established." }] }
});

/*NEXT*/
})();
