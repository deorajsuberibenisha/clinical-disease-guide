/* Writer's cramp (task-specific hand dystonia) — NEW (batch N-388, 22 Dec 2026). Related: dystonia, tremor-adult, carpal-tunnel-adult, parkinsons-adult, laryngeal-dystonia, blepharospasm, hand-pain-approach, hand-osteoarthritis, hemifacial-spasm, hand-elbow-tendinopathy. Sources (search summaries): Botulinum toxin in writer's cramp and musician's dystonia review (Toxins 2021, PMC8708945 — 6 controlled studies, ~73% improvement); systematic review (Ann Mov Disord 2022 — effective, challenging indication); RCT and 1-year follow-up (PubMed 17185301 — weakness, continuation); PMC4782588, PMC4445187, PMC2652841 reviews (options, prognosis, complex forms). Clinical features, simple vs dystonic, onset age, spread, differentials, adaptive strategies, oral drugs, retraining recalled, marked. Calculator: wccalc. */
registerPage({
id: "writers-cramp",
title: "Writer's cramp (task-specific hand dystonia)",
subtitle: "Reviews and RCT (via search summary): botulinum toxin is effective — six controlled studies (139 patients), about 73% improved; writer's cramp is among the most challenging toxin indications because writing is complex; placebo-controlled trial — hand weakness is the main side effect but most patients choose to continue; other options — oral drugs, neurosurgical procedures and adaptive strategies; prognosis varies with body part and task; complex forms affect several manual tasks from onset. Recalled: focal dystonia triggered by writing — cramping, abnormal posture of fingers/wrist, tremor, slowed writing, excessive grip; simple (writing only) vs dystonic (other tasks); onset 30–50 years; normal neurological exam otherwise; may spread to other hand (learning to write with other hand — mirror dystonia); differentials — carpal tunnel, arthritis, essential tremor, Parkinson disease (micrographia), stroke, overuse; EMG-guided toxin into flexors; adaptive pens (thick grip), changing writing posture, typing; oral trihexyphenidyl limited by side effects; sensory-motor retraining; occupational therapy; rarely spontaneous remission;",
age: "Adults (30–50 years)", specs: ["neuro","rehab"],
keywords: ["writer's cramp","writers cramp","hand cramp when writing","focal hand dystonia","task-specific dystonia","musician's dystonia","hand dystonia writing","difficulty writing cramp","pen grip cramp"],
related: ["dystonia","tremor-adult","carpal-tunnel-adult","parkinsons-adult","laryngeal-dystonia","blepharospasm","hand-pain-approach","hand-osteoarthritis","hemifacial-spasm","hand-elbow-tendinopathy"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Cramping, twisting or shaking of the fingers and wrist that appears only (or mainly) when writing, in an otherwise healthy adult, is writer's cramp — a task-specific focal dystonia, not overuse or anxiety; examine to exclude Parkinson disease, carpal tunnel and arthritis, then offer practical adaptations (thick pen, changed grip, typing), occupational therapy, and botulinum toxin injections into the overactive forearm muscles, which help about three in four people.${r(1,2)}</p>
<div class="glance">
<div><h4>Trigger</h4><p>Writing.</p></div>
<div><h4>Signs</h4><p>Cramp, posture.</p></div>
<div><h4>Exam</h4><p>Otherwise normal.</p></div>
<div><h4>Adapt</h4><p>Thick pen, typing.</p></div>
<div><h4>Treat</h4><p>Botulinum toxin.</p></div>
<div><h4>Side effect</h4><p>Weakness.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, writer's cramp affects teachers, students, clerks and monks copying texts; provide adapted pens and occupational therapy, allow typing or scribes in exams, and refer to neurology at JDWNRH for botulinum toxin where available ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Commonest focal hand dystonia (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Abnormal sensorimotor integration and reduced inhibition in motor cortex/basal ganglia; maladaptive plasticity with repetitive skilled tasks.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Retraining therapies; oral drugs.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Cramp, excessive grip, wrist flexion/extension, finger curling when writing.</li><li>Dystonic tremor; slowed, illegible writing.</li><li>Other tasks affected in complex form.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Parkinson disease, essential tremor, carpal tunnel syndrome, arthritis, stroke, psychogenic.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical diagnosis; writing sample.</li><li>NCS if sensory symptoms; MRI only if atypical; copper studies if under 40.</li></ul>
` },

{ id: "staging", title: "Writer's cramp tool", html: `
<p>Enter features: the tool suggests diagnosis and options.</p>
<div class="calc" data-calc="wccalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Adaptations: thick/weighted pens, different grip, keyboard, voice software.${r(1,2)}</li><li>Occupational therapy, sensorimotor retraining.</li><li>EMG-guided botulinum toxin every 3–4 months.</li><li>Oral trihexyphenidyl (limited).</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Botulinum toxin A; ${dr("trihexyphenidyl")}; ${dr("propranolol")} for dystonic tremor (limited).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Musicians: specialist performing-arts clinics.</li><li>Students: exam adjustments.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Teacher cannot write on board", "OT, toxin, adaptations"],["Weak grip after toxin", "Adjust dose/muscles"],["Micrographia, slowness elsewhere", "Assess for Parkinson disease"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Work disability, spread to other hand, toxin weakness.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Every 3–4 months with toxin.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Hand problem when writing", [F.s("Exam otherwise normal?"), F.a, F.d("Task-specific dystonia?"), F.b([["Yes", F.e("Adapt, OT, toxin")], ["No", F.e("Other cause")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Calling it overuse/anxiety", "No treatment", "Recognise dystonia"],["Missing Parkinson disease", "Wrong diagnosis", "Full neuro exam"],["Learning other hand without warning", "Mirror spread", "Counsel"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Type of disorder?", "Task-specific focal dystonia.")}
${qa("Intern/MO", "Main treatment?", "Botulinum toxin.")}
${qa("Specialist", "Main toxin side effect?", "Hand weakness.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Botulinum toxin in writer's cramp — review (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8708945/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Botulinum toxin for writer's cramp RCT (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/17185301/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Toxin efficacy, side effects", "<span class='warn'>Search summary</span>", "Reviews, RCT"],["Clinical features, adaptations", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "wccalc"]], "qc")}
` }
]
});
