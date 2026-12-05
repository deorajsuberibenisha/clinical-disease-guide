/* Obsessive-compulsive disorder (and body dysmorphic disorder) — adults, with child notes. NEW page (batch N-29, 5 Dec 2026, session f75a768b).
   Sources read directly 5 Dec 2026: Merck Manual Professional, Obsessive-compulsive disorder (full review Nov 2025, updated Jan 2026: 1–3% prevalence,
   onset ~19–20 y, bimodal peaks ~11 and ~23 y, males in early onset, tic history common; themes harm, contamination, taboo, symmetry; washing,
   checking, counting, ordering, mental rituals; DSM-5-TR criteria >1 h/day or distress/impairment, insight specifier, tic specifier; comorbid anxiety
   50–76%, mood 50–63% (MDD 41%), OCPD 23–32%; suicidal thoughts up to 50%, attempts ~15%; CBT with ERP, cognitive therapy; SSRI preferred over
   clomipramine; higher doses than for depression; augment with atypical antipsychotic (aripiprazole, risperidone), esp. with tics).
   NICE CG31 Recommendations (stepped care; adults mild impairment → low-intensity CBT incl. ERP ≤10 therapist hours; mild-unable/moderate → SSRI or
   intensive CBT (>10 h); severe → SSRI + CBT; SSRIs fluoxetine, fluvoxamine, paroxetine, sertraline, citalopram; BDD → fluoxetine; delay up to 12 weeks;
   monitor suicidality esp. <30 y; dose increase after 4–6 weeks if inadequate; continue ≥12 months; review 12 months after remission; non-response
   at 12 weeks → MDT review → combined → different SSRI or clomipramine → specialist OCD team; no antipsychotic monotherapy; children: guided
   self-help (mild) or CBT with ERP involving family; SSRI licensed in children: fluvoxamine, sertraline). NEML 2025: fluoxetine 20 mg, aripiprazole
   10 mg, risperidone 2 mg listed; sertraline/clomipramine/fluvoxamine not found. STG: no OCD section. Y-BOCS not in sources read — not used. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "ocd-adult",
title: "Obsessive-Compulsive Disorder",
subtitle: "Intrusive thoughts and rituals taking over an hour a day: ERP-based CBT and/or an SSRI at higher doses, 12 weeks before judging, 12 months after response",
age: "Adult (child notes)", specs: ["psych"],
keywords: ["OCD", "obsessive compulsive disorder", "obsessions", "compulsions", "rituals", "checking", "hand washing", "contamination fear", "intrusive thoughts", "exposure and response prevention", "ERP", "body dysmorphic disorder", "BDD", "hoarding", "trichotillomania", "clomipramine", "SSRI high dose", "tics"],
related: ["anxiety-adult", "depression-adult", "ptsd-adult", "psychosis-adult", "somatic-symptom-adult", "eating-disorders", "adhd-autism-child", "bipolar-adult"],
updated: "5 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">OCD means unwanted intrusive thoughts (obsessions) and repetitive acts or mental rituals (compulsions) done to reduce the anxiety. It takes more than an hour a day or causes real distress or impairment. It affects 1–3% of people and usually starts around age 19–20 ${r(1)}.</p>
<div class="glance">
<div><h4>Ask</h4><p>"Do you have thoughts you can't get rid of? Do you wash, check, count or arrange things over and over?" — people hide it ${r(1)}.</p></div>
<div><h4>Treat</h4><p>CBT with exposure and response prevention (ERP) and/or an SSRI; both for severe OCD ${r(1)} ${r(2)}.</p></div>
<div><h4>Patience</h4><p>SSRI effect may take up to 12 weeks; often higher doses than for depression; continue ≥12 months ${r(1)} ${r(2)}.</p></div>
<div><h4>Risk</h4><p>Up to half have suicidal thoughts, ~15% attempt — ask, especially with depression ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No OCD section was found in the Bhutan STG. Fluoxetine 20 mg is on the NEML 2025; sertraline, fluvoxamine and clomipramine were not found ${r(3)}. Aripiprazole and risperidone (augmentation) are listed ${r(3)}. Religious or purity rituals are normal — OCD is when rituals are excessive, distressing, and felt as unwanted ${LB.loc()}.</p>`)}
` },

{ id: "overview", title: "Features and types", html: `
${tbl(["Theme", "Typical obsession", "Typical compulsion " + r(1)], [
["Contamination", "Germs, dirt, illness", "Washing, showering for hours"],
["Harm / doubt", "Fire, burglary, harming someone", "Checking stove/locks many times"],
["Taboo thoughts", "Aggressive, sexual, religious", "Mental rituals: praying, repeating words"],
["Symmetry", "Things must be 'just right'", "Ordering, arranging, counting"]
])}
<p>Insight ranges from good to absent (delusional conviction) ${r(1)}. Related disorders: body dysmorphic disorder (BDD), hoarding ${r(2)}. Many have past/current tics; early onset is commoner in boys ${r(1)}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `${F.chart("OCD cycle", [F.s("Intrusive thought (e.g. 'my hands are contaminated')"), F.a, F.s("Anxiety / distress"), F.a, F.s("Compulsion (wash, check) → brief relief"), F.a, F.s("Relief reinforces ritual; avoidance grows"), F.a, F.e("ERP breaks the loop: face the trigger, do not perform the ritual")])} <p>${r(1)} Serotonergic drugs help; tic-related OCD responds better to added antipsychotic ${r(1)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["First treatment", "NICE: by impairment — low-intensity CBT (mild), SSRI or intensive CBT (moderate), both (severe) " + r(2) + "; Merck: CBT or medication, combine if severe " + r(1)],
["Augmentation", "Merck: atypical antipsychotic best supported; buspirone, memantine, N-acetylcysteine 'promising' " + r(1) + "; NICE: no antipsychotic monotherapy " + r(2)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Time-consuming rituals (&gt;1 h/day), distress, avoidance; relatives often drawn into rituals or reassurance ${r(1)} ${r(2)}.</li>
<li>May present indirectly: chapped hands (dermatology), repeated reassurance-seeking about illness, lateness, school/work decline ${r(1)} ${LB.exp("INDIRECT PRESENTATIONS STANDARD")}.</li>
<li>Comorbid anxiety (50–76%), depression (50–63%), obsessive-compulsive personality (23–32%) ${r(1)}.</li>
</ul>
<h3>The typical patient</h3>
<p>A 24-year-old teacher spends 3 hours a day washing after touching door handles; her hands are cracked and she is late for work. She knows the fear is excessive. → OCD with good insight, moderate impairment: offer SSRI or intensive CBT with ERP; screen for depression and suicidality ${r(1)} ${r(2)}.</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Generalised anxiety", "Worries about real-life problems, not rituals " + P("anxiety-adult", "Anxiety") + " " + LB.exp("STANDARD")],
["Depressive rumination", "Gloomy brooding, not resisted, no ritual " + P("depression-adult", "Depression") + " " + LB.exp("STANDARD")],
["Psychosis", "Thoughts experienced as external, other psychotic features; OCD with absent insight still has typical themes " + r(1) + " " + P("psychosis-adult", "Psychosis")],
["Obsessive-compulsive personality", "Perfectionism, rigidity, valued not unwanted " + r(1)],
["Tic disorder", "Brief movements/sounds, not anxiety-driven (often co-exists) " + r(1)],
["Organic (basal ganglia stroke, drug)", "Late onset, neuro signs " + r(1)]
])}
` },

{ id: "invest", title: "Assessment and tests", html: `
<ul>
<li>Clinical diagnosis: obsessions/compulsions, time per day, distress, functioning, insight, tics ${r(1)}.</li>
<li>Rate functional impairment (mild/moderate/severe) — drives NICE stepped care ${r(2)}.</li>
<li>Screen depression, suicide risk, substance use; impact on family/dependent children ${r(1)} ${r(2)}.</li>
<li>General medical evaluation to exclude other causes (new late onset, neurological signs) ${r(1)}.</li>
</ul>
` },

{ id: "staging", title: "OCD stepped-care helper", html: `<div class="calc" data-calc="ocdstep"></div>` },

{ id: "manage", title: "Management", html: `
<h3>Psychological ${r(1)} ${r(2)}</h3>
<ul>
<li>CBT with ERP: graded exposure to triggers while resisting rituals; add cognitive therapy for long-term benefit. Mild impairment: low-intensity (≤10 therapist hours, self-help, telephone or group).</li>
<li>Obsessions without overt rituals: CBT targeting mental rituals. Involve a family member as co-therapist where appropriate; home-based treatment if housebound.</li>
</ul>
<h3>Medicines ${r(2)}</h3>
<ul>
<li>SSRI: ${dr("fluoxetine")}, fluvoxamine, sertraline, paroxetine or citalopram (fluoxetine for BDD). Often higher doses than for depression ${r(1)}.</li>
<li>Explain: not addictive, withdrawal on stopping, side effects (early anxiety, akathisia, suicidal thoughts — monitor closely in first weeks, especially under 30 y), effect may take up to 12 weeks.</li>
<li>Inadequate response after 4–6 weeks without side effects: increase dose gradually per product label. Doses: per drug library ${LB.exp("DOSES NOT IN SOURCE")}.</li>
<li>Responding: continue ≥12 months; review 12 months after remission.</li>
</ul>
<h3>Poor response ${r(2)} ${r(1)}</h3>
<ul>
<li>No response at 12 weeks (SSRI) or after &gt;10 h CBT → MDT review → combine SSRI + CBT → different SSRI or clomipramine → specialist OCD team.</li>
<li>Augmentation (specialist): aripiprazole or ${dr("risperidone")}, especially with tics ${r(1)}. No antipsychotic alone ${r(2)}.</li>
<li>Avoid as treatment for OCD: SNRIs, MAOIs, long-term anxiolytics ${r(2)}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use", "NEML 2025"], [
[dr("fluoxetine"), "First-line SSRI; BDD " + r(2), "Listed (20 mg) " + r(3)],
["Sertraline", "First-line SSRI; licensed in children " + r(2), "Not found"],
["Fluvoxamine", "First-line SSRI; licensed in children " + r(2), "Not found"],
["Clomipramine", "After ≥1 SSRI fails " + r(2), "Not found"],
["Aripiprazole" + " / " + dr("risperidone"), "Augmentation of SSRI (specialist) " + r(1), "Listed " + r(3)]
])}
` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Children/young people:</b> CBT with ERP involving family is first choice; guided self-help for mild; SSRI (sertraline, fluvoxamine licensed) with careful monitoring if CBT declined or not working ${r(2)} ${P("adhd-autism-child", "Child neurodevelopment")}.</li>
<li><b>Comorbid depression:</b> higher suicide risk — closer follow-up ${r(1)} ${r(2)}.</li>
<li><b>Pregnancy:</b> weigh SSRI risks/benefits with specialist ${LB.exp("NOT IN SOURCES READ")}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Restless, agitated 2 weeks after starting SSRI", "Akathisia/activation — review drug, ask about suicidal thoughts; switch SSRI if prolonged " + r(2)],
["Family does the checking for the patient", "Involve family in ERP; reduce accommodation " + r(2)],
["No response after 12 weeks of SSRI", "Check adherence, alcohol/drugs; MDT review; combine with CBT " + r(2)],
["Intrusive thoughts of harming a baby in a new mother", "Usually ego-dystonic OCD-type thoughts — assess carefully, do not dismiss " + LB.exp("STANDARD")]
])}
` },

{ id: "complications", title: "Complications", html: `<p>Depression, suicide attempts (~15%), relationship and work/school breakdown, skin damage from washing, isolation; housebound in severe cases ${r(1)} ${r(2)}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>See regularly in the first weeks of SSRI; monitor around every dose change ${r(2)}.</li><li>Continue treatment ≥12 months; taper slowly when stopping ${r(2)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("OCD stepped care (adults)", [F.s("Diagnose, rate impairment, screen depression/suicide"), F.a, F.d("Impairment?"), F.a, F.b([["Mild", F.s("Low-intensity CBT + ERP")], ["Moderate", F.s("SSRI or intensive CBT + ERP")], ["Severe", F.s("SSRI + CBT")]]), F.a, F.s("No response at 12 weeks → combine → other SSRI / clomipramine"), F.a, F.e("Specialist OCD team; antipsychotic augmentation")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Stopping SSRI at 4 weeks 'not working'", "Response may take 12 weeks", "Explain the delay " + r(2)],
["Reassuring repeatedly", "Reassurance acts as a ritual", "Use ERP principles " + LB.exp("STANDARD")],
["Labelling as psychosis", "Wrong treatment", "Check insight and typical themes " + r(1)],
["Antipsychotic alone", "Ineffective for OCD", "Only as SSRI add-on " + r(2)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Time criterion for OCD?", "More than 1 hour a day, or significant distress/impairment.")}
${qa("Intern/MO", "Core psychological treatment?", "CBT with exposure and response prevention.")}
${qa("Registrar", "SSRI of choice for body dysmorphic disorder (NICE)?", "Fluoxetine.")}
${qa("Specialist", "Which patients respond better to antipsychotic augmentation?", "Those with current or past tics.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Obsessive-compulsive disorder (OCD). Full review Nov 2025. <a href="https://www.merckmanuals.com/professional/psychiatric-disorders/obsessive-compulsive-and-related-disorders/obsessive-compulsive-disorder-ocd" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">NICE. Obsessive-compulsive disorder and body dysmorphic disorder: treatment (CG31), Recommendations. <a href="https://www.nice.org.uk/guidance/cg31/chapter/Recommendations" target="_blank" rel="noopener">nice.org.uk</a></li>
<li id="ref-3">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck OCD", "<span class='pass'>Read</span>", "Nov 2025"], ["NICE CG31", "<span class='pass'>Read</span>", "Recommendations"], ["Y-BOCS", "<span class='unv'>Not used</span>", "Not in sources"], ["SSRI doses", "<span class='unv'>Not in source</span>", "Marked"]], "qc")}` }
]
});
})();
