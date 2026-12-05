/* Huntington disease (including juvenile/Westphal variant) — adults and young people.
   NEW page (batch N-44, 5 Dec 2026, session f75a768b).
   Sources read directly 5 Dec 2026: Merck Manual Professional — Huntington Disease (Rajput & Noyes, Mar 2026, updated Oct 2026: commonest
   hereditary chorea; both sexes equally; prevalence ~4/100 000 worldwide; caudate atrophy, loss of striatal inhibitory medium spiny
   neurons, low GABA and substance P; autosomal dominant CAG expansion in HTT (chromosome 4) → polyglutamine huntingtin; more repeats =
   earlier and more severe; expansion through generations (anticipation); insidious onset ~35–40 years; dementia or psychiatric disturbance
   (depression, apathy, irritability, anhedonia, antisocial behaviour, bipolar or schizophreniform disorder) before or with movements;
   suicidal ideation and suicide much commoner than in general population; chorea, athetosis, myoclonic jerks, pseudo-tics that cannot be
   suppressed; puppet-like gait, facial grimacing, oculomotor apraxia, motor impersistence (tongue protrusion, grip); ataxia under-recognised;
   later walking impossible, swallowing difficult, severe dementia, chorea replaced by akinetic-rigid state; most need institutional care;
   death 13–15 years after onset; onset < 20 years = juvenile (Westphal) with seizures and parkinsonism; diagnosis — typical features + family
   history, confirmed by CAG repeat test (≤ 26 normal; 27–35 normal but unstable — risk to children; 36–39 abnormal, variable penetrance;
   ≥ 40 full penetrance with anticipation); imaging shows caudate and frontal cortical atrophy; treatment supportive; discuss end-of-life care
   early; VMAT-2 inhibitors (tetrabenazine, deutetrabenazine) first line for chorea, titrated — avoid in depression (worse depression and
   suicidality), sedation, akathisia, parkinsonism, costly, deutetrabenazine better tolerated; antipsychotics (chlorpromazine, haloperidol,
   risperidone, olanzapine, clozapine) partially suppress chorea and agitation — alternative first line if depressed; increase until
   controlled or adverse effects; clozapine needs frequent WBC counts (agranulocytosis); SSRIs for depression, anxiety, OCD, impulsivity;
   no disease-modifying therapy; AMT-130 gene therapy early-phase; genetic counselling for first-degree relatives before testing, especially
   those planning children).
   Bhutan STG 2024: no Huntington section (grep 5 Dec 2026). NEML 2025: haloperidol 5 mg/mL injection, risperidone 2 mg, olanzapine 10 mg,
   chlorpromazine 100 mg and injection, fluoxetine 20 mg (specialist); no tetrabenazine, deutetrabenazine or clozapine. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "huntington-disease",
title: "Huntington Disease",
subtitle: "A middle-aged adult with fidgety, dance-like movements, personality change and a parent who 'went the same way' — confirm with a CAG repeat test after counselling, treat chorea and mood, guard against suicide, and plan care early",
age: "Adult (juvenile form < 20 y)", specs: ["neuro", "psych", "medicine", "rehab"],
keywords: ["Huntington disease", "Huntington's chorea", "HD", "chorea", "hereditary chorea", "CAG repeat", "HTT gene", "huntingtin", "juvenile Huntington", "Westphal variant", "tetrabenazine", "deutetrabenazine", "VMAT-2 inhibitor", "motor impersistence", "milkmaid grip", "oculomotor apraxia", "caudate atrophy", "anticipation", "predictive genetic testing", "dementia with chorea", "suicide risk Huntington"],
related: ["dementia-adult", "depression-adult", "psychosis-adult", "bipolar-adult", "ocd-adult", "parkinsons-adult", "tremor-adult", "palliative-care", "achalasia-dysphagia", "epilepsy-child"],
updated: "5 Dec 2026", review: "Dec 2027", evidenceTo: "Oct 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Suspect</h4><p>Onset ~35–40 y: chorea, grimacing, puppet-like gait, cannot keep tongue out or grip steady, plus depression, irritability, apathy or cognitive decline — and a family history ${r(1)}.</p></div>
<div><h4>Confirm</h4><p>CAG repeat test in <i>HTT</i>: ≥ 40 = full penetrance; 36–39 = variable penetrance. Counsel <b>before</b> testing ${r(1)}.</p></div>
<div><h4>Treat</h4><p>Chorea: VMAT-2 inhibitor first — but <b>not if depressed</b>; then antipsychotic (haloperidol, risperidone, olanzapine). SSRI for mood ${r(1)}.</p></div>
<div><h4>Protect</h4><p>Suicide risk is much higher than in the general population — ask at every visit. Discuss end-of-life wishes early, while the person can decide ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section on Huntington disease ${r(2)}. NEML 2025 lists haloperidol injection, risperidone, olanzapine, chlorpromazine and fluoxetine (specialist); tetrabenazine, deutetrabenazine and clozapine are not listed, so an antipsychotic is the practical first choice for chorea ${r(3)} ${LB.loc()}. CAG repeat testing needs an overseas laboratory ${LB.exp("HD GENETIC TEST REFERRAL ROUTE")}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Huntington disease is the commonest hereditary chorea, affecting about 4 per 100 000 people worldwide, men and women equally. It is autosomal dominant — each child of an affected parent has a 50% chance. Symptoms begin insidiously around 35–40 years and progress over 13–15 years to death. Onset before 20 years is the juvenile (Westphal) form, with seizures and parkinsonism rather than chorea ${r(1)}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `<p>An expanded CAG repeat in the huntingtin (<i>HTT</i>) gene on chromosome 4 produces a protein with a long polyglutamine stretch that accumulates in neurons. The caudate nucleus shrinks and inhibitory medium spiny neurons of the striatum die, lowering GABA and substance P. More repeats mean earlier, more severe disease; repeats tend to lengthen from one generation to the next (anticipation) ${r(1)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["VMAT-2 inhibitor vs antipsychotic first", "VMAT-2 first line, but antipsychotics are an alternative first line when depression is present " + r(1)],
["Tetrabenazine vs deutetrabenazine", "Deutetrabenazine appears better tolerated; both costly " + r(1)],
["Predictive testing of at-risk adults", "Offer only after genetic counselling — the result is life-changing " + r(1)],
["Disease-modifying therapy", "None available; gene therapy (AMT-130) only in early trials " + r(1)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<h4>Psychiatric and cognitive (often first)</h4>
<ul>
<li>Depression, apathy, irritability, anhedonia, antisocial behaviour; sometimes bipolar or schizophrenia-like illness ${r(1)}.</li>
<li>Suicidal ideation and suicide much commoner than in the general population ${r(1)}.</li>
<li>Progressive dementia ${r(1)}.</li>
</ul>
<h4>Motor</h4>
<ul>
<li>Chorea, athetosis, myoclonic jerks; pseudo-tics that, unlike true tics, cannot be suppressed ${r(1)}.</li>
<li>Bizarre puppet-like gait, facial grimacing ${r(1)}.</li>
<li><b>Oculomotor apraxia</b> — cannot move eyes quickly without blinking or a head thrust ${r(1)}.</li>
<li><b>Motor impersistence</b> — cannot keep the tongue out or maintain a grip ${r(1)}.</li>
<li>Ataxia (often missed) ${r(1)}.</li>
</ul>
<h4>Late disease</h4>
<p>Cannot walk, difficult swallowing, severe dementia; chorea gives way to rigidity and slowness; most need institutional care ${r(1)}.</p>
<h4>Juvenile (onset &lt; 20 years)</h4>
<p>Seizures and parkinsonism ${r(1)}.</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Drug-induced movements (tardive dyskinesia, levodopa)", "Drug history " + LB.exp("CHOREA DIFFERENTIAL") + " " + P("parkinsons-adult", "Parkinson")],
["Wilson disease", "Younger patient, liver disease, Kayser–Fleischer rings " + LB.exp("CHOREA DIFFERENTIAL") + " " + P("wilson-haemochromatosis", "Wilson")],
["Sydenham chorea", "Child after streptococcal infection, rheumatic fever " + LB.exp("SYDENHAM CHOREA SOURCE") + " " + P("rhd-child", "Rheumatic heart disease")],
["Other dementias", "No chorea, no family history " + P("dementia-adult", "Dementia")],
["Primary psychiatric illness", "No motor signs; family history may be absent " + P("psychosis-adult", "Psychosis")],
["Tic disorder", "True tics can be briefly suppressed; HD pseudo-tics cannot " + r(1)]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>Diagnosis rests on typical features plus family history, confirmed by <b>CAG repeat count</b> ${r(1)}.</li>
<li>Brain imaging: caudate atrophy, often frontal-predominant cortical atrophy ${r(1)}.</li>
<li>Basic tests to exclude other causes of chorea and dementia ${LB.exp("CHOREA WORK-UP PANEL")}.</li>
</ul>
${tbl(["CAG repeats", "Meaning"], [
["≤ 26", "Normal " + r(1)],
["27–35", "Normal but unstable — children at increased risk " + r(1)],
["36–39", "Abnormal, variable penetrance; unstable " + r(1)],
["≥ 40", "Abnormal, complete penetrance with anticipation " + r(1)]
])}
` },

{ id: "staging", title: "CAG result and treatment helper", html: `<div class="calc" data-calc="hdcag"></div>` },

{ id: "manage", title: "Management", html: `
<p>Treatment is supportive and symptomatic; no therapy slows the disease ${r(1)}.</p>
<h4>Chorea</h4>
<ul>
<li><b>VMAT-2 inhibitors</b> (tetrabenazine, deutetrabenazine) first line, titrated up as tolerated; <b>avoid in depression</b> (worsens depression and suicidality); side effects sedation, akathisia, parkinsonism ${r(1)}.</li>
<li><b>Antipsychotics</b> partially suppress chorea and agitation — alternative first line when depressed: ${dr("haloperidol")}, ${dr("risperidone")}, ${dr("olanzapine")}, ${dr("chlorpromazine")}, clozapine. Increase until controlled or side effects (lethargy, parkinsonism) ${r(1)}.</li>
<li>Clozapine: frequent white cell counts (agranulocytosis) ${r(1)}.</li>
</ul>
<h4>Mood and behaviour</h4>
<ul>
<li>SSRIs (e.g. ${dr("fluoxetine")}) for depression, anxiety, obsessive-compulsive symptoms and impulsive behaviour ${r(1)} ${P("depression-adult", "Depression")}.</li>
<li>Ask about suicide at every visit ${r(1)}.</li>
</ul>
<h4>Planning</h4>
<ul>
<li>Discuss end-of-life care early ${r(1)} ${P("palliative-care", "Palliative care")}.</li>
<li>Physiotherapy, speech and swallowing assessment, nutrition, home safety and carer support ${LB.exp("HD MULTIDISCIPLINARY CARE")}.</li>
</ul>
<h4>Family</h4>
<ul>
<li>Offer genetic counselling, then testing if wished, to first-degree relatives — especially those planning children ${r(1)}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use"], [
["Tetrabenazine / deutetrabenazine", "Chorea first line; not in depression " + r(1)],
[dr("haloperidol"), "Chorea, agitation " + r(1)],
[dr("risperidone") + ", " + dr("olanzapine"), "Chorea, agitation, psychosis " + r(1)],
[dr("chlorpromazine"), "Chorea, agitation " + r(1)],
["Clozapine", "Chorea/psychosis; WBC monitoring " + r(1)],
[dr("fluoxetine") + " (SSRI)", "Depression, anxiety, OCD, impulsivity " + r(1)]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Juvenile HD:</b> seizures and parkinsonism; usually a large repeat, often inherited from the father ${LB.exp("PATERNAL TRANSMISSION JUVENILE HD")} ${P("epilepsy-child", "Epilepsy (child)")}.</li>
<li><b>At-risk adults planning a family:</b> counselling before predictive testing ${r(1)}.</li>
<li><b>Intermediate alleles (27–35):</b> person will not develop HD but children have increased risk ${r(1)}.</li>
<li><b>Older adults with late onset:</b> features may be mistaken for other dementias ${LB.exp("LATE-ONSET HD")}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Chorea and low mood", "Antipsychotic rather than VMAT-2 inhibitor; treat depression; suicide screen " + r(1)],
["Adult child asks for a test 'just to know'", "Genetic counselling first; respect choice not to know " + r(1)],
["Result 37 repeats", "Abnormal with variable penetrance — counsel carefully " + r(1)],
["Late-stage, cannot swallow", "Early-documented wishes guide feeding and end-of-life decisions " + r(1)],
["Restless and pacing on tetrabenazine", "Akathisia — reduce dose or switch " + r(1)]
])}
` },

{ id: "complications", title: "Complications and prognosis", html: `<p>Suicide, falls, swallowing difficulty, severe dementia and dependence. Death usually 13–15 years after symptoms begin ${r(1)}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul>
<li>Each visit: mood and suicide risk, chorea, side effects (sedation, akathisia, parkinsonism), swallowing, weight, falls, carer strain ${r(1)} ${LB.exp("HD REVIEW INTERVAL")}.</li>
<li>Clozapine: frequent WBC counts ${r(1)}.</li>
<li>Revisit advance care planning as disease progresses ${r(1)}.</li>
</ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Chorea + psychiatric change ± family history", [F.s("Exclude drugs, Wilson, other causes"), F.a, F.s("Counsel → CAG repeat test"), F.a, F.d("≥ 36 repeats?"), F.a, F.b([["Yes", F.s("HD: depressed? → antipsychotic; not depressed → VMAT-2 inhibitor; SSRI; suicide screen; plan care")], ["No", F.s("Look for another cause")]]), F.a, F.e("Suicide screen and care planning every visit")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Tetrabenazine in a depressed patient", "Worse depression, suicide", "Screen mood first " + r(1)],
["Testing without counselling", "Psychological harm", "Counsel first " + r(1)],
["Treating only the movements", "Mood and suicide drive outcomes", "Ask every visit " + r(1)],
["Leaving care planning late", "Patient loses capacity", "Discuss early " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Inheritance of Huntington disease?", "Autosomal dominant — 50% risk to each child.")}
${qa("Intern/MO", "What is motor impersistence?", "Inability to sustain a motor act, e.g. tongue protrusion or grip.")}
${qa("Registrar", "CAG count with full penetrance?", "40 or more.")}
${qa("Registrar", "Why avoid VMAT-2 inhibitors in depression?", "They worsen depression and suicidality.")}
${qa("Specialist", "Features of juvenile HD?", "Onset < 20 years with seizures and parkinsonism.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Huntington Disease. Mar 2026, updated Oct 2026. <a href="https://www.merckmanuals.com/professional/neurologic-disorders/movement-and-cerebellar-disorders/huntington-disease" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 — no Huntington section.</li>
<li id="ref-3">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck Huntington disease", "<span class='pass'>Read</span>", "Oct 2026 update"],
["Bhutan STG / NEML", "<span class='pass'>Read</span>", "No section; antipsychotics and fluoxetine listed"],
["Drug doses", "<span class='warn'>Not given</span>", "Source gives titration principle only; use local formulary"],
["Multidisciplinary care, juvenile genetics", "<span class='warn'>Open</span>", "Marked for expert review"]
])}` }
]
});
})();
