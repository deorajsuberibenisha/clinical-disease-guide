/* Chylous ascites — NEW (batch N-349, 22 Dec 2026). Related: ascites-approach, cirrhosis-adult, non-hodgkin-lymphoma, abdominal-tuberculosis, filariasis-lymphoedema, hypoxic-hepatitis, nephrotic-child, parenteral-nutrition, malnutrition-older, portal-vein-thrombosis. Sources (search summaries): Lizaola B et al. Review article: diagnostic approach and current management of chylous ascites (Aliment Pharmacol Ther 2017; qxmd 28892178 — milky fluid, TG > 200 mg/dL; nutritional optimisation cornerstone); Al-Busafi SA et al. Chylous ascites: evaluation and management (ISRN Hepatol 2014; PMC4890871 — malignancy, cirrhosis, TB; post-surgery; congenital in children; MCT diet); Medscape/eMedicine (lower cutoff 110; ascites:plasma TG 2–8:1; bowel rest + TPN if persistent); PMC5863006; Cárdenas & Chopra 2002 (PubMed 11189982). Octreotide, lymphangiography/embolisation, shunt, nutrition/immunity recalled, marked. Calculator: chylecalc. */
registerPage({
id: "chylous-ascites",
title: "Chylous ascites",
subtitle: "Milky, triglyceride-rich peritoneal fluid from disrupted lymphatics. In adults: malignancy (especially lymphoma), cirrhosis, TB, abdominal surgery or trauma, filariasis. In children: congenital lymphatic anomalies (via search summary). Via search summary: Ascitic triglyceride above 200 mg/dL (some use above 110); Treat the cause plus nutrition (MCT diet); If persistent: bowel rest and parenteral nutrition; Recalled: Octreotide or somatostatin to reduce lymph flow; Lymphangiography (diagnostic and sometimes therapeutic), embolisation or surgical ligation; Peritoneovenous shunt rarely; Protect nutrition and immunity (protein and lymphocyte loss);",
age: "Adults (and children with congenital causes)", specs: ["gi","surg","onc"],
keywords: ["chylous ascites","milky ascites","ascitic triglyceride 200","lymphatic leak abdomen","lymphoma ascites","post-surgical chyle leak","tuberculous ascites","medium chain triglyceride diet","octreotide chyle","total parenteral nutrition","lymphangiography","filariasis"],
related: ["ascites-approach","cirrhosis-adult","non-hodgkin-lymphoma","abdominal-tuberculosis","filariasis-lymphoedema","hypoxic-hepatitis","nephrotic-child","parenteral-nutrition","malnutrition-older","portal-vein-thrombosis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Milky ascitic fluid with a triglyceride level above 200 mg/dL is chylous ascites: look for the cause (lymphoma and other cancers, cirrhosis, tuberculosis, recent abdominal surgery or trauma, filariasis; congenital in children), start a high-protein, low-fat diet with medium-chain triglycerides, add octreotide and drain for comfort, move to bowel rest with parenteral nutrition if it persists, and refer for lymphangiography, embolisation or surgery when conservative care fails.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Fluid</h4><p>Milky.</p></div>
<div><h4>TG</h4><p>&gt;200 mg/dL.</p></div>
<div><h4>Causes</h4><p>Cancer, TB, surgery.</p></div>
<div><h4>Diet</h4><p>MCT, low fat.</p></div>
<div><h4>Add</h4><p>Octreotide.</p></div>
<div><h4>Persistent</h4><p>TPN, embolise.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, abdominal tuberculosis is an important cause — send ascitic ADA, AFB and GeneXpert along with triglycerides ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare (~1 in 20,000 admissions, recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Lymphatic obstruction, rupture or leakage of chyle into the peritoneum.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>TG cut-off 110 vs 200.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Painless abdominal distension, weight loss, oedema, malnutrition.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Pseudochylous ascites (infection, cancer), pancreatic ascites, peritonitis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Ascitic TG, cell count, protein, cytology, ADA/AFB; CT abdomen; lymphangiography.</li></ul>
` },

{ id: "staging", title: "Chylous ascites tool", html: `
<p>Enter fluid results: the tool interprets them.</p>
<div class="calc" data-calc="chylecalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Cause, diet, octreotide, TPN, intervention.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("octreotide")} (specialist); TB treatment if tuberculous; diuretics (${dr("spironolactone")}) if cirrhotic.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Post-operative chyle leak: usually conservative success.</li><li>Children: congenital — specialist centre.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Lymph node masses on CT", "Biopsy for lymphoma"],["Leak persists > 2–4 weeks", "Embolisation/surgery"],["Severe malnutrition", "Parenteral nutrition"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Malnutrition, immunosuppression, infection.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Weekly weight, albumin, lymphocytes.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Milky ascites", [F.s("TG > 200 mg/dL?"), F.a, F.d("Cause found?"), F.b([["Yes", F.e("Treat cause + MCT diet")], ["No", F.e("CT, lymphangiography")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not measuring TG", "Missed diagnosis", "Request"],["Normal diet", "Persisting leak", "MCT/low fat"],["Missing TB/lymphoma", "Delay", "Work up"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "TG cut-off?", "> 200 mg/dL.")}
${qa("Intern/MO", "Diet?", "MCT, low long-chain fat.")}
${qa("Specialist", "Drug?", "Octreotide.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Chylous ascites review 2017 (via search summary). <a href="https://read.qxmd.com/read/28892178/review-article-the-diagnostic-approach-and-current-management-of-chylous-ascites" target="_blank" rel="noopener">APT</a></li>
<li id="ref-2">Chylous ascites evaluation and management (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC4890871/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Chylous ascites diagnosis (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5863006/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Diagnosis, causes", "<span class='warn'>Search summary</span>", "Reviews"],["Octreotide, interventions", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "chylecalc"]], "qc")}
` }
]
});
