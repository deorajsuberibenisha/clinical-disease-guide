/* Chylothorax — NEW (batch N-370, 22 Dec 2026). Related: pleural-effusion-adult, pleural-procedures, non-hodgkin-lymphoma, lymphangioleiomyomatosis, filariasis-lymphoedema, thoracic-trauma, tb-pleural-effusion, haemothorax, chest-xray-interpretation, tb-adult. Sources (search summaries): Bhatnagar et al. J Thorac Dis 2024 PMC10944732 (MCT diet, octreotide, ligation/embolisation; limited evidence); Breathe (ERS) 2022 (TG > 110 mg/dL + cholesterol < 200 diagnostic; chylomicrons); StatPearls NBK560549 (15% lower TG); LITFL (surgery if non-operative fails at 2 weeks). Causes, appearance, nutrition, pseudochylothorax recalled, marked. Calculator: chylcalc. */
registerPage({
id: "chylothorax",
title: "Chylothorax",
subtitle: "Pleural fluid triglyceride > 110 mg/dL (1.24 mmol/L) with cholesterol < 200 mg/dL (5.18 mmol/L) is diagnostic; about 15% have lower triglyceride — chylomicrons on lipoprotein electrophoresis settle borderline cases; conservative care first: drainage, medium-chain triglyceride (MCT) diet or parenteral nutrition, octreotide/somatostatin; thoracic duct ligation or embolisation if conservative care fails (often after ~2 weeks or high output); evidence is limited (J Thorac Dis 2024; Breathe 2022; StatPearls; via search summary). Recalled: causes — trauma/surgery (oesophagectomy, cardiac), malignancy (lymphoma), TB, filariasis, LAM, congenital in neonates; fluid milky (not always); malnutrition and lymphopenia from losses; pseudochylothorax has high cholesterol;",
age: "All ages (including newborns)", specs: ["resp","surg","medicine"],
keywords: ["chylothorax","milky pleural fluid","chylous effusion","pleural triglyceride","chylomicrons","thoracic duct injury","MCT diet","octreotide chylothorax","thoracic duct embolisation","pseudochylothorax","congenital chylothorax"],
related: ["pleural-effusion-adult","pleural-procedures","non-hodgkin-lymphoma","lymphangioleiomyomatosis","filariasis-lymphoedema","thoracic-trauma","tb-pleural-effusion","haemothorax","chest-xray-interpretation","tb-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Chylothorax is lymph (chyle) leaking into the pleural space, most often after chest or oesophageal surgery or from lymphoma; the fluid is often milky, and the diagnosis is a pleural triglyceride above 110 mg/dL with low cholesterol (or chylomicrons); treat the cause, drain the fluid, cut fat absorption with a medium-chain triglyceride diet or parenteral nutrition, consider octreotide, and refer for thoracic duct ligation or embolisation if the leak persists or output stays high.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Look</h4><p>Milky fluid.</p></div>
<div><h4>Test</h4><p>TG &gt; 110 mg/dL.</p></div>
<div><h4>Causes</h4><p>Surgery, lymphoma.</p></div>
<div><h4>Diet</h4><p>MCT / TPN.</p></div>
<div><h4>Drug</h4><p>Octreotide.</p></div>
<div><h4>Fails</h4><p>Duct ligation.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, pleural triglyceride can be measured on the standard biochemistry analyser; consider TB and lymphoma in non-surgical cases, and refer persistent leaks to JDWNRH surgery ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Traumatic/surgical causes are about half; non-traumatic mainly malignancy (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Thoracic duct disruption or obstruction; chyle carries fat, protein, lymphocytes — losses cause malnutrition and immunosuppression.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Timing of surgery (early versus after 5–14 days of conservative care).${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Breathlessness, effusion on imaging; milky drain output after surgery, increasing with feeds.</li><li>Weight loss, low albumin, lymphopenia if prolonged.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Empyema (turbid, cells), pseudochylothorax (cholesterol &gt; 200 mg/dL, chronic effusion), lipid-containing infusions from misplaced line.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Pleural triglyceride, cholesterol, cell count (lymphocytes), protein, culture, cytology.</li><li>Lipoprotein electrophoresis if TG 50–110 mg/dL.</li><li>CT chest/abdomen (lymphoma), lymphangiography (diagnostic and therapeutic).</li></ul>
` },

{ id: "staging", title: "Chylothorax tool", html: `
<p>Enter results: the tool confirms diagnosis and plan.</p>
<div class="calc" data-calc="chylcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Drain for symptoms (chest drain or repeated thoracentesis); measure daily output.${r(1,2,3)}</li><li>Nil by mouth with parenteral nutrition, or low-fat MCT diet.</li><li>Octreotide (specialist dosing) to reduce flow.</li><li>Treat cause: chemotherapy for lymphoma, anti-TB treatment.</li><li>Surgery/embolisation if &gt; 1 L/day for 5 days or persistent at 2 weeks, or nutritional decline.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("octreotide")}; replace albumin, vitamins and immunoglobulin as needed.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Neonates: congenital or after cardiac surgery; MCT formula, octreotide.</li><li>LAM: women; sirolimus.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Milky drain output day 3 after oesophagectomy", "TG test; NBM + TPN; early surgical review"],["Bilateral chylous effusion, weight loss", "CT for lymphoma"],["Effusion TG 80 mg/dL, cholesterol low", "Lipoprotein electrophoresis"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Malnutrition, immunosuppression, infection, dehydration, electrolyte loss.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Weight, albumin, lymphocyte count; imaging after drain removal.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Milky pleural fluid", [F.s("TG, cholesterol, cytology"), F.a, F.d("TG > 110, chol < 200?"), F.b([["Yes", F.e("Drain, MCT/TPN, octreotide")], ["No", F.e("Pseudochylothorax/empyema work-up")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Assuming chyle must look milky", "Missed when fasting", "Measure TG"],["Ignoring nutrition", "Malnutrition", "MCT/TPN early"],["Long conservative trial with high output", "Deterioration", "Early referral"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Diagnostic triglyceride level?", "> 110 mg/dL.")}
${qa("Intern/MO", "Diet used?", "Medium-chain triglyceride diet.")}
${qa("Specialist", "Commonest non-traumatic cause?", "Lymphoma.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Chylothorax review, J Thorac Dis 2024 (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10944732/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Chylothorax, Breathe 2022 (via search summary). <a href="https://publications.ersnet.org/content/breathe/18/2/210163" target="_blank" rel="noopener">ERS</a></li>
<li id="ref-3">StatPearls chylothorax (via search summary). <a href="https://ncbi.nlm.nih.gov/books/NBK560549" target="_blank" rel="noopener">NCBI</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Diagnosis, conservative care, surgery", "<span class='warn'>Search summary</span>", "JTD, ERS, StatPearls"],["Causes, output thresholds", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "chylcalc"]], "qc")}
` }
]
});
