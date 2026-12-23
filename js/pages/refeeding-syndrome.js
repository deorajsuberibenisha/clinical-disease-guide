/* Refeeding syndrome — NEW (batch N-186, 22 Dec 2026). Related: nutrition-adult, enteral-tube-feeding, eating-disorders, malnutrition-older, alcohol-adult, wernicke-encephalopathy, sam-child, potassium-adult, bariatric-surgery-aftercare. Sources (search summaries): NICE CG32 Nutrition support for adults (recommendations, Box 1 high-risk criteria): BMI &lt; 16, unintentional weight loss &gt; 15% in 3–6 months, little/no intake &gt; 10 days, low K⁺/PO₄/Mg before feeding; or two of BMI &lt; 18.5, weight loss &gt; 10%, intake &gt; 5 days, alcohol/drugs (insulin, chemotherapy, antacids, diuretics). ASPEN 2020 consensus (PMC7843537; Da Silva et al.): definition and updated risk criteria; thiamine 2 mg/kg to max 100–200 mg/day. BAPEN 2024 guidance on thiamine replacement: give thiamine before nutrition in high/extremely high risk. NHS Highland/Scotland refeeding guidelines; Intern Emerg Med 2020 (s11739-020-02525-7); PMC2440847 (Mehanna BMJ 2008). 10 kcal/kg/day (5 kcal/kg extreme: BMI &lt; 14 or no intake &gt; 15 days), increase over 4–7 days, PO₄/K⁺/Mg replacement doses, daily bloods for first 3–5 days, fluid balance, cardiac monitoring, WHO SAM F-75 approach recalled, marked. Calculator: refeedcalc. */
registerPage({
id: "refeeding-syndrome",
title: "Refeeding syndrome",
subtitle: "Refeeding syndrome is a potentially fatal shift of fluid and electrolytes, chiefly hypophosphataemia, hypokalaemia and hypomagnesaemia with thiamine deficiency and salt and water retention, when nutrition restarts after starvation. It can cause arrhythmia, heart failure, respiratory failure, seizures, Wernicke encephalopathy and death. NICE CG32 high-risk criteria include BMI < 16, more than 15% weight loss in 3–6 months, little intake for over 10 days, and low electrolytes before feeding. Give thiamine before feeding, start energy slowly (10 kcal/kg/day, or 5 in extreme risk), and replace and monitor electrolytes daily.",
age: "Adults and children with malnutrition, anorexia, alcohol use, critical illness", specs: ["medicine","gi","psych","paeds"],
keywords: ["refeeding syndrome","hypophosphataemia","refeeding risk","NICE CG32","ASPEN refeeding","thiamine before feeding","10 kcal/kg","malnutrition feeding","anorexia nervosa refeeding","starvation","electrolyte monitoring nutrition","severe acute malnutrition feeding"],
related: ["nutrition-adult","enteral-tube-feeding","eating-disorders","alcohol-adult","wernicke-encephalopathy","sam-child","potassium-adult","bariatric-surgery-aftercare"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">NICE high risk: BMI &lt; 16, &gt; 15% weight loss, &gt; 10 days little intake, or low electrolytes;${r(1)} thiamine before feeding;${r(3)} start ~10 kcal/kg/day and monitor electrolytes daily.${r(1)}</p>
<div class="glance">
<div><h4>Key ion</h4><p>Phosphate.</p></div>
<div><h4>Before</h4><p>Thiamine.</p></div>
<div><h4>Start</h4><p>10 kcal/kg/day.</p></div>
<div><h4>Extreme</h4><p>5 kcal/kg/day.</p></div>
<div><h4>Monitor</h4><p>PO₄, K, Mg daily.</p></div>
<div><h4>Watch</h4><p>Oedema, arrhythmia.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Patients with heavy alcohol use, prolonged poor intake, TB/HIV wasting, or eating disorders are high risk — give thiamine and check phosphate, potassium and magnesium before and during feeding ${LB.loc()}. For children with severe acute malnutrition follow the WHO F-75 → F-100 protocol ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Under-recognised; hypophosphataemia occurs in up to a third of high-risk patients refed ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Carbohydrate → insulin surge → intracellular shift of phosphate, potassium, magnesium; thiamine consumed; sodium/water retention.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>NICE vs ASPEN risk criteria and starting calorie levels; very cautious feeding may itself cause underfeeding.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Usually within 72 hours of starting feeding: weakness, paraesthesia, confusion, seizures, oedema, heart failure, arrhythmia, respiratory failure (weak diaphragm), rhabdomyolysis, Wernicke encephalopathy.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Sepsis, primary cardiac failure, other causes of hypophosphataemia (alcohol withdrawal, DKA treatment, respiratory alkalosis).</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Baseline PO₄, K⁺, Mg²⁺, Na⁺, glucose, creatinine; ECG if abnormal.</li><li>Daily electrolytes for first 3–5 days, then as indicated.${r(1)}</li><li>Weight and fluid balance daily.</li></ul>
` },

{ id: "staging", title: "Refeeding risk tool", html: `
<p>Enter values and tick features: the tool grades risk and gives a starting plan.</p>
<div class="calc" data-calc="refeedcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Thiamine (e.g. 100–300 mg/day or IV B-vitamins) before and for first 10 days; multivitamin/trace elements.${r(2,3)}</li><li>High risk: start ≤ 10 kcal/kg/day (5 kcal/kg if extreme), increase to full needs over 4–7 days.${r(1)}</li><li>Replace PO₄, K⁺, Mg²⁺ orally/IV as needed (feeding need not be delayed while correcting).</li><li>Restrict sodium/fluid if oedema; cardiac monitoring if severe derangement.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("thiamine")}; ${dr("magnesium_sulfate")}; phosphate and potassium replacement (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Anorexia nervosa: specialist protocols (MEED guidance).</li><li>Children with SAM: WHO protocol, F-75 starter.</li><li>Post-bariatric/oncology patients.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["BMI 14, no food for 2 weeks, starting NG feed", "Extreme risk — thiamine, 5 kcal/kg, daily bloods"],["Phosphate 0.4 mmol/L on day 2 of feeding", "IV phosphate, slow feed rate, cardiac monitoring"],["Confusion and nystagmus after starting glucose", "Wernicke — high-dose IV thiamine"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Arrhythmia, heart failure, respiratory failure, seizures, Wernicke–Korsakoff, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Dietitian review; continue monitoring until stable at full intake.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Starting nutrition after poor intake", [F.s("Assess NICE risk"), F.a, F.d("High risk?"), F.b([["Yes", F.e("Thiamine → 10 kcal/kg → daily PO₄/K/Mg")], ["No", F.e("Standard feeding, check bloods")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["IV dextrose before thiamine in malnourished", "Wernicke", "Thiamine first"],["No electrolyte checks after feeding starts", "Fatal hypophosphataemia", "Daily bloods"],["Prolonged underfeeding", "Worse malnutrition", "Increase over 4–7 days"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Hallmark electrolyte?", "Hypophosphataemia.")}
${qa("Intern/MO", "Starting energy in high risk?", "≤ 10 kcal/kg/day.")}
${qa("Specialist", "Vitamin before feeding?", "Thiamine.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NICE CG32. Nutrition support for adults — recommendations (via search summary). <a href="https://www.nice.org.uk/guidance/cg32/chapter/recommendations" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-2">Da Silva JSV, et al. ASPEN consensus recommendations for refeeding syndrome (PMC7843537) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7843537" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">BAPEN. Guidance on thiamine replacement in refeeding syndrome (2024) (via search summary). <a href="https://www.bapen.org.uk/wp-content/uploads/2024/05/guidance-on-thiamine-replacement-in-refeeding-syndrome.pdf" target="_blank" rel="noopener">BAPEN</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["NICE risk criteria, thiamine before feeding", "<span class='warn'>Search summary</span>", "NICE/ASPEN/BAPEN"],["Calorie levels, replacement doses", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "refeedcalc"]], "qc")}
` }
]
});
