/* Orthorexia nervosa — NEW (batch N-351, 22 Dec 2026). Related: eating-disorders, arfid, ocd-adult, anxiety-adult, body-dysmorphic-disorder, binge-eating-disorder, relative-energy-deficiency-sport, refeeding-syndrome, compulsive-exercise, vitamin-d-deficiency. Sources (search summaries): Definition and diagnostic criteria for orthorexia nervosa: narrative review (PubMed 30414078 — core features: pathological preoccupation, distress on rule-breaking, impairment/malnutrition); Prevalence of ON and diagnostic tools — literature review (PMC8160773 — no reliable prevalence; ORTO-15 false positives); Nutrients 2023 comprehensive review (PMC10490497 — treatment approaches); PMC4340368 (not DSM-5/ICD; egosyntonic); Psychiatric Times (4 proposed criteria sets; Dunn & Bratman 2016). Overlap, risk groups, management, refeeding recalled, marked. Calculator: orthocalc. */
registerPage({
id: "orthorexia-nervosa",
title: "Orthorexia nervosa",
subtitle: "A pathological preoccupation with \"healthy\" or \"pure\" eating: rigid self-imposed dietary rules, distress when they are broken, and malnutrition, weight loss or psychosocial impairment (via search summary). Via search summary: Not in DSM-5 or ICD; there are 4 proposed criteria sets, including Dunn and Bratman 2016; Prevalence data are unreliable; The ORTO-15 questionnaire gives many false positives; Symptoms are egosyntonic, which lowers motivation for treatment; Recalled: Overlaps with anorexia nervosa, OCD and ARFID; Commoner with social media \"clean eating\" content, athletes and health professionals; Management: dietitian-led re-expansion of the diet, CBT/exposure for food fears, treat comorbid OCD or anxiety (SSRI); Assess nutritional deficiencies and the risk of refeeding;",
age: "Adolescents and adults", specs: ["psych"],
keywords: ["orthorexia nervosa","healthy eating obsession","clean eating","ORTO-15","Dunn Bratman criteria","restrictive diet","food purity","eating disorder not otherwise specified","social media diet","malnutrition restrictive eating","CBT eating disorder","dietitian"],
related: ["eating-disorders","arfid","ocd-adult","anxiety-adult","body-dysmorphic-disorder","binge-eating-disorder","relative-energy-deficiency-sport","refeeding-syndrome","compulsive-exercise","vitamin-d-deficiency"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">When "healthy eating" becomes rigid rules about food purity that cause distress when broken, crowd out social life, or lead to weight loss and nutritional deficiency, think orthorexia nervosa: screen for anorexia nervosa, OCD and ARFID, check weight, bloods and refeeding risk, and offer dietitian-led diet re-expansion with CBT and exposure work — remembering that patients often see their eating as virtuous, so motivational engagement matters.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Core</h4><p>Purity rules.</p></div>
<div><h4>Harm</h4><p>Distress, weight loss.</p></div>
<div><h4>Status</h4><p>Not in DSM/ICD.</p></div>
<div><h4>Screen</h4><p>Anorexia, OCD.</p></div>
<div><h4>Treat</h4><p>Dietitian + CBT.</p></div>
<div><h4>Engage</h4><p>Motivational.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, strict dietary restriction may follow religious, traditional-medicine or social-media advice; distinguish culturally meaningful fasting from distressing, impairing rules ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Prevalence uncertain (via search summary) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Perfectionism, anxiety, health fears; food rules reduce anxiety short-term.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Separate disorder vs anorexia/OCD variant.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Hours planning food, elimination of food groups, guilt, social isolation, weight loss.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Anorexia nervosa, ARFID, OCD, coeliac/food allergy, medical causes of weight loss.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>BMI, FBC, electrolytes, phosphate, vitamin B12, D, iron; ECG if underweight.</li></ul>
` },

{ id: "staging", title: "Orthorexia tool", html: `
<p>Enter details: the tool suggests next steps.</p>
<div class="calc" data-calc="orthocalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Dietitian, CBT, treat comorbidity.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No specific drug; ${dr("fluoxetine")} for comorbid OCD/anxiety.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Athletes: check RED-S.</li><li>Adolescents: family involvement.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["BMI < 17.5 or fear of weight gain", "Anorexia nervosa pathway"],["Severe deficiency", "Medical stabilisation"],["Refuses help", "Motivational interviewing"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Malnutrition, osteoporosis, isolation, anxiety.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>2–4 weekly weight and mood.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Rigid healthy eating", [F.s("Weight, distress, impairment"), F.a, F.d("Shape/weight fear?"), F.b([["Yes", F.e("Anorexia pathway")], ["No", F.e("Orthorexia: dietitian + CBT")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Praising the diet", "Reinforces", "Ask distress/impairment"],["Relying on ORTO-15", "False positives", "Clinical assessment"],["Missing anorexia", "Under-treatment", "Ask about weight"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Core feature?", "Preoccupation with healthy/pure food.")}
${qa("Intern/MO", "Official diagnosis?", "No.")}
${qa("Specialist", "Problem with ORTO-15?", "False positives.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ON definition and criteria review (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/30414078/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">ON prevalence and tools review (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8160773/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">ON comprehensive review 2023 (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10490497/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Definition, tools", "<span class='warn'>Search summary</span>", "Reviews"],["Management", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "orthocalc"]], "qc")}
` }
]
});
