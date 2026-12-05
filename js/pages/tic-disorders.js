/* Tic disorders and Tourette syndrome. NEW disease (batch N-40 part 2, 5 Dec 2026).
   Sources read directly: Merck Manual Professional — Tic disorders and Tourette syndrome in children and adolescents (Victorio, Apr
   2025/Jan 2026: sudden rapid non-rhythmic movements or sounds; Tourette 3–9/1000 children; male:female 3:1; onset < 18, typically 4–6
   years, peak 10–12, decrease in adolescence, most disappear, about 1% persist into adulthood; genetic; comorbid ADHD (most common),
   OCD, anxiety, learning disorders, often more disabling than tics; stimulants may unmask tics; secondary tics rare (stimulants,
   PANDAS — controversial); DSM-5-TR provisional < 1 year, persistent motor or vocal > 1 year, Tourette both > 1 year, onset < 18;
   simple and complex tics, coprolalia, echolalia, echopraxia; premonitory urge; brief suppression; worse with stress, fatigue,
   relaxation; rarely in sleep; diagnosis clinical; treat only if interfering with activities or self-image — education, school
   support, CBIT (habit reversal); alpha-agonists clonidine and guanfacine at bedtime, especially with ADHD; antipsychotics second line
   — aripiprazole, haloperidol, pimozide; lowest dose, taper as tics wane; treat comorbidities — low-dose stimulants or atomoxetine
   for ADHD, SSRI for OCD). Roessner et al., ESSTS European guideline v2.0 Part III pharmacological, Eur Child Adolesc Psychiatry 2022
   (full text via Springer: psychoeducation and behavioural therapy first; drugs when behavioural therapy not effective, available or
   feasible; aripiprazole drug of first choice in children and adults by expert survey, better adverse-effect profile; haloperidol
   only for selected severe resistant cases; guanfacine adverse effects — sedation, headache, fatigue; behavioural therapy first-line
   for comorbid OCD). Bhutan: STG 2024 no section. NEML 2025: aripiprazole 10 mg, risperidone 2 mg, haloperidol injection; clonidine,
   guanfacine, pimozide not listed. */
registerPage({
id: "tic-disorders",
title: "Tic Disorders and Tourette Syndrome",
subtitle: "Sudden, repeated movements (blinking, shrugging, head jerks) or sounds (sniffing, throat clearing, grunting) starting in childhood. Tourette syndrome means both motor and vocal tics for more than a year. Tics peak around 10–12 years and usually fade in adolescence. Explain and reassure first; treat only if tics interfere — behavioural therapy (habit reversal, CBIT) before medicine. ADHD, OCD and anxiety are common and often matter more",
age: "Children and adolescents (onset before 18; usually 4–6 years)", specs: ["paeds", "neuro", "psych"],
keywords: ["tics", "tic disorder", "Tourette syndrome", "Tourette's", "Gilles de la Tourette", "motor tics", "vocal tics", "eye blinking tic", "throat clearing tic", "coprolalia", "echolalia", "habit reversal", "CBIT", "provisional tic disorder", "chronic tic disorder", "PANDAS"],
related: ["adhd-autism-child", "ocd-adult", "stammering", "learning-disorders", "epilepsy-child", "anxiety-adult"],
updated: "5 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">A tic is a sudden, rapid, repeated, <b>non-rhythmic</b> movement or sound. Tics are common in children and are not deliberate misbehaviour (Merck).${r(1)}</p>
<div class="glance">
<div><h4>How common</h4><p>Tourette syndrome 3–9 per 1000 children; boys 3 : 1 (Merck).</p></div>
<div><h4>Course</h4><p>Start at 4–6 years, worst at 10–12, usually fade in adolescence.</p></div>
<div><h4>Types</h4><p>Provisional (&lt; 1 year); persistent motor <i>or</i> vocal (&gt; 1 year); Tourette (both, &gt; 1 year).</p></div>
<div><h4>Clues</h4><p>Urge before the tic, brief suppression possible, worse with stress, tiredness or watching TV.</p></div>
<div><h4>Treat</h4><p>Education and school support; <b>CBIT / habit reversal</b>; medicine only if disabling.</p></div>
<div><h4>Look for</h4><p>ADHD (commonest), OCD, anxiety, learning disorders.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan STG 2024 has no section. NEML 2025 has <b>aripiprazole 10 mg</b> and <b>risperidone 2 mg</b>; clonidine and guanfacine are not listed. Most children need only explanation; teachers and classmates understanding that tics are involuntary helps more than medicine. Tics are not caused by spirits or bad behaviour. Refer disabling tics to a paediatrician or psychiatrist. ${LB.bt()}</p>`)}
` },

{ id: "overview", title: "Classification", html: `
${tbl(["Disorder (DSM-5-TR)", "Definition (Merck)"], [
["Provisional tic disorder", "Motor and/or vocal tics for less than 1 year"],
["Persistent (chronic) tic disorder", "Motor <b>or</b> vocal tics (not both) for more than 1 year"],
["Tourette syndrome", "Both motor and vocal tics for more than 1 year"],
["All", "Onset before 18; not due to a substance (e.g. cocaine) or another disease (e.g. Huntington disease, encephalitis)"]])}
${tbl(["Tic", "Motor", "Vocal"], [
["Simple", "Blinking, grimacing, head jerk, shoulder shrug", "Sniffing, throat clearing, grunting, barking"],
["Complex", "Combined movements; copropraxia (obscene gestures); echopraxia (copying movements)", "Coprolalia (obscene words); echolalia (repeating words)"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Tic cycle", [F.s("Inherited basal ganglia circuit difference"), F.a, F.e("Premonitory urge (itch-like feeling)"), F.a, F.e("Tic relieves the urge"), F.a, F.d("Stress, fatigue, excitement, relaxation"), F.a, F.e("More tics"), F.a, F.ok("Habit reversal teaches a competing response to the urge")])}
<p>Tics run in families, sometimes in a dominant pattern with incomplete penetrance (Merck). Stimulants for ADHD may bring out tics in children with an underlying tendency.${r(1)}</p>
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck 2025", "ESSTS 2022", "This guide"], [
["First-line medicine", "Alpha-agonists (clonidine, guanfacine), especially with ADHD", "Aripiprazole first choice (expert survey); alpha-agonists when ADHD coexists", "Aripiprazole (NEML) if medicine is needed; clonidine where available with ADHD"],
["Behavioural therapy", "CBIT should be strongly considered", "Psychoeducation and behavioural therapy first", "Behavioural therapy before medicine"],
["Haloperidol", "Option", "Only for selected severe resistant cases", "Avoid routine use"],
["PANDAS", "Many do not regard it as distinct", "—", "Do not give long-term antibiotics for tics"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>The same set of tics at a time, changing in type and severity over months; may occur many times an hour then nearly disappear for months (Merck).${r(1)}</li>
<li>A <b>premonitory urge</b> before the tic; brief voluntary suppression for seconds to minutes.</li>
<li>Worse with stress and tiredness; often most obvious when relaxed (watching TV); less when absorbed in a task; rarely during sleep.</li>
<li>Coprolalia is uncommon but very disabling when present.</li>
<li>Ask about attention, hyperactivity, obsessions, compulsions, anxiety, mood, school progress, bullying.</li>
</ul>
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Stereotypies (e.g. in autism)", "Rhythmic, patterned, start earlier, no urge"],
["Compulsions (OCD)", "Done to relieve a specific fear or 'just right' feeling"],
["Myoclonus or seizures", "No urge, no suppression; consciousness may be affected"],
["Chorea (e.g. Sydenham after rheumatic fever)", "Flowing, random movements, weakness, recent sore throat"],
["Medicine-induced (stimulants) or drug use", "Started with the medicine or drug (Merck)"],
["Allergic sniffing, eye problems", "Itch, rash, red eyes"]])}
` },

{ id: "invest", title: "Investigations", html: `<p>Diagnosis is <b>clinical</b>; it may take watching over time to separate a provisional tic disorder from Tourette syndrome (Merck). Tests are not routine — consider them only for atypical features (e.g. EEG if seizures are suspected; ASO titre and cardiac review if chorea suggests rheumatic fever). A short phone video of the tics helps.${r(1)}</p>` },

{ id: "staging", title: "Tic disorder tool", html: `
<p>Choose the tic types and duration; the tool gives the DSM-5-TR category and a treatment step.</p>
<div class="calc" data-calc="ticcheck"></div>
` },

{ id: "manage", title: "Management", html: `
<h4>Step 1 — everyone</h4>
<ul>
<li><b>Psychoeducation</b>: explain that tics are involuntary, common, and usually improve in adolescence; avoid drawing attention to tics or punishing them (Merck; ESSTS).${r(1)}${r(2)}</li>
<li><b>School</b>: tell teachers; help classmates understand; allow breaks and extra exam time if needed.</li>
<li>Look for and treat <b>ADHD, OCD, anxiety, learning disorders</b> — often more important than the tics (Merck).</li>
</ul>
<h4>Step 2 — tics interfering with daily life or self-image</h4>
<ul>
<li><b>CBIT</b> (comprehensive behavioural intervention for tics) including <b>habit reversal</b>: awareness of the urge and a competing movement, with relaxation (Merck; ESSTS first-line).</li>
</ul>
<h4>Step 3 — medicine (specialist), if behavioural therapy is not enough or not available</h4>
<ul>
<li><b>Aripiprazole</b> (NEML) — ESSTS first choice; or risperidone (NEML).${r(2)}</li>
<li><b>Clonidine or guanfacine</b> at bedtime, increased slowly — preferred with ADHD (Merck); not on NEML.</li>
<li>Use the lowest dose that makes tics tolerable; taper as tics wane (Merck). Treatment does not change the natural course.</li>
</ul>
<h4>Comorbidities (Merck)</h4>
<p>ADHD: low-dose stimulants can be used, or atomoxetine; OCD: behavioural therapy first, SSRI if needed.</p>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Medicine", "Use", "Notes"], [
["Aripiprazole (NEML 10 mg)", "First-choice drug for tics (ESSTS)", "Weight gain, akathisia, nausea; specialist dosing"],
[dr("risperidone") + " (NEML 2 mg)", "Alternative antipsychotic (Merck lists antipsychotics)", "Weight gain, raised prolactin"],
["Clonidine, guanfacine (not NEML)", "Tics with ADHD (Merck)", "Sedation, fatigue, headache; low blood pressure uncommon"],
[dr("haloperidol"), "Severe resistant tics only (ESSTS)", "Parkinsonism, apathy, QT prolongation"],
[dr("fluoxetine"), "Comorbid OCD after behavioural therapy (Merck; ESSTS)", "—"]])}
<p>Doses: specialist and drug cards (<span class='unv'>Not read</span> in two sources).</p>
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Children on stimulants for ADHD", "Tics may appear; low-dose stimulant can often continue; atomoxetine is an alternative (Merck)"],
["Adolescents", "Tics usually lessen; depression, bipolar disorder and substance use may emerge (Merck)"],
["Adults with persisting tics", "About 1% of children (Merck); same treatment principles"],
["Sudden explosive onset with OCD after sore throat", "PANDAS is debated; assess carefully (Merck)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["7-year-old blinks and sniffs for 3 months; teacher thinks he is naughty", "Provisional tic disorder — explain, inform school, review"],
["12-year-old with Tourette teased at school, low mood", "School support, CBIT, screen for depression and anxiety"],
["Child on methylphenidate develops tics", "Review dose; alternatives for ADHD; specialist"],
["Painful neck tics causing injury", "Specialist; medicine (aripiprazole) with behavioural therapy"]])}
` },

{ id: "complications", title: "Complications", html: `<ul><li>Bullying, social isolation, low self-esteem</li><li>Pain or injury from forceful tics</li><li>School difficulties (often from ADHD or learning disorder)</li><li>Medicine side effects (weight gain, sedation, movement disorders)</li></ul>` },

{ id: "followup", title: "Follow-up", html: `<p>Tics wax and wane, so judge treatment over time — natural improvement can look like a response to treatment (Merck). Review comorbidities and school progress; taper medicine as tics settle.</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Basal ganglia and related structures", src: "images/basal-ganglia.svg", mod: "Diagram", ctx: "Side view of the brain", loc: "Deep brain nuclei", find: "Globus pallidus, thalamus, substantia nigra and cerebellum", interp: "Tics arise from differences in basal ganglia circuits; dopamine-blocking drugs reduce tics", by: "John Henkel (FDA); Leevanjackson", page: "https://commons.wikimedia.org/wiki/File:Basal_Ganglia_and_Related_Structures.svg", lic: "Public domain" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Child with tics", [F.d("Atypical: rhythmic, no urge, loss of awareness, chorea?"), F.a, F.b([["Yes", F.e("Consider other movement disorders or seizures")], ["No", F.s("Tic disorder")]]), F.a, F.ok("Explain, school support, look for ADHD/OCD/anxiety"), F.a, F.d("Tics interfere with life or self-image?"), F.a, F.b([["No", F.ok("Watchful waiting")], ["Yes", F.e("CBIT → medicine (aripiprazole; clonidine if ADHD)")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Punishing tics", "Stress worsens tics", "Explain they are involuntary"],
["Medicating mild tics", "Side effects; no change in course", "Treat only if interfering"],
["Ignoring ADHD or OCD", "Often the main problem", "Screen every child"],
["Judging treatment after 2 weeks", "Tics wax and wane", "Review over months"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Definition of Tourette syndrome?", "Both motor and vocal tics for more than 1 year, onset before 18.")}
${qa("Intern/MO", "Most common comorbidity?", "ADHD.")}
${qa("Intern/MO", "First-line treatment for interfering tics?", "Behavioural therapy (CBIT/habit reversal).")}
${qa("Specialist", "Which drug did European experts rank first?", "Aripiprazole.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Victorio MC. Tic disorders and Tourette syndrome in children and adolescents. Merck Manual Professional Version. 2025. <a href="https://www.merckmanuals.com/professional/pediatrics/neurologic-disorders-in-children/tic-disorders-and-tourette-syndrome-in-children-and-adolescents" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Roessner V, Eichele H, Stern JS, et al. European clinical guidelines for Tourette syndrome and other tic disorders — version 2.0. Part III: pharmacological treatment. Eur Child Adolesc Psychiatry 2022;31(3):425-441. <a href="https://doi.org/10.1007/s00787-021-01899-z" target="_blank" rel="noopener">doi:10.1007/s00787-021-01899-z</a></li>
<li id="ref-3">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck 2025", "<span class='pass'>Read directly</span>", "Full chapter"],
["ESSTS 2022 Part III", "<span class='pass'>Read directly</span>", "Full text (Springer open access)"],
["Behavioural therapy first", "<span class='pass'>2 sources</span>", "Merck + ESSTS"],
["Drug doses", "<span class='unv'>Not read</span>", "Neither source gives doses for children"],
["Bhutan STG", "<span class='pass'>Checked</span>", "No section; NEML 2025 checked"],
["DOIs", "<span class='pass'>Verified</span>", "Crossref"],
["Calculator", "<span class='pass'>Tested</span>", "ticcheck"]], "qc")}` }
]
});
