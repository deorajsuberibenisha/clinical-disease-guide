/* Clinical Disease Guide — Drug monograph database, batch CU-48 (10 Dec 2026): thioridazine, tolcapone, methazolamide, phentermine, carbidopa.
   US FDA labels (DailyMed).
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-48 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });

FDB_M("thioridazine", {
  inn: "Thioridazine", atc: "N05AC02", cls: "Phenothiazine antipsychotic (piperidine)", risk: "Standard",
  linked: ["chlorpromazine", "haloperidol"],
  forms: ["Tablets 10, 25, 50, 100 mg [FDA]."],
  moa: "Dopamine D2 blockade [UNVERIFIED-KNOWLEDGE].",
  pk: ["CYP2D6 metabolism — inhibitors raise levels and QT risk [FDA]."],
  ind: { adult: ["Schizophrenia not responding to at least two other antipsychotics [FDA]."], paed: ["Refractory schizophrenia in children [FDA]."] },
  adult: [["Schizophrenia", "Start 50–100 mg three times daily; increase gradually to max 800 mg/day; maintenance 200–800 mg/day in 2–4 doses [FDA]."]],
  paed: { tiers: ["Start 0.5 mg/kg/day in divided doses; max 3 mg/kg/day [FDA]."], transition: "Adult dosing in adults.", calcNote: "Adult fixed; child text only." },
  adj: { other: "Avoid QT-prolonging drugs and CYP2D6 inhibitors [FDA]." },
  tox: { human: "Cardiac toxicity — arrhythmias, QT/PR prolongation, hypotension, shock; delayed effects [FDA].", animal: LD, manage: "Frequent ECG and vital signs; observe several days [FDA]." },
  contra: ["Other QT-prolonging drugs; congenital long QT; history of arrhythmias [FDA].", "CYP2D6 inhibitors (fluoxetine, paroxetine), fluvoxamine, propranolol, pindolol; known poor CYP2D6 metabolisers [FDA].", "Severe CNS depression or coma; extreme hypertensive or hypotensive heart disease [FDA]."],
  ae: { common: ["Sedation, dry mouth, orthostatic hypotension [UNVERIFIED-KNOWLEDGE]."], serious: ["QT prolongation, torsade de pointes, sudden death [FDA]", "Increased death in elderly with dementia [FDA]", "Pigmentary retinopathy at high doses [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Baseline ECG and potassium [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Haloperidol or chlorpromazine per NEML."),
  calc: [
    { drug: "thioridazine", indication_id: "adult", label: "Schizophrenia (refractory) — start 50–100 mg three times daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 50, value_max: 100, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_daily: 800, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 50, unit: "mg", whole: true }], rounding: "Whole tablets",
      flags: ["Max 800 mg/day", "ECG first", "Only after 2 failed antipsychotics"], sources: ["FDA"] }
  ],
  sources: [["Harriet Lane", "The Harriet Lane Handbook, 23rd ed. (Johns Hopkins Hospital; Elsevier 2023) — Chapter 30 Formulary and Chapter 31 Drugs in Kidney Failure; children's doses checked Dec 2026", ""], ["FDA", "Thioridazine hydrochloride tablets — US prescribing information, label 2026-08-12", CU_DM("56b3f4c2-52af-4947-b225-6808ae9f26f5")], NEML_SRC],
  dose: { tagline: "Last-line phenothiazine for refractory schizophrenia — 50–100 mg TDS, max 800 mg/day; dangerous QT prolongation.",
    boxedTitle: "QT prolongation; increased mortality in elderly patients with dementia-related psychosis",
    boxed: "Thioridazine has been shown to prolong the QTc interval in a dose related manner, and drugs with this potential, including thioridazine, have been associated with Torsades de pointes type arrhythmias and sudden death. Due to its potential for significant, possibly life threatening, proarrhythmic effects, thioridazine should be reserved for use in the treatment of schizophrenic patients who fail to show an acceptable response to adequate courses of treatment with other antipsychotic drugs, either because of insufficient effectiveness or the inability to achieve an effective dose due to intolerable adverse effects from those drugs. Increased Mortality in Elderly Patients with Dementia-Related Psychosis Elderly patients with dementia-related psychosis treated with antipsychotic drugs are at an increased risk of death. Analyses of seventeen placebo-controlled trials (modal duration of 10 weeks), largely in patients taking atypical antipsychotic drugs, revealed a risk of death in drug-treated patients of between 1.6 to 1.7 times the risk of death in placebo-treated patients. Over the course of a typical 10-week controlled trial, the rate of death in drug-treated patients was about 4.5%, compared to a rate of about 2.6% in the placebo group. Although the causes of death were varied, most of the deaths appeared to be either cardiovascular (e.g., heart failure, sudden death) or infectious (e.g., pneumonia) in nature. Observational studies suggest that, similar to atypical antipsychotic drugs, treatment with conventional antipsychotic drugs may increase mortality. The extent to which the findings of increased mortality in observational studies may be attributed to the antipsychotic drug as opposed to some characteristic(s) of the patients is not clear. Thioridazine hydrochloride is not approved for the treatment of patients with dementia-related psychosis. [FDA]",
    adult: [{ ind: "Schizophrenia", text: "50–100 mg TDS; max 800 mg/day.", calc: ["adult"] }],
    child: [{ ind: "Refractory schizophrenia", text: "0.5 → max 3 mg/kg/day divided." }] }
});

FDB_M("tolcapone", {
  inn: "Tolcapone", atc: "N04BX01", cls: "COMT inhibitor (antiparkinson)", risk: "Standard",
  linked: ["entacapone", "levodopa"],
  forms: ["Tablets 100 mg (Tasmar) [FDA]."],
  moa: "Inhibits catechol-O-methyltransferase, prolonging levodopa action [UNVERIFIED-KNOWLEDGE].",
  pk: ["First dose with the first levodopa/carbidopa dose, then about 6 and 12 h later [FDA]."],
  ind: { adult: ["Adjunct to levodopa/carbidopa in Parkinson's disease with fluctuations not controlled by other adjuncts [FDA]."], paed: ["Not indicated [NEP]."] },
  adult: [["Parkinson's", "100 mg three times daily; 200 mg three times daily only if extra benefit justifies the risk [FDA]."], ["Stop", "If no substantial benefit within 3 weeks [FDA]."], ["Levodopa", "Many patients need a lower levodopa dose [FDA]."]],
  paed: { tiers: ["Not indicated [NEP]."], transition: "Adults.", calcNote: "Fixed." },
  adj: { hepatic: "Contraindicated in liver disease [FDA]." },
  tox: { human: "800 mg TDS: nausea, vomiting, dizziness [FDA].", animal: "Lethal plasma level in animals > 100 micrograms/mL [FDA].", manage: "Hospital supportive care; dialysis unlikely to help [FDA]." },
  contra: ["Liver disease [FDA].", "Previous tolcapone-induced liver injury [FDA].", "History of non-traumatic rhabdomyolysis or hyperpyrexia with confusion [FDA]."],
  ae: { common: ["Dyskinesia, nausea, sleep disorder, diarrhoea, urine discolouration [UNVERIFIED-KNOWLEDGE]."], serious: ["Fatal fulminant liver failure [FDA]", "Rhabdomyolysis [FDA]"] },
  monitor: ["ALT/AST at baseline and every 2–4 weeks for 6 months, then periodically [FDA]."],
  local: notBT("Levodopa/carbidopa per NEML."),
  calc: [
    { drug: "tolcapone", indication_id: "adult", label: "Parkinson's (with levodopa) — 100 mg three times daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 100, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 200, max_daily: 600, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 100, unit: "mg", whole: true }], rounding: "1 tablet",
      flags: ["Stop if no benefit in 3 weeks", "LFTs every 2–4 weeks × 6 months", "Stop if ALT/AST > 2× ULN"], sources: ["FDA"] }
  ],
  sources: [["FDA", "TASMAR (tolcapone) tablets — US prescribing information, label 2020-10-02", CU_DM("a0e47a9d-78e7-4523-983a-aa259f221736")], NEML_SRC],
  dose: { tagline: "COMT inhibitor add-on to levodopa — 100 mg TDS; risk of fatal liver failure, so LFT monitoring is mandatory.",
    boxedTitle: "Fulminant liver failure",
    boxed: "Because of the risk of potentially fatal, acute fulminant liver failure, TASMAR (tolcapone) should ordinarily be used in patients with Parkinson's disease on l-dopa/carbidopa who are experiencing symptom fluctuations and are not responding satisfactorily to or are not appropriate candidates for other adjunctive therapies. Because of the risk of liver injury and because TASMAR, when it is effective, provides an observable symptomatic benefit, the patient who fails to show substantial clinical benefit within 3 weeks of initiation of treatment, should be withdrawn from TASMAR. TASMAR therapy should not be initiated if the patient exhibits clinical evidence of liver disease or two SGPT/ALT or SGOT/AST values greater than the upper limit of normal. Patients with severe dyskinesia or dystonia should be treated with caution. PATIENTS WHO DEVELOP EVIDENCE OF HEPATOCELLULAR INJURY WHILE ON TASMAR AND ARE WITHDRAWN FROM THE DRUG FOR ANY REASON MAY BE AT INCREASED RISK FOR LIVER INJURY IF TASMAR IS REINTRODUCED. ACCORDINGLY, SUCH PATIENTS SHOULD NOT ORDINARILY BE CONSIDERED FOR RETREATMENT. Cases of severe hepatocellular injury, including fulminant liver failure resulting in death, have been reported in postmarketing use. As of May 2005, three cases of fatal fulminant hepatic failure have been reported from more than 40,000 patient years of worldwide use. This incidence may be 10- to 100-fold higher than the background incidence in the general population. Underreporting of cases may lead to significant underestimation of the increased risk associated with the use of TASMAR. All three cases were reported within the first six months of initiation of treatment with TASMAR. Analysis of the laboratory monitoring data in over 3,400 TASMAR-treated patients participating in clinical trials indicated that increases in SGPT/ALT or SGOT/AST, when present, generally occurred within the first 6 months of treatment with TASMAR. A prescriber who elects to use TASMAR in face of the increased risk of liver injury is strongly advised to monitor patients for evidence of emergent liver injury. Patients should be advised of the need for self-monitoring for both the classical signs of liver disease (e.g., clay colored stools, jaundice) and the nonspecific ones (e.g., fatigue, loss of appetite, lethargy). Although a program of periodic laboratory monitoring for evidence of hepatocellular injury is recommended, it is not clear that periodic monitoring of liver enzymes will prevent the occurrence of fulminant liver failure. However, it is generally believed that early detection of drug-induced hepatic injury along with immediate withdrawal of the suspect drug enhances the likelihood for recovery. Accordingly, the following liver monitoring program is recommended. Before starting treatment with TASMAR, the physician should conduct appropriate tests to exclude the presence of liver disease. In patients determined to be appropriate candidates for treatment with TASMAR, serum glutamic-pyruvic transaminase (SGPT/ALT) and serum glutamic-oxaloacetic transaminase (SGOT/AST) levels should be determined at baseline and periodically (i.e., every 2 to 4 weeks) for the first 6 months of therapy. After the first six months, periodic monitoring is recommended at intervals deemed clinically relevant. Although more frequent monitoring increases the chances of early detection, the precise schedule for monitoring is a matter of clinical judgment. If the dose is increased to 200 mg tid, liver enzyme monitoring should take place before increasing the dose and then be conducted every 2 to 4 weeks for the following 6 months of therapy. After six months, periodic monitoring is recommended at intervals deemed clinically relevant. TASMAR should be discontinued if SGPT/ALT or SGOT/AST levels exceed 2 times the upper limit of normal or if clinical signs and symptoms suggest the onset of hepatic dysfunction (persistent nausea, fatigue, lethargy, anorexia, jaundice, dark urine, pruritus, and right upper quadrant tenderness). [FDA]",
    adult: [{ ind: "Parkinson's", text: "100 mg TDS.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not indicated." }] }
});

FDB_M("methazolamide", {
  inn: "Methazolamide", atc: "S01EC05", cls: "Oral carbonic anhydrase inhibitor", risk: "Standard",
  linked: ["acetazolamide", "timolol", "dorzolamide"],
  forms: ["Tablets 50 mg [FDA].", "25 mg tablets elsewhere [UNVERIFIED-KNOWLEDGE]."],
  moa: "Inhibits carbonic anhydrase, reducing aqueous humour production [UNVERIFIED-KNOWLEDGE].",
  pk: ["Oral [FDA]."],
  ind: { adult: ["Open-angle and secondary glaucoma; before surgery in acute angle-closure glaucoma [FDA]."], paed: ["Not established [NEP]."] },
  adult: [["Glaucoma", "50–100 mg two or three times daily, with miotics or osmotic agents as needed [FDA]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "Adults.", calcNote: "Fixed." },
  adj: { renal: "Contraindicated in marked kidney disease [FDA].", hepatic: "Contraindicated in marked liver disease; may precipitate encephalopathy in cirrhosis [FDA]." },
  tox: { human: "No human overdose reported; expect electrolyte imbalance, acidosis, CNS effects [FDA].", animal: "Animal data suggest high doses are non-toxic [FDA].", manage: "Supportive; monitor potassium and pH [FDA]." },
  contra: ["Low sodium or potassium; hyperchloraemic acidosis [FDA].", "Marked kidney or liver disease; adrenal failure [FDA].", "Long-term use in angle-closure glaucoma [FDA]."],
  ae: { common: ["Paraesthesia, fatigue, taste change, anorexia [UNVERIFIED-KNOWLEDGE]."], serious: ["Sulfonamide reactions — SJS/TEN, hepatic necrosis, agranulocytosis, aplastic anaemia [FDA]", "Toxicity with high-dose aspirin [FDA]"] },
  monitor: ["Electrolytes; blood count [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Acetazolamide 250 mg per NEML."),
  calc: [
    { drug: "methazolamide", indication_id: "adult", label: "Glaucoma — 50–100 mg two or three times daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 50, value_max: 100, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 100, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 50, unit: "mg", whole: true }], rounding: "Whole tablets",
      flags: ["Label allows twice or three times daily", "Contraindicated in marked kidney or liver disease", "Sulfonamide allergy"], sources: ["FDA"] }
  ],
  sources: [["FDA", "Methazolamide tablets — US prescribing information, label 2026-03-27", CU_DM("1698aa2d-a962-4bcc-8646-4fff532b645b")], NEML_SRC],
  dose: { tagline: "Oral carbonic anhydrase inhibitor for glaucoma — 50–100 mg two or three times daily; sulfonamide.",
    adult: [{ ind: "Glaucoma", text: "50–100 mg BD–TDS.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("phentermine", {
  inn: "Phentermine", atc: "A08AA01", cls: "Sympathomimetic anorectic", risk: "Standard",
  linked: ["orlistat", "semaglutide"],
  forms: ["Capsules 15 mg, 30 mg (= 12 mg, 24 mg base) [FDA].", "Tablets 37.5 mg; 8 mg (Lomaira) [UNVERIFIED-KNOWLEDGE]."],
  moa: "Releases noradrenaline centrally, suppressing appetite [UNVERIFIED-KNOWLEDGE].",
  pk: ["Effect 12–14 h; avoid evening doses [FDA]."],
  ind: { adult: ["Short-term (few weeks) adjunct for obesity with BMI ≥ 30, or ≥ 27 with risk factors [FDA]."], paed: ["Not recommended at 16 years or under [FDA]."] },
  adult: [["Obesity", "15–30 mg about 2 h after breakfast [FDA]."], ["Severe renal impairment", "eGFR 15–29: max 15 mg/day; < 15 or dialysis: avoid [FDA]."]],
  paed: { tiers: ["Not recommended ≤ 16 years [FDA]."], transition: "From 17 years.", calcNote: "Fixed." },
  adj: { renal: "eGFR 15–29: max 15 mg/day; < 15: avoid [FDA]." },
  tox: { human: "Restlessness, tremor, confusion, hallucinations, panic; arrhythmia, BP swings; convulsions and coma [FDA].", animal: LD, manage: "Symptomatic; sedation; IV phentolamine for severe hypertension [FDA]." },
  contra: ["Cardiovascular disease — CAD, stroke, arrhythmia, heart failure, uncontrolled hypertension [FDA].", "MAOI within 14 days [FDA].", "Hyperthyroidism; glaucoma; agitated states; history of drug abuse [FDA].", "Pregnancy; breastfeeding [FDA]."],
  ae: { common: ["Insomnia, dry mouth, palpitations, raised BP [UNVERIFIED-KNOWLEDGE]."], serious: ["Pulmonary hypertension, valvular heart disease [UNVERIFIED-KNOWLEDGE]", "Dependence [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Weight, BP, heart rate [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Lifestyle measures."),
  calc: [
    { drug: "phentermine", indication_id: "adult", label: "Obesity — 15–30 mg once daily after breakfast", route: "PO", population: pop(204, null, null, null),
      basis: "fixed", dose: { value: 15, value_max: 30, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 30, max_daily: 30, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "capsule", strength: 15, unit: "mg", whole: true }], rounding: "Whole capsules",
      renal: [{ crcl_min: 15, crcl_max: 29.999, action: "cap_daily", max_daily: 15, note: "eGFR 15–29: max 15 mg/day" }, { crcl_min: 0, crcl_max: 14.999, action: "avoid", note: "eGFR < 15 or dialysis: avoid" }],
      flags: ["Short term only", "No evening dose", "Not with heart disease"], sources: ["FDA"] }
  ],
  sources: [["FDA", "Phentermine hydrochloride capsules — US prescribing information, label 2025-12-02", CU_DM("095a2be5-721e-46e6-976f-9137c855cd22")], NEML_SRC],
  dose: { tagline: "Appetite suppressant — 15–30 mg after breakfast for a few weeks; not with heart disease.",
    adult: [{ ind: "Obesity", text: "15–30 mg daily.", calc: ["adult"] }],
    child: [{ ind: "≤ 16 y", text: "Not recommended." }] }
});

FDB_M("carbidopa", {
  inn: "Carbidopa", atc: "N04BA02", cls: "Peripheral dopa-decarboxylase inhibitor", risk: "Standard",
  linked: ["levodopa", "entacapone", "tolcapone"],
  forms: ["Tablets 25 mg (Lodosyn) [FDA]."],
  moa: "Blocks peripheral conversion of levodopa to dopamine, so less levodopa is needed and nausea falls [FDA].",
  pk: ["Does not cross into the brain [UNVERIFIED-KNOWLEDGE].", "Pyridoxine no longer reverses levodopa when carbidopa is given [FDA]."],
  ind: { adult: ["With carbidopa-levodopa or levodopa in Parkinson's disease and parkinsonism when carbidopa intake is below about 70 mg/day or separate titration is needed [FDA]."], paed: ["Not established [NEP]."] },
  adult: [["Extra carbidopa", "25 mg with the first carbidopa-levodopa dose; 12.5–25 mg with later doses as needed [FDA]."], ["Separate titration", "25 mg three or four times daily with levodopa at 20–25% of the previous levodopa dose; wait ≥ 12 h after the last plain levodopa [FDA]."], ["Maximum", "200 mg carbidopa/day in total, counting carbidopa in combination tablets [FDA]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "Adults.", calcNote: "Fixed." },
  adj: { other: "Most respond to 1:10 carbidopa:levodopa when carbidopa is ≥ 70 mg/day [FDA]." },
  tox: { human: "No overdose reports; manage as levodopa overdose [FDA].", animal: "Rats: high single doses similar to levodopa (~1,500–2,000 mg/kg) expected to be lethal [FDA].", manage: "Supportive; airway, cautious IV fluids, ECG for arrhythmia; pyridoxine ineffective [FDA]." },
  contra: ["Hypersensitivity [FDA].", "Non-selective MAOIs — stop ≥ 2 weeks before levodopa [FDA].", "Narrow-angle glaucoma (with levodopa) [FDA]."],
  ae: { common: ["Effects of extra levodopa — dyskinesia, nausea [UNVERIFIED-KNOWLEDGE]."], serious: ["Involuntary movements and psychiatric effects from increased levodopa effect [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Dyskinesia when carbidopa is added — levodopa may need lowering [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Carbidopa-levodopa per NEML."),
  calc: [
    { drug: "carbidopa", indication_id: "adult", label: "Separate titration — 25 mg three or four times daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 25, unit: "mg", per: "dose" }, interval_h: 6, caps: { max_daily: 200, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 25, unit: "mg" }], rounding: "1 tablet",
      flags: ["Label allows three or four times daily", "Total carbidopa ≤ 200 mg/day incl. combination tablets", "Give with levodopa"], sources: ["FDA"] }
  ],
  sources: [["FDA", "Carbidopa tablets 25 mg — US prescribing information, label 2022-11-03", CU_DM("33ee4598-cbcc-45e0-a48e-dc0101e1f204")], NEML_SRC],
  dose: { tagline: "Add-on decarboxylase inhibitor for levodopa — 25 mg with doses; total carbidopa ≤ 200 mg/day.",
    adult: [{ ind: "Parkinson's", text: "25 mg TDS–QDS with levodopa.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-09 */
(function(){ const B = {"phentermine":{"IN":[["Duromine","Ss Organics Pharmaceuticals","Duromine 30Mg Strip Of 30 Capsules"]],"BD":[],"src":["https://pharmeasy.in/online-medicine-order/duromine-30-mg-capsule-30-3108493"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
