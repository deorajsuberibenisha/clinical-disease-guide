/* Personality disorders, with emphasis on borderline personality disorder (emotionally unstable PD) — NEW (batch N-102, 14 Dec 2026).
   Related: depression-adult, bipolar-adult, ptsd-adult, substance-use-adult, eating-disorders, anxiety-adult, psychosis-adult,
   child-abuse, assault-medicolegal.
   Sources read: Bhutan STG 2024 — no personality-disorder section (searched); mental health chapter covers depression, psychosis,
   substance use. Bhutan NEML 2025 (fluoxetine, haloperidol, olanzapine, valproate, lamotrigine, carbamazepine, promethazine listed).
   Merck Manual Professional, Overview of personality disorders (DSM-5-TR general criteria: cognition, affectivity, interpersonal,
   impulse control; 10 types in clusters A/B/C; onset adolescence/early adulthood; underdiagnosed; comorbidity; psychotherapy gold
   standard; medicines for target symptoms only; treatment table) and Borderline personality disorder (9 DSM-5-TR criteria, ≥ 5;
   suicide 8–10%, 40× general population; prevalence ~2% (inpatients ~20%); misdiagnosed as bipolar — moods hours vs sustained;
   DBT, STEPPS 20 weeks, mentalisation-based, transference-focused, schema-focused; SSRIs marginal; mood stabilisers / atypical
   antipsychotics for symptoms; symptoms improve over time but function less). NICE CG78 Borderline personality disorder
   (crisis management in primary care: assess risk, previous effective strategies, coping, crisis plan; drug treatment should not be
   used for BPD or its individual symptoms; short-term drug in crisis ≤ 1 week, sedative antihistamine, low misuse/overdose risk;
   crisis team before admission; care plan; structured endings). Marked: prevalence in Bhutan, service pathways, supply sizes,
   antisocial PD management details (expert/local). No image used. */
registerPage({
id: "personality-disorders",
title: "Personality disorders (including borderline personality disorder)",
subtitle: "Long-standing, inflexible patterns of thinking, feeling and relating that start in adolescence or early adulthood and cause distress or problems at home, work and in relationships. Borderline (emotionally unstable) personality disorder is the type seen most in emergency departments, with repeated self-harm, rapid mood swings and crises around relationships. Psychotherapy and a consistent, non-judgemental approach help most; medicines do not treat the disorder itself.",
age: "Adolescents and adults", specs: ["psych", "emerg", "medicine"],
keywords: ["personality disorder", "borderline personality disorder", "BPD", "emotionally unstable personality disorder", "EUPD", "antisocial personality disorder", "narcissistic", "histrionic", "paranoid personality", "schizotypal", "avoidant", "dependent", "obsessive-compulsive personality", "cluster A", "cluster B", "cluster C", "self-harm", "repeated self-harm", "DBT", "dialectical behaviour therapy", "mentalisation", "crisis plan"],
related: ["depression-adult", "bipolar-adult", "ptsd-adult", "substance-use-adult", "eating-disorders", "anxiety-adult", "psychosis-adult", "child-abuse", "assault-medicolegal"],
updated: "14 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Diagnose a personality disorder only when the pattern is <b>persistent, pervasive and present since early adulthood</b> — not from one crisis (Merck).${r(1)} Borderline personality disorder needs ≥ 5 of 9 features; about 8–10% die by suicide (Merck).${r(2)} <b>Psychotherapy is the treatment; no drug treats BPD itself</b> — in a crisis, a short (≤ 1 week) course of a low-risk sedating drug at most (NICE CG78).${r(3)}</p>
<div class="glance">
<div><h4>Clusters</h4><p>A odd, B dramatic, C anxious.</p></div>
<div><h4>BPD core</h4><p>Unstable relationships, self-image, emotions; impulsivity.</p></div>
<div><h4>Risk</h4><p>Suicide 40× the general population.</p></div>
<div><h4>Treatment</h4><p>DBT, MBT, schema therapy, structured care.</p></div>
<div><h4>Medicines</h4><p>Only for comorbid illness.</p></div>
<div><h4>Approach</h4><p>Calm, consistent, crisis plan.</p></div>
</div>
${box("bt", "Bhutan note", `<p>The Bhutan STG 2024 has no section on personality disorders ${r(4)}. Specialist psychotherapy (DBT, MBT) is not generally available in Bhutan; psychiatrists and clinical counsellors at JDWNRH and regional referral hospitals provide supportive and structured care, and dzongkhag hospitals manage crises ${LB.loc()}. Self-harm and suicide are a national priority (National Suicide Prevention programme) — repeated self-harm with alcohol use is a common presentation ${LB.loc()}. Use only NEML medicines for comorbid illness (e.g. ${dr("fluoxetine")} for depression); avoid giving large supplies of any drug.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Types (DSM-5-TR)", html: `
${tbl(["Cluster", "Type", "Distinguishing feature (Merck)"], [
["A — odd, eccentric", "Paranoid", "Mistrust and suspicion"],
["", "Schizoid", "Disinterest in others"],
["", "Schizotypal", "Eccentric ideas and behaviour"],
["B — dramatic, emotional, erratic", "Antisocial", "Disregard for others, deceit, manipulation"],
["", "Borderline", "Emptiness, unstable relationships, emotional dysregulation"],
["", "Histrionic", "Attention-seeking"],
["", "Narcissistic", "Need for admiration, lack of empathy"],
["C — anxious, fearful", "Avoidant", "Avoidance due to fear of rejection"],
["", "Dependent", "Submissiveness, need to be taken care of"],
["", "Obsessive-compulsive", "Perfectionism, rigidity"]])}
<p>Most people who meet criteria for one type also meet criteria for others (Merck) ${r(1)}. ICD-11 replaces types with a severity rating plus trait domains and a 'borderline pattern' specifier ${LB.exp()}.</p>
` },

{ id: "patho", title: "Causes", html: `
${F.chart("How personality disorders arise (Merck; expert)", [F.e("Genetic temperament (e.g. emotional reactivity, impulsivity)"), F.a, F.e("Adverse childhood: abuse, neglect, invalidating environment, insecure attachment"), F.a, F.e("Poor mentalisation and emotion regulation"), F.a, F.e("Fixed maladaptive patterns from adolescence")])}
<p>Childhood trauma is common in BPD but not universal ${LB.exp()}.</p>
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "NICE CG78", "Merck", "This guide"], [
["Medicines", "Do not use drugs for BPD or its symptoms; only for comorbid conditions", "Mood stabilisers and atypical antipsychotics may help symptoms; SSRIs marginal", "Treat comorbid illness; avoid polypharmacy " + LB.exp()],
["Diagnosis in adolescents", "Can be made (from 2009 guideline)", "Symptoms can begin in adolescence", "Possible but cautious; focus on support"],
["Admission", "Crisis team first; brief, planned admissions", "—", "Short admissions with a clear aim " + LB.loc()]])}
` },

{ id: "presentation", title: "Clinical features", html: `
<h4>General (Merck)</h4>
<ul><li>Problems with self-identity (unstable or grandiose self-image) and interpersonal functioning; affect, cognition and impulse control are affected ${r(1)}.</li>
<li>Often the person sees the problem as others' fault; presents with consequences (self-harm, substance use, conflict, legal trouble).</li></ul>
<h4>Borderline personality disorder — DSM-5-TR (≥ 5 of 9) (Merck)</h4>
<ol>
<li>Frantic efforts to avoid real or imagined abandonment.</li>
<li>Unstable, intense relationships alternating between idealising and devaluing.</li>
<li>Unstable self-image.</li>
<li>Impulsivity in ≥ 2 self-damaging areas.</li>
<li>Recurrent suicidal behaviour, gestures, threats or self-mutilation.</li>
<li>Mood reactivity lasting hours to a few days.</li>
<li>Chronic emptiness.</li>
<li>Intense, inappropriate anger.</li>
<li>Transient stress-related paranoia or dissociation.</li>
</ol>
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "How it differs (Merck)"], [
["Bipolar disorder", "Mood episodes last days–weeks with energy/sleep change; BPD moods shift in hours, triggered by interpersonal stress"],
["Depression, anxiety", "Episodic; but often co-exist"],
["PTSD / complex PTSD", "Trauma-linked re-experiencing; overlaps (see ptsd-adult)"],
["Substance use disorder", "Behaviour change only when using (see substance-use-adult)"],
["Psychosis", "Persistent hallucinations/delusions, not brief stress-related ones"],
["Personality change from brain injury or illness", "New in adulthood; neurological history " + LB.exp()]])}
` },

{ id: "invest", title: "Assessment", html: `
<ul>
<li>Longitudinal history from the person and, with consent, family; school/work/relationship pattern since adolescence.</li>
<li>Full risk assessment: suicide, self-harm, risk to others, risk from others (abuse) and to children in their care ${LB.exp()}.</li>
<li>Screen for comorbid depression, bipolar disorder, PTSD, substance use and eating disorders (Merck) ${r(2)}.</li>
<li>No blood test diagnoses a personality disorder; check for medical causes and overdose after self-harm.</li>
</ul>
` },

{ id: "staging", title: "BPD criteria and crisis tool", html: `
<p>Tick the DSM-5-TR features and current situation: the tool counts criteria and gives the next steps, including the crisis approach and the medicine rules (Merck; NICE CG78). A count is not a diagnosis — the pattern must be long-standing and pervasive.</p>
<div class="calc" data-calc="bpdcheck"></div>
` },

{ id: "manage", title: "Management", html: `
<h4>Principles (NICE CG78; Merck)</h4>
<ul>
<li>Respectful, non-judgemental, consistent care; explain the diagnosis honestly and with hope — many improve over time ${r(3)}.</li>
<li>One named key worker; a written care plan with short- and long-term goals and a <b>crisis plan</b> (triggers, coping strategies, whom to contact).</li>
<li>Plan endings and transfers carefully — they trigger crises.</li>
</ul>
<h4>Psychological treatment (Merck)</h4>
<ul>
<li>BPD: dialectical behaviour therapy (DBT), mentalisation-based treatment, transference-focused therapy, schema-focused therapy, STEPPS (20 weekly group sessions), or structured/good psychiatric management where specialist therapy is unavailable ${r(2)}.</li>
<li>Other types: CBT, psychodynamic therapy, group therapy; antisocial PD — CBT and contingency management, manage substance use (Merck) ${r(1)}.</li>
</ul>
<h4>Crisis (NICE CG78)</h4>
<ul>
<li>Stay calm; understand the crisis from the person's view; validate distress; focus on current problems; consult the crisis plan.</li>
<li>Assess risk; treat overdose or injury; involve the crisis/community team before admission; admission brief and goal-directed.</li>
<li>After the crisis: review what happened, review medicines, update the crisis plan.</li>
</ul>
<h4>Medicines</h4>
<ul>
<li>Do not use drugs for BPD itself or for self-harm, emotional instability or transient psychosis (NICE) ${r(3)}.</li>
<li>Treat comorbid depression (${dr("fluoxetine")}), bipolar disorder, psychosis per their pages. Merck notes mood stabilisers (${dr("lamotrigine")}, ${dr("valproate")}) and atypical antipsychotics (${dr("olanzapine")}) may be used for specific symptoms ${r(2)} — use cautiously, review often, stop if no benefit ${LB.exp()}.</li>
<li>Crisis sedation: ≤ 1 week of a sedating antihistamine (${dr("promethazine")}) — low misuse and overdose risk; avoid benzodiazepines; small quantities (NICE).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use", "Caution"], [
[dr("fluoxetine"), "Comorbid depression", "Marginal benefit for BPD symptoms (Merck); safer in overdose than TCAs"],
[dr("promethazine"), "Short crisis sedation (≤ 1 week)", "Unlicensed for this; small supply (NICE)"],
[dr("olanzapine"), "Transient severe symptoms, comorbid psychosis", "Weight, metabolic; review"],
[dr("lamotrigine") + " / " + dr("valproate"), "Mood lability, impulsivity (Merck)", "Valproate: avoid in women who may become pregnant"],
["Benzodiazepines (" + dr("diazepam") + ")", "Avoid", "Disinhibition, dependence, overdose"],
["Tricyclics (amitriptyline)", "Avoid", "Lethal in overdose " + LB.exp()]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Adolescents", "Features may be emerging; treat self-harm and distress, involve family and school; avoid a fixed label " + LB.exp()],
["Pregnancy and parents", "Safeguard children; support parenting; valproate contraindicated in pregnancy"],
["Prisoners / police contact", "Antisocial and borderline PD common; substance use"],
["Older adults", "Traits soften with age; new-onset change → look for organic causes " + LB.exp()]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Young woman, 6th overdose this year after a breakup, asks to go home", "Treat overdose; full risk assessment; crisis plan; follow-up within days; avoid punitive attitude"],
["Staff split — some 'love' and some 'hate' the patient", "Team meeting, one consistent plan (splitting is part of BPD)"],
["Patient demands benzodiazepines", "Explain risks calmly; offer crisis plan and short antihistamine if needed"],
["Man with repeated violence, no remorse, alcohol use", "Assess antisocial PD and substance use; safety of others; legal duties"],
["Brief voices during crisis, settle in a day", "Transient stress-related psychotic symptoms — no long-term antipsychotic"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Suicide (8–10% in BPD)", "Merck"],
["Repeated self-harm, overdose", "Merck"],
["Substance use, eating disorders, depression", "Merck"],
["Relationship breakdown, unemployment, legal problems", "Merck"],
["Iatrogenic harm: polypharmacy, long admissions", "NICE CG78"]])}` },

{ id: "followup", title: "Follow-up", html: `<ul>
<li>Regular, predictable appointments with the same clinician rather than crisis-only contact ${LB.exp()}.</li>
<li>Review crisis plan and medicines after each crisis (NICE).</li>
<li>Symptoms usually improve over years; function improves less (Merck).</li>
</ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Person with repeated self-harm and unstable relationships", [F.s("Treat injury/overdose; assess risk"), F.a, F.d("Long-standing pattern, ≥ 5 BPD features?"), F.a, F.b([["Yes", F.e("Explain diagnosis; care + crisis plan; psychotherapy; treat comorbidities")], ["No / unclear", F.e("Assess depression, bipolar, PTSD, substance use")]]), F.a, F.e("No drug for BPD itself; review regularly")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Diagnosing PD during a single crisis", "Stigma, missed depression/bipolar", "Longitudinal history"],
["Calling self-harm 'attention-seeking'", "Increases risk and shame", "Treat every episode seriously"],
["Adding drug after drug", "Side effects, overdose risk", "Clear target, review, stop"],
["Prescribing large supplies", "Overdose", "Small quantities"],
["Inconsistent team messages", "Splitting, crises", "One care plan"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Name the three clusters of personality disorder.", "A odd/eccentric, B dramatic/erratic, C anxious/fearful (Merck).")}
${qa("Student", "How many BPD criteria are needed?", "At least 5 of 9 (DSM-5-TR, Merck).")}
${qa("Intern/MO", "How does BPD mood instability differ from bipolar disorder?", "BPD moods change within hours in response to interpersonal stress; bipolar episodes last days–weeks with energy and sleep changes (Merck).")}
${qa("Intern/MO", "NICE advice on drugs in BPD crisis?", "Short-term (≤ 1 week) low-risk sedating drug such as a sedative antihistamine; no drugs for BPD itself (NICE CG78).")}
${qa("Specialist", "Name three evidence-based psychotherapies for BPD.", "DBT, mentalisation-based treatment, schema-focused therapy (also transference-focused, STEPPS) (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. Overview of personality disorders. <a href="https://www.merckmanuals.com/professional/psychiatric-disorders/personality-disorders/overview-of-personality-disorders" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional Version. Borderline personality disorder. <a href="https://www.merckmanuals.com/professional/psychiatric-disorders/personality-disorders/borderline-personality-disorder-bpd" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">NICE CG78. Borderline personality disorder: recognition and management. <a href="https://www.nice.org.uk/guidance/cg78/chapter/Recommendations" target="_blank" rel="noopener">nice.org.uk</a></li>
<li id="ref-4">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 (no personality-disorder section); National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Searched</span>", "No PD section; NEML drugs used"],
["Merck overview + BPD, NICE CG78", "<span class='pass'>Read directly</span>", "Criteria, therapies, crisis, drug rules"],
["ICD-11, causes, Bhutan services, adolescent and older-adult points", "<span class='warn'>Expert opinion / local</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "bpdcheck"]], "qc")}` }
]
});
