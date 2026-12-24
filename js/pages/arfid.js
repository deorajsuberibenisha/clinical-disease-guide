/* Avoidant/restrictive food intake disorder (ARFID) — NEW (batch N-292, 22 Dec 2026). Related: eating-disorders, feeding-difficulties-child, autism-spectrum-disorder, binge-eating-disorder, refeeding-syndrome, enteral-tube-feeding, complementary-feeding, anxiety-depression-child, adhd, ocd-adult. Sources (search summaries): DSM-5 ARFID (three example presentations — sensory sensitivity, lack of interest, fear of aversive consequences; failure to meet nutritional needs with low weight, deficiency, supplement dependence and/or psychosocial impairment); Thomas JJ et al. CBT-AR (ages 10+, 4 stages, 20–30 sessions, individual or family-supported; sensory + lack of interest commonest profile); reviews PMC6534269/PMC6281436 (evidence largely clinical experience); MSD Manual. Exclusions, comorbidities, deficiencies and medications recalled, marked. Calculator: arfidcalc. */
registerPage({
id: "arfid",
title: "Avoidant/restrictive food intake disorder (ARFID)",
subtitle: "A feeding and eating disturbance causing persistent failure to meet nutritional needs, with one or more of: weight loss or faltering growth, nutritional deficiency, dependence on supplements or tube feeding, or psychosocial impairment (DSM-5, via search summary). Unlike anorexia nervosa, there is no body image disturbance. Three presentations (DSM-5, via search summary), which can co-occur: Sensory sensitivity (texture, smell, colour); Lack of interest in eating or food; Fear of aversive consequences (choking, vomiting, pain); The combination of sensory sensitivity with lack of interest is common. Associated conditions: autism, ADHD, anxiety, and GI disorders (recalled). Exclusions (recalled): food unavailability, cultural practice, a medical condition fully explaining it, and anorexia or bulimia. Assessment: growth charts or BMI, diet history (number of accepted foods), deficiencies (iron, vitamin B12, vitamin D, zinc, vitamin C causing scurvy, recalled), and medical complications (bradycardia, electrolytes, refeeding risk in severe cases). Treatment: Multidisciplinary: paediatrician, dietitian, psychologist, speech and language therapy or OT for oral-motor and sensory issues; CBT-AR: ages 10 and up, 20–30 sessions in 4 stages, individual or family-supported (via search summary); Family-based approaches for younger children; exposure therapy (food chaining); supplements to correct deficiencies; Severe cases may need admission and tube feeding with refeeding precautions; Medication (off-label): cyproheptadine for appetite, mirtazapine, or an SSRI for anxiety (recalled; weak evidence); Evidence is mostly from clinical experience rather than trial data (via search summary).",
age: "Children and adolescents (also adults)", specs: ["psych","paeds"],
keywords: ["ARFID avoidant restrictive food intake disorder","picky eating severe","sensory sensitivity food texture","fear of choking vomiting after episode","lack of interest in eating","faltering growth selective eating","nutritional deficiency scurvy selective diet","CBT-AR","food chaining exposure","autism selective eating","no body image disturbance","tube feeding refeeding risk"],
related: ["eating-disorders","feeding-difficulties-child","autism-spectrum-disorder","binge-eating-disorder","refeeding-syndrome","enteral-tube-feeding","complementary-feeding","anxiety-depression-child","adhd","ocd-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A child or adult who eats a very narrow range of foods (sensory sensitivity), has little interest in eating or fears choking or vomiting, and is losing weight, deficient or impaired — without body image concerns — has ARFID; check growth, deficiencies and vital signs, and treat with a multidisciplinary team (dietitian, psychologist, SLT/OT), CBT-AR or family-based exposure, and supplements, admitting severe cases.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Types</h4><p>Sensory, interest, fear.</p></div>
<div><h4>Not</h4><p>Body image.</p></div>
<div><h4>Check</h4><p>Growth, deficiency.</p></div>
<div><h4>Therapy</h4><p>CBT-AR.</p></div>
<div><h4>Team</h4><p>MDT.</p></div>
<div><h4>Severe</h4><p>Admit, NG.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Severe selective eating in Bhutanese children, especially those with autism, should be assessed with growth charts and screened for anaemia and vitamin deficiencies; dietitians and paediatricians at JDWNRH and regional hospitals can coordinate care ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Introduced in DSM-5 (2013) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Sensory processing differences, anxiety, conditioned aversion.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Treatment evidence weak.${r(2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Limited diet, slow eating, avoidance, low weight.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Anorexia nervosa, GI disease (EoE, coeliac), oral-motor dysfunction, depression.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FBC, ferritin, B12, folate, vitamin D, zinc, electrolytes, ECG if severe; coeliac serology.</li></ul>
` },

{ id: "staging", title: "ARFID assessment tool", html: `
<p>Enter measurements: the tool grades nutritional risk.</p>
<div class="calc" data-calc="arfidcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>MDT, CBT-AR, supplements.${r(2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Multivitamin/iron supplements; cyproheptadine (off-label); ${dr("fluoxetine")} for comorbid anxiety.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Autism: sensory-focused OT.</li><li>Post-choking: exposure-based therapy.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Eats 5 foods, weight falling", "Dietitian, supplements, CBT-AR"],["Stopped eating solids after choking", "Exposure therapy; exclude organic cause"],["BMI very low, bradycardia", "Admit; refeeding protocol"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Malnutrition, growth failure, scurvy, social impairment.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Growth and bloods every 3 months.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Restrictive eating", [F.s("Body image concern?"), F.a, F.d("No body image issue + nutritional impact?"), F.b([["Yes", F.e("ARFID — MDT, CBT-AR")], ["No", F.e("Consider AN or normal picky eating")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelled picky eater", "Missed deficiency", "Growth + bloods"],["Forced feeding", "Worsens aversion", "Graded exposure"],["Missing scurvy", "Bleeding, pain", "Check vitamin C"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Three presentations?", "Sensory, lack of interest, fear of consequences.")}
${qa("Intern/MO", "Difference from AN?", "No body image disturbance.")}
${qa("Specialist", "Structured therapy?", "CBT-AR.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">MSD Manual. ARFID (via search summary). <a href="https://www.msdmanuals.com/professional/psychiatric-disorders/eating-disorders/avoidant-restrictive-food-intake-disorder-arfid" target="_blank" rel="noopener">MSD</a></li>
<li id="ref-2">Thomas JJ et al. CBT-AR (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6534269/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">ARFID review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6281436/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Definition, CBT-AR", "<span class='warn'>Search summary</span>", "DSM-5, CBT-AR"],["Comorbidities, drugs", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "arfidcalc"]], "qc")}
` }
]
});
