/* Unintentional weight loss in older children and adolescents — NEW (batch N-356, 22 Dec 2026). Related: eating-disorders, ibd-child, coeliac-malabsorption, dka-child, thyroid-child, anxiety-depression-child, tb-child, hiv-child, ftt-child, adolescent-health. Sources (search summaries): Penn Medicine Peds in Practice Adolescent nutrition and malnutrition (weight loss in adolescents — even from overweight — raises ED concern; CBC, iron, inflammatory markers, TSH, chemistry); Contemporary Pediatrics puzzler (intake vs absorption vs utilisation; preserved growth velocity → intake); MSD/Merck Manual Involuntary weight loss (intake commonest; appetite clues; hyperthyroidism; corroborate history; new loss in known chronic disease may be new illness); MedlinePlus (definition ≥ 5% over 6–12 months); Harvard Health (any unexplained weight loss in child warrants review). Glucose same day, coeliac/calprotectin, centiles, psychosocial screen, ED red flags recalled, marked. Calculator: wlchildcalc. */
registerPage({
id: "weight-loss-child",
title: "Unintentional weight loss in older children and adolescents",
subtitle: "Weight loss in a child or teenager is never normal (via search summary). Mechanisms: low intake (most common), malabsorption or increased use. Causes: Eating disorders, even starting from overweight; Depression; IBD, coeliac disease; New type 1 diabetes, hyperthyroidism; TB, HIV; Malignancy; Social factors; Initial tests (via search summary): FBC, iron, inflammatory markers, TSH, chemistry. Recalled: Glucose and urine dipstick (diabetes) on the same day; Coeliac serology, faecal calprotectin; Plot weight and height on centile charts; height velocity falls in chronic organic disease; Ask about food insecurity, bullying, substance use; HEADSS assessment; Low heart rate or orthostasis in eating disorders needs urgent review;",
age: "Children 5–18 years", specs: ["paeds","gi","psych"],
keywords: ["weight loss adolescent","unintentional weight loss child","eating disorder teen","type 1 diabetes weight loss","IBD child weight loss","coeliac disease","hyperthyroidism child","HEADSS","growth chart centiles","tuberculosis child","food insecurity","malignancy child"],
related: ["eating-disorders","ibd-child","coeliac-malabsorption","dka-child","thyroid-child","anxiety-depression-child","tb-child","hiv-child","ftt-child","adolescent-health"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Unexplained weight loss in a child or teenager always needs review: plot weight and height on centile charts, check same-day glucose and urine for new type 1 diabetes, ask about eating, body image, mood, bowel symptoms, cough and night sweats, and screen with FBC, inflammatory markers, coeliac serology, TSH, calprotectin and chemistry — an eating disorder is common even in a previously overweight teen, and a slow pulse or dizziness on standing needs urgent assessment.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Never</h4><p>Normal.</p></div>
<div><h4>Same day</h4><p>Glucose.</p></div>
<div><h4>Common</h4><p>Eating disorder.</p></div>
<div><h4>GI</h4><p>IBD, coeliac.</p></div>
<div><h4>Plot</h4><p>Centiles.</p></div>
<div><h4>Urgent</h4><p>Low HR.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, TB remains an important cause of weight loss in children; ask about contacts and cough and send sputum/gastric aspirate GeneXpert where indicated ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Definition ≥ 5% body weight over 6–12 months (via search summary) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Reduced intake, malabsorption, catabolism, increased requirements.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Breadth of initial tests.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Appetite (high in diabetes/thyroid, low in depression/cancer), GI symptoms, systemic features.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>ED, depression, IBD, coeliac, T1DM, hyperthyroidism, TB, HIV, malignancy, neglect/food insecurity, substance use.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Glucose, urinalysis, FBC, ESR/CRP, U&E, LFT, TSH, coeliac serology, calprotectin, CXR as indicated.</li></ul>
` },

{ id: "staging", title: "Weight loss tool", html: `
<p>Enter values: the tool suggests priorities.</p>
<div class="calc" data-calc="wlchildcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Treat cause; nutrition support.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Cause-specific.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Athletes: RED-S.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Polyuria, thirst, weight loss", "Same-day glucose — DKA risk"],["HR < 50, BMI falling", "ED medical admission criteria"],["Night sweats, nodes", "TB/lymphoma work-up"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Growth failure, delayed puberty, osteoporosis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Weigh every 2–4 weeks.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Weight loss in child/teen", [F.s("Glucose, centiles, history"), F.a, F.d("Restriction/body image?"), F.b([["Yes", F.e("Eating disorder pathway")], ["No", F.e("Organic screen: bloods, calprotectin")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Delaying glucose test", "DKA", "Same day"],["Praising weight loss in overweight teen", "Missed ED", "Ask behaviours"],["Not plotting height", "Missed chronic disease", "Centiles"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Same-day test?", "Glucose.")}
${qa("Intern/MO", "Falling height velocity suggests?", "Organic disease.")}
${qa("Specialist", "ED urgent sign?", "Bradycardia/orthostasis.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Adolescent nutrition and malnutrition (via search summary). <a href="https://www.med.upenn.edu/pedsinpractice/adolescent-nutrition-and-malnutrition" target="_blank" rel="noopener">Penn</a></li>
<li id="ref-2">MSD involuntary weight loss (via search summary). <a href="https://www.msdmanuals.com/professional/special-subjects/nonspecific-symptoms/involuntary-weight-loss" target="_blank" rel="noopener">MSD</a></li>
<li id="ref-3">MedlinePlus unexplained weight loss (via search summary). <a href="https://medlineplus.gov/ency/article/003107.htm" target="_blank" rel="noopener">MedlinePlus</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Causes, tests", "<span class='warn'>Search summary</span>", "Guides"],["Glucose, centiles", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "wlchildcalc"]], "qc")}
` }
]
});
