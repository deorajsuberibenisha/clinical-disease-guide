/* Hepatopulmonary syndrome and portopulmonary hypertension — NEW (batch N-174, 22 Dec 2026). Related: cirrhosis-adult, portal-vein-thrombosis, pulmonary-hypertension, echocardiogram-interpretation, oxygen-therapy, acidbase-adult, budd-chiari-syndrome. Sources (search summaries): HPS reviews (PMC5871824, PMC8784805, PMC6448732, PubMed 27433086): contrast-enhanced echocardiography gold standard for IPVD, combined with raised A-a gradient (≥ 15 mmHg, ≥ 20 if &gt; 64 y); transthoracic first, TOE if poor windows; methodology varies (TTCE vs MAA scan). ICU case (PMC10877994): orthodeoxia + A-a 27 + positive bubble echo. Severity grading by PaO2 (mild ≥ 80, moderate 60–79, severe 50–59, very severe &lt; 50 mmHg), MELD exception for PaO2 &lt; 60, bubbles in left heart after 3 beats, PoPH definition (mPAP &gt; 20, PVR &gt; 2–3 WU, PAWP ≤ 15), mPAP ≥ 50 contraindication, beta-blocker caution in PoPH recalled (ILTS 2016 / ERS), marked. Calculator: hpscheck. */
registerPage({
id: "hepatopulmonary-syndrome",
title: "Hepatopulmonary syndrome and portopulmonary hypertension",
subtitle: "Two lung vascular complications of portal hypertension. Hepatopulmonary syndrome is intrapulmonary vasodilatation causing hypoxaemia: an A-a gradient of 15 mmHg or more with a positive bubble contrast echo, often with platypnoea-orthodeoxia. Portopulmonary hypertension is pulmonary arterial hypertension in portal hypertension. Both affect transplant decisions: HPS improves after liver transplant, while severe PoPH can make transplant unsafe.",
age: "Adults (children with portal hypertension)", specs: ["gi","resp","medicine"],
keywords: ["hepatopulmonary syndrome","HPS","portopulmonary hypertension","PoPH","intrapulmonary vascular dilatation","contrast echocardiography bubble study","platypnoea orthodeoxia","cirrhosis hypoxaemia","A-a gradient","liver transplant lung"],
related: ["cirrhosis-adult","pulmonary-hypertension","echocardiogram-interpretation","oxygen-therapy","acidbase-adult","budd-chiari-syndrome"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">HPS = liver disease/portal hypertension + raised A-a gradient + intrapulmonary vasodilatation on contrast echo;${r(1,2)} transthoracic bubble echo first-line.${r(2)}</p>
<div class="glance">
<div><h4>HPS</h4><p>Hypoxaemia.</p></div>
<div><h4>Test</h4><p>Bubble echo.</p></div>
<div><h4>Sign</h4><p>Orthodeoxia.</p></div>
<div><h4>PoPH</h4><p>Pulmonary hypertension.</p></div>
<div><h4>HPS</h4><p>Transplant cures.</p></div>
<div><h4>PoPH</h4><p>Can bar transplant.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Check SpO2 sitting and standing in cirrhosis patients; bubble echo can be done at JDWNRH ${LB.loc()}. Liver transplant requires referral abroad — HPS or PoPH influences eligibility ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>HPS occurs in ~5–30% of cirrhosis transplant candidates; PoPH in ~5% ${LB.exp()}.</p>
` },

{ id: "patho", title: "Clinical features", html: `
<p>HPS: breathlessness, cyanosis, clubbing, spider naevi, platypnoea (worse upright) and orthodeoxia (SpO2 falls ≥ 5% or PaO2 ≥ 4 mmHg standing) ${LB.exp()}. PoPH: exertional breathlessness, syncope, right heart failure, loud P2.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>A-a gradient thresholds and detection methods (TTCE vs MAA) differ.${r(2,4)}</p>
` },

{ id: "presentation", title: "Diagnosis", html: `
${tbl(["Feature", "HPS", "PoPH"], [["Mechanism", "Pulmonary vasodilatation, shunting", "Pulmonary arterial vasoconstriction/remodelling"],["Key test", "Bubble echo (late left-sided bubbles) + ABG", "Echo then right heart catheter"],["Gas exchange", "A-a ≥ 15 mmHg", "Usually mild hypoxaemia"],["After transplant", "Usually resolves", "Variable; severe = high peri-operative risk"]])}
<p>${r(1,2)}${LB.exp()}</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>COPD, pneumonia, hepatic hydrothorax, ascites splinting, PE, intracardiac shunt (bubbles within 3 beats).</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>ABG on air seated (A-a gradient); SpO2 lying and upright.</li><li>Transthoracic contrast (agitated saline) echo; TOE if poor windows.${r(2)}</li><li>Echo PASP; right heart catheterisation for suspected PoPH.</li><li>Lung function and CXR/CT to exclude lung disease.</li></ul>
` },

{ id: "staging", title: "HPS/PoPH tool", html: `
<p>Enter values: the tool classifies.</p>
<div class="calc" data-calc="hpscheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>HPS: oxygen; liver transplant evaluation (MELD exception in severe hypoxaemia in some systems) ${LB.exp()}.</li><li>PoPH: PAH-specific therapy (PDE5 inhibitors, endothelin antagonists, prostacyclins), stop beta-blockers if PoPH significant; transplant only if pressures controlled ${LB.exp()}.</li><li>Treat liver disease and portal hypertension complications.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>Oxygen; PAH drugs (specialist, plain text); ${dr("furosemide")}/${dr("spironolactone")} for fluid.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children with portal hypertension (including non-cirrhotic, e.g. extrahepatic portal vein obstruction).</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Cirrhosis, SpO2 92% lying, 86% standing", "ABG, bubble echo — HPS"],["Echo PASP 60 in transplant candidate", "Right heart catheter — PoPH"],["Bubbles in left heart within 2 beats", "Intracardiac shunt (PFO) rather than HPS"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Progressive hypoxaemia, right heart failure, death; post-transplant hypoxaemia.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>ABG/SpO2 every 6 months; echo screening in transplant candidates.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Cirrhosis with breathlessness/hypoxaemia", [F.s("ABG, echo with bubbles"), F.a, F.d("Late bubbles + A-a ≥ 15?"), F.b([["Yes", F.e("HPS — oxygen, transplant referral")], ["No", F.e("PASP high → RHC for PoPH; else other causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Attributing hypoxaemia to ascites", "Missed HPS", "Bubble echo"],["Beta-blockers in significant PoPH", "Worse output", "Review drugs"],["Transplant without PoPH screening", "Peri-operative death", "Screen with echo"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Orthodeoxia?", "Oxygen falls on standing.")}
${qa("Intern/MO", "Gold-standard test for IPVD?", "Contrast (bubble) echocardiography.")}
${qa("Specialist", "Which improves after transplant?", "HPS.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Hepatopulmonary syndrome review (PMC5871824) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/5871824/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Contrast echocardiography in HPS (PMC8784805) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8784805" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">HPS diagnosis in ICU (PMC10877994) (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10877994/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-4">Hepatopulmonary syndrome: what we know (PubMed 27433086) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/27433086/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["HPS diagnosis, echo, A-a", "<span class='warn'>Search summary</span>", "PMC reviews"],["Severity grades, PoPH definitions, transplant rules", "<span class='warn'>Recalled</span>", "Marked — ILTS"],["Calculator", "<span class='pass'>Tested</span>", "hpscheck"]], "qc")}
` }
]
});
