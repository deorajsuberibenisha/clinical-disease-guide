/* Exocrine pancreatic insufficiency — NEW (batch N-377, 22 Dec 2026). Related: chronic-pancreatitis-adult, pancreatic-cancer, cystic-fibrosis, coeliac-malabsorption, chronic-diarrhoea-adult, bariatric-surgery-aftercare, vitamin-d-deficiency, osteoporosis-adult, dm-adult, nutrition-adult. Sources (search summaries): European guidelines for diagnosis and treatment of pancreatic exocrine insufficiency (UEG J 2025; PubMed 39639485 — global assessment, PERT indications); faecal elastase thresholds (PMC11866322, PMC9557959); UEG 2021 dose 40–80,000 LU per meal (secondary citation); BNSSG NHS PERT prescribing guidance (50,000/25,000 starting). Causes, symptoms, administration, PPI, monitoring recalled, marked. Calculator: peicalc. */
registerPage({
id: "exocrine-pancreatic-insufficiency",
title: "Exocrine pancreatic insufficiency",
subtitle: "European guideline 2025 (UEG/EPC; via search summary): diagnosis by overall assessment of symptoms, nutritional status and a pancreatic function test; faecal elastase-1 < 200 µg/g suggests PEI (< 100, especially < 50, severe); pancreatic enzyme replacement therapy (PERT) for PEI from pancreatic disease, surgery or other conditions; UEG 2021 dose 40,000–80,000 lipase units with each main meal and half with snacks; NHS start 50,000 per meal and 25,000 per snack (higher after Whipple). Recalled: causes — chronic pancreatitis (alcohol), pancreatic cancer and surgery, cystic fibrosis, severe acute pancreatitis, diabetes (type 1 and 3c), coeliac disease, gastrectomy/bariatric surgery, older age; symptoms — fatty pale floating offensive stools, bloating, weight loss, fat-soluble vitamin deficiency (A, D, E, K), osteoporosis; take capsules with the first mouthful of food (split through meal), do not crush, PPI if poor response, check adherence and dose before searching other causes (SIBO, coeliac); dietitian, normal fat diet (no fat restriction); monitor weight, vitamins, bone density;",
age: "Adults and children (cystic fibrosis)", specs: ["gi","endo","medicine"],
keywords: ["exocrine pancreatic insufficiency","pancreatic insufficiency","PEI","steatorrhoea","fatty stools","faecal elastase","pancreatic enzyme replacement","Creon","pancreatin","malabsorption pancreas","type 3c diabetes"],
related: ["chronic-pancreatitis-adult","pancreatic-cancer","cystic-fibrosis","coeliac-malabsorption","chronic-diarrhoea-adult","bariatric-surgery-aftercare","vitamin-d-deficiency","osteoporosis-adult","dm-adult","nutrition-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">When the pancreas no longer makes enough digestive enzymes — after chronic pancreatitis, pancreatic surgery or cancer, in cystic fibrosis and in some people with diabetes — fat is not absorbed, causing pale, oily, foul-smelling floating stools, bloating, weight loss and vitamin deficiency; a low faecal elastase (below 200 µg/g) supports it, and treatment is pancreatic enzyme capsules with every meal and snack (start about 50,000 lipase units per meal), taken with the food, with a normal-fat diet, vitamin and bone checks, and dose increases or a PPI if symptoms continue.${r(1,2)}</p>
<div class="glance">
<div><h4>Stools</h4><p>Pale, oily.</p></div>
<div><h4>Test</h4><p>Elastase &lt; 200.</p></div>
<div><h4>Treat</h4><p>Enzymes every meal.</p></div>
<div><h4>Dose</h4><p>~50,000 LU/meal.</p></div>
<div><h4>Diet</h4><p>Normal fat.</p></div>
<div><h4>Check</h4><p>Vitamins, bone.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, alcohol-related chronic pancreatitis is a common cause; pancreatin capsules may need special procurement — when available, teach patients to take them with meals and avoid fat restriction ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Present in most advanced chronic pancreatitis and after pancreaticoduodenectomy (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Loss of acinar tissue or duct obstruction reduces lipase; symptoms when output falls below about 10%.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Starting dose per meal (40,000 vs 50,000+ units).${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Steatorrhoea, bloating, flatulence, abdominal discomfort.</li><li>Weight loss, sarcopenia; night blindness, bruising, bone pain.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Coeliac disease, SIBO, bile acid diarrhoea, giardiasis, IBD, short bowel.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Faecal elastase-1 (formed stool).</li><li>Imaging of pancreas (CT/MRI) — exclude cancer if new.</li><li>Vitamins A, D, E, K/INR, magnesium, albumin, HbA1c; DEXA.</li></ul>
` },

{ id: "staging", title: "PERT tool", html: `
<p>Enter elastase and response: the tool suggests dosing.</p>
<div class="calc" data-calc="peicalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>PERT: start 50,000 lipase units per meal, 25,000 per snack; increase to 75,000–80,000 per meal if needed.${r(1,2)}</li><li>Take with first bites (split for long meals); do not crush.</li><li>Add PPI if poor response; then check for SIBO/coeliac.</li><li>Dietitian: frequent meals, normal fat; vitamin supplements.</li><li>Stop alcohol and smoking; treat diabetes.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Pancreatin capsules (specialist supply); ${dr("omeprazole")} if poor response; ${dr("cholecalciferol")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Cystic fibrosis: weight-based dosing (lipase per kg per meal); avoid very high doses (fibrosing colonopathy).</li><li>Pancreatic cancer: PERT improves nutrition and survival.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Oily stools on 25,000 per meal", "Increase dose, PPI"],["Elastase 80, new diabetes, weight loss age 60", "Exclude pancreatic cancer"],["Patient avoiding fat", "Normal-fat diet with enzymes"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Malnutrition, osteoporosis, vitamin deficiencies, poor quality of life.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>3–6 months: weight, symptoms, vitamins; DEXA every 2 years.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Steatorrhoea", [F.s("Faecal elastase"), F.a, F.d("< 200 µg/g?"), F.b([["Yes", F.e("PERT with meals; imaging")], ["No", F.e("Coeliac, SIBO, other causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Enzymes before or after food", "Poor effect", "With food"],["Too low dose", "Ongoing malabsorption", "50,000/meal start"],["Fat-restricted diet", "Weight loss", "Normal fat"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Screening test?", "Faecal elastase-1.")}
${qa("Intern/MO", "Starting PERT dose?", "About 50,000 lipase units per meal.")}
${qa("Specialist", "Next step for poor response?", "Add PPI, check adherence, then SIBO.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">European guidelines for pancreatic exocrine insufficiency 2025 (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/39639485/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">PERT prescribing guidance, NHS BNSSG (via search summary). <a href="https://remedy.bnssg.icb.nhs.uk/media/5567/theprescribingandmonitoringofpancreaticenzymerepla-3.pdf" target="_blank" rel="noopener">NHS</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Diagnosis, elastase, doses", "<span class='warn'>Search summary</span>", "UEG, NHS"],["Causes, administration, monitoring", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "peicalc"]], "qc")}
` }
]
});
