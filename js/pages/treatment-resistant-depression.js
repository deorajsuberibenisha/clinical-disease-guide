/* Treatment-resistant depression — NEW (batch N-216, 22 Dec 2026). Related: depression-adult, bipolar-adult, suicide-self-harm, lithium-toxicity, psychosis-adult, anxiety-adult, antipsychotic-adverse-effects, tobacco-dependence, thyroid-adult, post-stroke-depression. Sources (search summaries): TRD reviews and panels (PMC10503923; McIntyre RS, et al. World Psychiatry 2023 TRD definition, prevalence, detection, management PubMed 37713549 / KU Leuven / HKUST; PMC8049072; PMC8648908; PMC6982454; UTHealth psychiatry 2026 commentaries; Mayo Clinic Depression Center next-step panel 2026): no consensus definition with predictive utility; FDA/EMA — inadequate response to ≥ 2 antidepressants with adequate trial and adherence; many pseudo-resistant; IV ketamine and intranasal esketamine (with antidepressant) efficacious; panel consensus — augmentation with SGAs, TMS, ketamine/esketamine as next steps; lithium, T3, SGAs strongest augmentation evidence; switch for minimal response, augment for partial response. Prevalence, ECT indications, lithium levels, safety recalled, marked. Calculator: trdcalc. */
registerPage({
id: "treatment-resistant-depression",
title: "Treatment-resistant depression",
subtitle: "Treatment-resistant depression (TRD) is most often defined (FDA/EMA) as major depression with inadequate response to at least two antidepressants given at adequate dose and duration (4–8 weeks at a therapeutic dose) with good adherence. It affects about 30% of people with depression and carries higher suicide risk, disability and cost. There is no consensus definition, and many cases are \"pseudo-resistant\". First check: is the diagnosis right (bipolar depression, psychotic depression, personality factors, organic causes such as hypothyroidism, anaemia, sleep apnoea or drugs)? Was the dose adequate, for long enough, and actually taken? Are there comorbid substance use, anxiety or ongoing psychosocial stressors? Measure severity with PHQ-9 or MADRS. Options: Optimise: increase the dose, add psychotherapy (CBT, behavioural activation); Switch: for minimal or no response, to a different class (SNRI, mirtazapine, a TCA such as amitriptyline or clomipramine, an MAOI under specialist care); Augment: for partial response, with a second-generation antipsychotic (aripiprazole, quetiapine, risperidone, olanzapine), lithium (levels 0.4–0.8 mmol/L, monitor renal and thyroid function), T3 (liothyronine), or mirtazapine combination; Neuromodulation: ECT (most effective acute treatment, especially for psychotic depression, severe suicidality, refusal of food and fluids, or catatonia); repetitive TMS; Rapid-acting: IV ketamine or intranasal esketamine with an oral antidepressant, in specialist settings; Always assess suicide risk and safety-plan, and restrict access to means (tricyclic overdose is lethal). Psilocybin and other agents remain investigational. Continue effective treatment for at least 6–12 months, and longer with recurrence.",
age: "Adults", specs: ["psych"],
keywords: ["treatment resistant depression","TRD","refractory depression","antidepressant augmentation","lithium augmentation","aripiprazole augmentation","ECT","electroconvulsive therapy","esketamine","ketamine depression","rTMS","pseudo-resistance"],
related: ["depression-adult","bipolar-adult","suicide-self-harm","lithium-toxicity","psychosis-adult","anxiety-adult","antipsychotic-adverse-effects","tobacco-dependence","thyroid-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">TRD = inadequate response to ≥ 2 adequate antidepressant trials; exclude pseudo-resistance; switch for no response, augment (lithium, T3, SGA) for partial response; ECT, TMS, ketamine/esketamine as next steps.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Define</h4><p>≥ 2 failed trials.</p></div>
<div><h4>Check</h4><p>Dose, adherence, diagnosis.</p></div>
<div><h4>Partial</h4><p>Augment.</p></div>
<div><h4>None</h4><p>Switch class.</p></div>
<div><h4>Severe</h4><p>ECT.</p></div>
<div><h4>Safety</h4><p>Suicide plan.</p></div>
</div>
${box("bt", "Bhutan note", `<p>ECT and lithium monitoring are available through the psychiatry department at JDWNRH; amitriptyline is widely available but dangerous in overdose — dispense limited quantities ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>About a third of patients do not remit after two antidepressants ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Heterogeneous: inflammation, HPA dysregulation, glutamatergic mechanisms (ketamine target).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Definition; sequence of switch vs augment.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Persistent low mood, anhedonia, functional impairment despite treatment.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Bipolar depression, psychotic depression, hypothyroidism, substance use, personality disorder, dementia.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>PHQ-9/MADRS; TFT, FBC, B12, glucose; drug/alcohol screen.</li><li>Medication adherence/levels where available.</li></ul>
` },

{ id: "staging", title: "TRD tool", html: `
<p>Enter details: the tool checks adequacy and suggests next step.</p>
<div class="calc" data-calc="trdcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Optimise dose + psychotherapy.</li><li>Switch or augment by response.${r(3)}</li><li>ECT/TMS; ketamine/esketamine specialist.${r(1)}</li><li>Continue 6–12 months after remission.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("fluoxetine")}; ${dr("venlafaxine")}; ${dr("amitriptyline")}; ${dr("risperidone")}; ${dr("olanzapine")}; lithium, aripiprazole, mirtazapine, liothyronine (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Older adults: ECT effective and safe.</li><li>Pregnancy: ECT an option; avoid valproate.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Not eating or drinking, psychotic", "Urgent ECT"],["Partial response to sertraline 150", "Augment (aripiprazole/lithium)"],["Two failures, hypomanic past", "Rethink — bipolar depression"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Suicide, chronic disability, substance misuse.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review every 2–4 weeks during changes; lithium levels, renal/thyroid.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("No remission after 2 antidepressants", [F.s("Check diagnosis, dose, adherence"), F.a, F.d("Partial response?"), F.b([["Yes", F.e("Augment")], ["No", F.e("Switch class / ECT")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Missing bipolarity", "Switching to mania", "Screen history"],["Under-dosing", "False resistance", "Adequate trial"],["Large TCA supply", "Fatal overdose", "Limit quantity"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "TRD definition?", "≥ 2 adequate antidepressant failures.")}
${qa("Intern/MO", "Augmentation agents?", "Lithium, T3, SGA.")}
${qa("Specialist", "Most effective acute treatment?", "ECT.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">McIntyre RS, et al. TRD: definition, prevalence, detection, management (World Psychiatry 2023) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/37713549/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">TRD augmentation review (PMC8049072) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8049072" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Mayo Clinic panel. Next-step options in TRD (2026) (via search summary). <a href="https://www.psychiatrist.com/wp-content/uploads/2026/01/Next-Step-Options-Treatment-Resistant-Depression-Mayo-Clinic-Depression-Center-Panel-25cs16066.pdf" target="_blank" rel="noopener">Psychiatrist.com</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Definition, pseudo-resistance, ketamine, augmentation evidence, switch/augment", "<span class='warn'>Search summary</span>", "Reviews/panel"],["ECT indications, lithium levels", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "trdcalc"]], "qc")}
` }
]
});
