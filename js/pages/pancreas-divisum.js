/* Pancreas divisum — NEW (batch N-300, 22 Dec 2026). Related: pancreatitis-adult, chronic-pancreatitis-adult, groove-pancreatitis, gallstones-adult, choledocholithiasis, pancreatic-cystic-lesions, hypertriglyceridaemia, cystic-fibrosis, functional-biliary-disorders, igg4-related-disease. Sources: no search run this batch — recalled from ESGE guidelines on ERCP in pancreatitis (2018–2019), ACG acute pancreatitis guideline (2024), AGA clinical practice update on idiopathic acute recurrent pancreatitis, Kanth R et al. (pancreas divisum review), marked. Calculator: divisumcalc. */
registerPage({
id: "pancreas-divisum",
title: "Pancreas divisum",
subtitle: "The commonest congenital pancreatic anomaly: failure of the dorsal and ventral pancreatic ducts to fuse, so most pancreatic secretion drains through the minor papilla. Present in about 5–10% of people; most are asymptomatic (recalled; ESGE/ACG pancreatitis guidance). Clinical significance: Possible association with idiopathic recurrent acute pancreatitis (IRAP), chronic pancreatitis and pancreatic-type pain, particularly with a relative minor papilla stenosis or genetic cofactors (CFTR, SPINK1, PRSS1); Divisum alone is a weak risk factor; Diagnosis: secretin-enhanced MRCP (non-invasive); EUS. ERCP is reserved for therapy. Management: Asymptomatic or incidental: no treatment; Recurrent acute pancreatitis after excluding other causes (alcohol, gallstones and microlithiasis, triglycerides, calcium, drugs, autoimmune, tumour, genetics): minor papilla endoscopic sphincterotomy with or without stenting. Benefit is greatest in recurrent acute pancreatitis (about 70% response); less in chronic pancreatitis, and poor for pain alone (SpHinx and other data, recalled); ERCP carries a post-ERCP pancreatitis risk, so give rectal indometacin and a pancreatic stent; Surgical sphincteroplasty or resection is rarely needed; Genetic testing in young patients with recurrent pancreatitis;",
age: "Children and adults", specs: ["gi"],
keywords: ["pancreas divisum","minor papilla drainage dorsal duct","idiopathic recurrent acute pancreatitis","secretin MRCP","minor papilla sphincterotomy","ERCP post-ERCP pancreatitis indometacin","congenital pancreatic duct anomaly","CFTR SPINK1 PRSS1 genetic","chronic pancreatitis divisum","incidental MRCP finding","pancreatic stent prophylaxis","santorinicele"],
related: ["pancreatitis-adult","chronic-pancreatitis-adult","groove-pancreatitis","gallstones-adult","choledocholithiasis","pancreatic-cystic-lesions","hypertriglyceridaemia","cystic-fibrosis","functional-biliary-disorders","igg4-related-disease"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Pancreas divisum is present in up to 1 in 10 people and usually harmless — consider it relevant only in recurrent acute pancreatitis after full exclusion of other causes (and genetic testing in the young); confirm with secretin-MRCP or EUS, and offer minor papilla sphincterotomy mainly for recurrent acute pancreatitis (not pain alone), with post-ERCP pancreatitis prophylaxis.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Prevalence</h4><p>5–10%.</p></div>
<div><h4>Usually</h4><p>Harmless.</p></div>
<div><h4>Relevance</h4><p>IRAP.</p></div>
<div><h4>Test</h4><p>Secretin-MRCP.</p></div>
<div><h4>Treat</h4><p>Minor sphincterotomy.</p></div>
<div><h4>Risk</h4><p>Post-ERCP pancreatitis.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, alcohol and gallstones cause most pancreatitis — exclude these first; MRCP is available at JDWNRH, and minor papilla therapy requires advanced ERCP skills ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common anatomical variant ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Relative outflow obstruction at minor papilla.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Causal role; benefit of endotherapy.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Recurrent epigastric pain with raised lipase; often asymptomatic.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Gallstone microlithiasis, alcohol, hypertriglyceridaemia, autoimmune pancreatitis, IPMN, sphincter dysfunction.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Lipase, triglycerides, calcium, US, EUS, secretin-MRCP, IgG4, genetics.</li></ul>
` },

{ id: "staging", title: "Pancreas divisum tool", html: `
<p>Tick features: the tool suggests whether intervention is reasonable.</p>
<div class="calc" data-calc="divisumcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Reassure; endotherapy for IRAP.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Rectal indometacin (post-ERCP prophylaxis); pancreatic enzymes if insufficient.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: genetic testing.</li><li>Cystic fibrosis carriers: higher risk.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Incidental divisum on MRCP", "No treatment"],["Three pancreatitis episodes, all causes excluded", "Minor papilla sphincterotomy"],["Chronic abdominal pain, no pancreatitis", "Avoid ERCP"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Recurrent pancreatitis, chronic pancreatitis, post-ERCP pancreatitis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Episode diary; pancreatic function.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Recurrent acute pancreatitis", [F.s("Exclude common causes"), F.a, F.d("Divisum on secretin-MRCP/EUS?"), F.b([["Yes", F.e("Consider minor papilla therapy")], ["No", F.e("Genetics, other causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["ERCP for pain alone", "Harm", "Avoid"],["Blaming divisum before full work-up", "Missed cause", "Exclude others"],["No prophylaxis", "Post-ERCP pancreatitis", "Indometacin + stent"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Defect?", "Failed fusion of dorsal and ventral ducts.")}
${qa("Intern/MO", "Imaging?", "Secretin-MRCP.")}
${qa("Specialist", "Best responders to endotherapy?", "Recurrent acute pancreatitis.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ESGE. ERCP in pancreatitis guideline (recalled, not searched). <a href="https://www.esge.com/" target="_blank" rel="noopener">ESGE</a></li>
<li id="ref-2">ACG. Acute pancreatitis guideline (2024) (recalled). <a href="https://gi.org/" target="_blank" rel="noopener">ACG</a></li>
<li id="ref-3">AGA. Idiopathic acute recurrent pancreatitis update (recalled). <a href="https://gastro.org/" target="_blank" rel="noopener">AGA</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["All content", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "divisumcalc"]], "qc")}
` }
]
});
