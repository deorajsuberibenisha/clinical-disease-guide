/* Developmental coordination disorder (DCD, dyspraxia) — NEW (batch N-307, 22 Dec 2026). Related: adhd, learning-disorders, autism-spectrum-disorder, cerebral-palsy, hypermobility-spectrum-disorder, duchenne-muscular-dystrophy, speech-language-delay, obesity-child, anxiety-depression-child, convergence-insufficiency. Sources (search summaries): Blank R et al. International clinical practice recommendations on the definition, diagnosis, assessment, intervention, and psychosocial aspects of DCD (Dev Med Child Neurol 2019;61:242–285 — EACD; 8 evidence-based + 22 updated recommendations; first to include adolescents/adults; addendum: active video games as adjunct). DSM-5 criteria, MABC-2 thresholds, prevalence, co-occurrence, task-oriented approaches recalled, marked. Calculator: dcdcalc. */
registerPage({
id: "developmental-coordination-disorder",
title: "Developmental coordination disorder (DCD, dyspraxia)",
subtitle: "A neurodevelopmental disorder in which motor coordination is well below expected for age and opportunity, significantly interfering with daily living and school, starting early in development, and not explained by another neurological, visual or intellectual condition (recalled DSM-5 criteria A–D). About 5–6% of school-age children (recalled). 2019 international clinical practice recommendations (EACD; first to cover adolescents and adults; via search summary): structured diagnosis and intervention recommendations. Diagnosis (recalled): History and examination to exclude neurological disease (e.g. muscular dystrophy, cerebral palsy) and visual problems; Standardised motor test (MABC-2 at or below the 16th percentile; at or below the 5th is definite); Questionnaire on functional impact (DCDQ); Usually diagnosed from about age 5; Co-occurrence (recalled): ADHD (about 50%), dyslexia, speech-language disorder, autism, anxiety, low physical activity and obesity. Intervention (recalled; task-oriented approaches such as CO-OP and neuromotor task training recommended over process-oriented ones; active video games as an adjunct, via search summary): OT/physiotherapy; School adjustments: keyboard use, extra time, PE adaptations; Promote participation in physical activity;",
age: "Children (persists into adulthood)", specs: ["paeds","rehab","neuro"],
keywords: ["developmental coordination disorder","dyspraxia clumsy child","motor coordination delay school","MABC-2 movement assessment battery","DCDQ questionnaire","task-oriented intervention CO-OP","neuromotor task training","handwriting difficulty child","ADHD dyslexia comorbidity motor","occupational therapy coordination","EACD recommendations 2019","adolescents adults DCD"],
related: ["adhd","learning-disorders","autism-spectrum-disorder","cerebral-palsy","hypermobility-spectrum-disorder","duchenne-muscular-dystrophy","speech-language-delay","obesity-child","anxiety-depression-child","convergence-insufficiency"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A school-age child who is persistently clumsy, slow with dressing, handwriting, ball skills or cycling, despite normal intelligence and no neurological disease, may have developmental coordination disorder — exclude neuromuscular, visual and neurological causes, confirm with a standardised motor test and functional questionnaire, screen for ADHD and learning difficulties, and start task-oriented OT/physiotherapy plus school adjustments.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Common</h4><p>~5–6%.</p></div>
<div><h4>Test</h4><p>MABC-2.</p></div>
<div><h4>Exclude</h4><p>Neurological disease.</p></div>
<div><h4>Comorbid</h4><p>ADHD ~50%.</p></div>
<div><h4>Therapy</h4><p>Task-oriented.</p></div>
<div><h4>School</h4><p>Adjustments.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, clumsy children are often labelled lazy — referral to physiotherapy/OT at JDWNRH or regional hospitals and simple classroom adaptations through special educational needs programmes help ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common, under-recognised ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Impaired motor learning and internal modelling (cerebellar/parietal networks).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Terminology (DCD vs dyspraxia).${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Clumsiness, poor handwriting, difficulty with sports, self-care, low self-esteem.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Duchenne MD, CP, ataxia, visual impairment, ADHD alone, hypermobility.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Neurological exam, CK in boys with weakness, vision check, MABC-2, DCDQ.</li></ul>
` },

{ id: "staging", title: "DCD screening tool", html: `
<p>Enter results: the tool checks criteria.</p>
<div class="calc" data-calc="dcdcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Task-oriented therapy; school support.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>None for DCD; treat co-existing ADHD per guideline.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Adolescents/adults: driving, work adjustments.</li><li>Preterm-born: higher risk.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Boy, clumsy, Gowers sign", "CK — not DCD until excluded"],["Messy handwriting, slow writing", "Keyboard/extra time"],["Child avoids sport, low mood", "Participation + mental health support"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Low self-esteem, anxiety, obesity, academic difficulty.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review progress at school transitions.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Clumsy child", [F.s("Neuro/vision exam"), F.a, F.d("Other cause found?"), F.b([["No", F.e("MABC-2 + DCDQ → DCD; OT/physio")], ["Yes", F.e("Treat cause")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Missing Duchenne", "Delayed diagnosis", "CK in boys"],["Labelling lazy", "Low self-esteem", "Recognise DCD"],["Ignoring ADHD", "Partial help", "Screen comorbidity"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Another name?", "Dyspraxia.")}
${qa("Intern/MO", "Standard motor test?", "MABC-2.")}
${qa("Specialist", "Preferred intervention type?", "Task-oriented (e.g. CO-OP).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Blank R et al. DCD international recommendations (2019) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6850610/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">DCD recommendations addendum (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7839484/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">DSM-5 DCD criteria (recalled). <a href="https://www.psychiatry.org/" target="_blank" rel="noopener">APA</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Guideline existence/scope", "<span class='warn'>Search summary</span>", "EACD 2019"],["Criteria, thresholds, therapy", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "dcdcalc"]], "qc")}
` }
]
});
