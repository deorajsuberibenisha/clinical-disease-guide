/* Compulsive exercise — NEW (batch N-351, 22 Dec 2026). Related: eating-disorders, orthorexia-nervosa, relative-energy-deficiency-sport, stress-fractures, body-dysmorphic-disorder, anabolic-steroid-misuse, ocd-adult, exercise-prescription, rhabdomyolysis, arfid. Sources (search summaries): Dittmer N et al. Compulsive exercise in eating disorders: proposal for a definition and clinical assessment (J Eat Disord 2018; PMC6260729 — core pathologically increased exercise ≥ 6 months, subtypes; clinical interview); exercise obsession fourth subtype letter (PubMed 30988952); Compulsive Exercise Test systematic review (s40337-020-00315-2, PMC7465430 — 24 items, factor structure not confirmed); PMC5386595 (not in ICD/DSM; worse outcomes — hospitalisation, relapse, chronicity, suicidality, drop-out); PubMed 28435339 (sparse treatment; MI + CBT). Red flags, screening, graded return recalled, marked. Calculator: cexcalc. */
registerPage({
id: "compulsive-exercise",
title: "Compulsive exercise",
subtitle: "Driven, rigid, excessive exercise that continues despite injury, illness or harm, done to control weight or shape, regulate mood or avoid guilt. Common in eating disorders and linked to longer admissions, relapse, chronicity, suicidality and drop-out (via search summary). Via search summary: Not an official diagnosis; Assessment: Compulsive Exercise Test (24 items) and the Dittmer clinical interview; Treatment evidence is sparse: motivational interviewing plus CBT; Recalled: Red flags: exercising through injury, withdrawal distress, secret exercise, hours a day; Screen for an eating disorder, RED-S, bone stress injury, bradycardia and arrhythmia; Graded, supervised return to healthy exercise rather than a total ban;",
age: "Adolescents and adults (athletes, eating disorders)", specs: ["psych","rehab"],
keywords: ["compulsive exercise","exercise addiction","driven exercise","Compulsive Exercise Test","eating disorder exercise","exercise dependence","exercise through injury","RED-S","motivational interviewing","CBT exercise","overtraining","bone stress injury"],
related: ["eating-disorders","orthorexia-nervosa","relative-energy-deficiency-sport","stress-fractures","body-dysmorphic-disorder","anabolic-steroid-misuse","ocd-adult","exercise-prescription","rhabdomyolysis","arfid"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Exercise that feels compulsory — done for hours, in secret or through injury and illness, with guilt or agitation when missed — signals compulsive exercise: screen for an eating disorder and RED-S (low weight, missed periods, stress fractures, bradycardia), use motivational interviewing with CBT, and aim for a supervised, graded return to healthy activity rather than a blanket ban, because compulsive exercise predicts relapse and poorer outcomes.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Drive</h4><p>Compelled, rigid.</p></div>
<div><h4>Red flag</h4><p>Through injury.</p></div>
<div><h4>Screen</h4><p>ED, RED-S.</p></div>
<div><h4>Tool</h4><p>CET.</p></div>
<div><h4>Treat</h4><p>MI + CBT.</p></div>
<div><h4>Outcome</h4><p>Relapse risk.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, growing fitness and sports culture among students can hide compulsive exercise; school and sports staff should know the warning signs ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Present in a large share of eating disorders (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Negative reinforcement (avoid guilt/anxiety), weight control, mood regulation.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Addiction vs compulsion framing.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Rigid schedule, exercising while ill, withdrawal distress, social sacrifice.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Healthy high-volume training, bipolar hyperactivity, anorexia nervosa, BDD/muscle dysmorphia.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>BMI, HR, BP lying/standing, ECG, FBC, electrolytes; bone density if amenorrhoea.</li></ul>
` },

{ id: "staging", title: "Compulsive exercise tool", html: `
<p>Enter details: the tool assesses concern.</p>
<div class="calc" data-calc="cexcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>MI, CBT, graded supervised exercise.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No specific drug; ${dr("fluoxetine")} for comorbid depression/OCD.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Athletes: involve sports medicine; return-to-play criteria.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["HR < 50 + low BMI", "Medical admission criteria"],["Stress fracture", "Offload; RED-S work-up"],["Steroid use", "Address anabolic misuse"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Injuries, stress fractures, cardiac risk, relapse.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>2–4 weekly.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Excessive exercise", [F.s("Compulsion? injury? weight"), F.a, F.d("ED/RED-S features?"), F.b([["Yes", F.e("ED team, medical review")], ["No", F.e("MI + CBT, graded plan")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Praising dedication", "Reinforces", "Ask about compulsion"],["Total ban only", "Secret exercise", "Graded plan"],["No cardiac check", "Missed risk", "HR, ECG"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Key red flag?", "Exercising through injury.")}
${qa("Intern/MO", "Screen for?", "Eating disorder, RED-S.")}
${qa("Specialist", "Assessment tool?", "Compulsive Exercise Test.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Compulsive exercise definition proposal (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC6260729/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Compulsive Exercise Test review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7465430/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Compulsive exercise: links, risks (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/28435339/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Definition, outcomes", "<span class='warn'>Search summary</span>", "Reviews"],["Red flags, plan", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "cexcalc"]], "qc")}
` }
]
});
