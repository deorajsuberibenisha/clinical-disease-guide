/* Raised amylase or lipase: interpretation — NEW (batch N-243, 22 Dec 2026). Related: pancreatitis-adult, chronic-pancreatitis-adult, pancreatic-cancer, salivary-gland-disorders, mumps, ckd-adult, dka-adult, acute-abdomen-adult, ectopic-preg, hypertriglyceridaemia. Sources: amylase search query returned no relevant results — content recalled from revised Atlanta classification 2012, ACG 2024 and IAP/APA 2013 acute pancreatitis guidelines (lipase preferred, ≥ 3× ULN, level not prognostic) and standard biochemistry references (macroamylasaemia, ACCR), marked. Calculator: amylipcalc. */
registerPage({
id: "raised-amylase-approach",
title: "Raised amylase or lipase: interpretation",
subtitle: "Acute pancreatitis is diagnosed with 2 of 3 criteria (revised Atlanta): typical epigastric pain radiating to the back; lipase or amylase at least 3 times the upper limit of normal; imaging features. Lipase is preferred: it is more specific and stays raised longer (amylase falls within 3–5 days). The level does not reflect severity. Non-pancreatic causes of raised amylase: Salivary: parotitis, mumps; Reduced clearance: CKD; Macroamylasaemia: high serum amylase, low urine amylase, benign; Other abdominal emergencies (usually under 3×): perforated ulcer, bowel obstruction or ischaemia, ruptured ectopic, cholecystitis; DKA (amylase and lipase can rise without pancreatitis); Alcohol, opioids (sphincter spasm), some tumours (ovarian, lung); Post-ERCP; Lipase can also be mildly raised in CKD, DKA, bowel disease and macrolipasaemia. Approach: Over 3× with typical pain: acute pancreatitis. Assess severity (organ failure, SIRS, BISAP, CRP over 150 at 48 hours). Ultrasound for gallstones. Check calcium, triglycerides and alcohol history. Fluids, analgesia, early feeding; Under 3× or atypical: look for another abdominal cause (CT if diagnosis unclear), check renal function, consider salivary disease or macroamylasaemia (urine amylase, amylase/creatinine clearance ratio under 1%); Asymptomatic persistent rise: macroenzyme, CKD, salivary disease. Do not image repeatedly;",
age: "Adults", specs: ["gi","medicine","emerg"],
keywords: ["raised amylase","raised lipase","lipase 3 times upper limit","revised Atlanta criteria pancreatitis","lipase more specific than amylase","macroamylasaemia","amylase creatinine clearance ratio","non-pancreatic hyperamylasaemia","amylase in DKA","amylase in CKD","amylase perforated ulcer","BISAP severity"],
related: ["pancreatitis-adult","chronic-pancreatitis-adult","pancreatic-cancer","salivary-gland-disorders","mumps","ckd-adult","dka-adult","acute-abdomen-adult","ectopic-preg","hypertriglyceridaemia"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Lipase ≥ 3 × ULN with typical pain = acute pancreatitis (level does not predict severity); lower rises or no typical pain → look for perforation, obstruction, ischaemia, ectopic, DKA, CKD, salivary disease or macroamylasaemia; lipase is more specific than amylase.${r(1,2,3)}</p>
<div class="glance">
<div><h4>≥ 3 × ULN</h4><p>+ pain = pancreatitis.</p></div>
<div><h4>Prefer</h4><p>Lipase.</p></div>
<div><h4>Level</h4><p>Not severity.</p></div>
<div><h4>&lt; 3 ×</h4><p>Other causes.</p></div>
<div><h4>Benign</h4><p>Macroamylasaemia.</p></div>
<div><h4>CKD/DKA</h4><p>False rise.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Many district laboratories measure amylase but not lipase — interpret amylase with the 3× rule and clinical picture; alcohol and gallstones are the main causes of pancreatitis in Bhutan ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Context determines meaning ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Acinar injury releases enzymes; renal clearance and macro-complexes alter levels.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Whether to measure amylase at all.${r(2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Epigastric pain, vomiting, parotid swelling, DKA features.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Pancreatitis, perforation, obstruction, ischaemia, ectopic, DKA, CKD, salivary, macroamylasaemia.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Lipase, U&amp;E, calcium, triglycerides, LFT, ultrasound.</li><li>CT if unclear; urine amylase for macroamylasaemia.</li></ul>
` },

{ id: "staging", title: "Amylase tool", html: `
<p>Enter values: the tool interprets the rise.</p>
<div class="calc" data-calc="amylipcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Pancreatitis pathway.${r(1,2)}</li><li>Investigate alternative causes.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("paracetamol")}; ${dr("morphine")}; IV fluids per pancreatitis guidance.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: gallstone/triglyceride pancreatitis; ectopic.</li><li>CKD: modest rises common.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Amylase 2× ULN, rigid abdomen", "Erect CXR/CT — perforation"],["DKA, lipase 4×, no pain", "Treat DKA; image if pain"],["Persistently raised, well", "Urine amylase — macroamylasaemia"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Missed surgical emergency, unnecessary imaging.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Per cause.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Raised amylase/lipase", [F.s("Pain typical?"), F.a, F.d("≥ 3 × ULN?"), F.b([["Yes", F.e("Pancreatitis: severity, US")], ["No", F.e("Other abdominal causes, CKD, salivary, macro")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Using level for severity", "Wrong triage", "Clinical scores"],["Missing perforation", "Death", "Image if peritonitic"],["Repeated imaging for macroamylasaemia", "Cost", "Urine amylase"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Diagnostic threshold?", "≥ 3 × ULN.")}
${qa("Intern/MO", "More specific enzyme?", "Lipase.")}
${qa("Specialist", "Macroamylasaemia clue?", "High serum, low urine amylase.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Banks PA, et al. Revised Atlanta classification 2012 (recalled, not searched). <a href="https://pubmed.ncbi.nlm.nih.gov/23100216/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">ACG guideline: management of acute pancreatitis (recalled). <a href="https://journals.lww.com/ajg/fulltext/2024/03000/american_college_of_gastroenterology_guidelines_.14.aspx" target="_blank" rel="noopener">ACG</a></li>
<li id="ref-3">IAP/APA evidence-based guidelines for acute pancreatitis (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/24054878/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Thresholds, causes, approach", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "amylipcalc"]], "qc")}
` }
]
});
