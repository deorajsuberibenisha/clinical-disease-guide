/* Postpartum (puerperal) psychosis — NEW (batch N-280, 22 Dec 2026). Related: ppd-preg, bipolar-adult, psychosis-adult, suicide-self-harm, postnatal-care, lithium-toxicity, antipsychotic-adverse-effects, delirium-adult, thyroid-pregnancy, breastfeeding. Sources (search summaries): Royal College of Psychiatrists patient information on postpartum psychosis (~1–2 per 1000 births; usually sudden within days to weeks after birth; usually needs admission, jointly with baby if possible); BJPsych Advances perinatal depression and psychosis update; Biological Psychiatry 2025 consensus review (treatment response to lithium and ECT excellent); Cambridge review (women with bipolar disorder have severe episode after 25–50% of deliveries; other review ~20%); 2009 study peak relative risk days 2–28. Organic work-up, drug choices, recurrence and prevention planning recalled (NICE CG192, RCOG GTG 14 not retrieved), marked. Calculator: ppsychcalc. */
registerPage({
id: "postpartum-psychosis",
title: "Postpartum (puerperal) psychosis",
subtitle: "A psychiatric emergency: a severe mood disorder with psychotic features (mania, mixed states or psychotic depression), starting suddenly within days to weeks of childbirth. About 1–2 per 1000 births. Highest risk is in the first 2–4 weeks; the relative risk of first-episode bipolar psychosis peaks 2–28 days after delivery. Risk factors: bipolar disorder (about 20–50% risk after delivery, by definition and population), previous postpartum psychosis (about 50% recurrence), family history of bipolar disorder or postpartum psychosis, first pregnancy, stopping mood stabilisers in pregnancy. Many cases have no previous history. Features: rapid onset of confusion and perplexity, insomnia, agitation, elated or depressed mood, rapidly fluctuating symptoms, delusions (often about the baby), hallucinations, disorganised behaviour. Risk to mother (suicide, which is a leading cause of maternal death in the year after birth) and to the baby (neglect, rarely infanticide). Assessment: urgent same-day psychiatric assessment. Exclude organic causes: sepsis, thyroid disease, electrolyte disturbance (hyponatraemia), hypoglycaemia, eclampsia, cerebral venous thrombosis, drugs or withdrawal, autoimmune encephalitis. Blood tests (FBC, CRP, U&E, calcium, glucose, TFT), and neuroimaging if there are neurological signs. Management (recalled): Admission, ideally to a specialist mother and baby unit (MBU) so mother and baby stay together; safeguarding and baby care supervised; Antipsychotic (e.g. olanzapine, quetiapine, haloperidol) with or without a benzodiazepine for agitation and sleep; lithium for mania or as maintenance (response is excellent); ECT for severe or treatment-resistant cases (excellent response). Breastfeeding decisions individualised (lithium requires infant monitoring); Most recover fully within weeks to months. Risk of future episodes (postpartum and non-postpartum bipolar episodes); Prevention in high-risk women: preconception and antenatal psychiatric planning, a written perinatal mental health plan, consider prophylactic lithium or antipsychotic started immediately after birth, protect sleep, early postnatal review (daily contact in the first 2 weeks).",
age: "Postpartum women", specs: ["psych","obg"],
keywords: ["postpartum psychosis","puerperal psychosis","perinatal psychiatric emergency","bipolar disorder postpartum risk","mother and baby unit","postpartum mania","lithium prophylaxis postpartum","ECT postpartum psychosis","maternal suicide","delusions about baby","organic causes postpartum confusion","perinatal mental health plan"],
related: ["ppd-preg","bipolar-adult","psychosis-adult","suicide-self-harm","postnatal-care","lithium-toxicity","antipsychotic-adverse-effects","delirium-adult","thyroid-pregnancy","breastfeeding"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Sudden confusion, insomnia, mood swings, delusions or hallucinations in the first weeks after birth = postpartum psychosis, a psychiatric emergency (1–2/1000; highest risk with bipolar disorder or previous episode) — arrange same-day psychiatric assessment, exclude organic causes (sepsis, thyroid, sodium, eclampsia, CVT), admit preferably to a mother and baby unit, treat with antipsychotics ± lithium (ECT if severe), and plan prophylaxis for high-risk women.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Incidence</h4><p>1–2/1000.</p></div>
<div><h4>Onset</h4><p>Days–weeks.</p></div>
<div><h4>Risk</h4><p>Bipolar.</p></div>
<div><h4>Exclude</h4><p>Organic.</p></div>
<div><h4>Admit</h4><p>MBU.</p></div>
<div><h4>Treat</h4><p>AP, lithium, ECT.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, postpartum psychosis needs urgent referral to the psychiatry department at JDWNRH (or regional referral hospitals) — keep mother and baby together with family support where safe, exclude infection and eclampsia first, and be aware that families may attribute symptoms to spiritual causes ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Emergency with good recovery if treated promptly ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Bipolar spectrum; hormonal shifts, sleep loss, immune changes, genetics.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Breastfeeding on lithium; prophylaxis choice.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Perplexity, mania, depression, psychosis, rapid fluctuation.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Delirium (sepsis, eclampsia), thyroiditis, baby blues, postnatal depression, OCD intrusive thoughts.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FBC, CRP, U&amp;E, Ca, glucose, TFT; imaging if neuro signs.</li></ul>
` },

{ id: "staging", title: "Postpartum psychosis screen", html: `
<p>Tick features: the tool flags urgency.</p>
<div class="calc" data-calc="ppsychcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Admission, medication, ECT, prophylaxis.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("olanzapine")}; ${dr("haloperidol")}; ${dr("lorazepam")}; lithium (specialist).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Bipolar disorder: perinatal plan, prophylaxis.</li><li>Previous episode: ~50% recurrence.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Day 5, no sleep, believes baby is evil", "Emergency psychiatry, baby safety, admit"],["Bipolar on lithium, wants to breastfeed", "Specialist discussion, infant monitoring"],["Confused, febrile postpartum woman", "Treat as delirium/sepsis first"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Suicide, infanticide, chronic bipolar illness.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Perinatal mental health team; future pregnancy planning.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Acute psychiatric change postpartum", [F.s("Exclude organic causes"), F.a, F.d("Psychotic/manic features?"), F.b([["Yes", F.e("Emergency psychiatry, MBU admission")], ["No", F.e("Assess depression/anxiety")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Calling it 'baby blues'", "Delay, harm", "Recognise psychosis"],["Missing organic cause", "Death", "Screen bloods"],["Separating mother and baby unnecessarily", "Bonding harm", "MBU"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Incidence?", "1–2 per 1000 births.")}
${qa("Intern/MO", "Strongest risk factor?", "Bipolar disorder/previous episode.")}
${qa("Specialist", "Treatments with excellent response?", "Lithium and ECT.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Royal College of Psychiatrists. Postpartum psychosis (via search summary). <a href="https://www.rcpsych.ac.uk/mental-health/mental-illnesses-and-mental-health-problems/postpartum-psychosis" target="_blank" rel="noopener">RCPsych</a></li>
<li id="ref-2">Perinatal depression and psychosis: an update (BJPsych Advances) (via search summary). <a href="https://www.cambridge.org/core/journals/bjpsych-advances/article/perinatal-depression-and-psychosis-an-update/A6B207CDBC64D3D7A295D9E44B5F1C5A" target="_blank" rel="noopener">Cambridge</a></li>
<li id="ref-3">NICE CG192. Antenatal and postnatal mental health (recalled). <a href="https://www.nice.org.uk/guidance/cg192" target="_blank" rel="noopener">NICE</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Incidence, bipolar risk, timing, treatment response", "<span class='warn'>Search summary</span>", "RCPsych, reviews"],["Work-up, drugs, prevention", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "ppsychcalc"]], "qc")}
` }
]
});
