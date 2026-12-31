/* Hypersplenism: low blood counts from an enlarged spleen — NEW (batch N-367, 22 Dec 2026). Related: splenomegaly-approach, pancytopenia-aplastic, thrombocytopenia-approach, cirrhosis-adult, portal-vein-thrombosis, malaria-adult, kala-azar, splenectomy-asplenia, myelofibrosis, sickle-cell-disease. Sources (search summaries): MSD Manual Professional — Hypersplenism (cytopenia from splenomegaly; treat cause; splenectomy/ablation selected; avoid splenectomy where possible); Cleveland Clinic hypersplenism; World J Radiol 2014 PMC4037542 (partial splenic embolisation in cirrhosis); post-splenectomy vaccination. Causes, thresholds, work-up recalled, marked. Calculator: hyspcalc. */
registerPage({
id: "hypersplenism",
title: "Hypersplenism: low blood counts from an enlarged spleen",
subtitle: "MSD Manual (via search summary): hypersplenism is cytopenia caused by splenomegaly of almost any cause; treat the underlying disorder; splenectomy or splenic ablation only for selected severe cases because the spleen protects against encapsulated bacteria. Partial splenic embolisation raises counts in cirrhosis (World J Radiol 2014). Recalled: Commonest causes in South Asia: portal hypertension (cirrhosis, extrahepatic portal vein obstruction), malaria, kala-azar, thalassaemia, myeloproliferative disease; Cytopenias are usually mild — platelets 50–100 rarely bleed; Look for a cause before blaming the spleen (marrow failure, B12, alcohol); Vaccinate before any splenectomy;",
age: "All ages", specs: ["medicine","gi","paeds"],
keywords: ["hypersplenism","splenomegaly with low counts","cytopenia splenomegaly","thrombocytopenia portal hypertension","partial splenic embolisation","splenectomy hypersplenism","big spleen low platelets","tropical splenomegaly","EHPVO spleen"],
related: ["splenomegaly-approach","pancytopenia-aplastic","thrombocytopenia-approach","cirrhosis-adult","portal-vein-thrombosis","malaria-adult","kala-azar","splenectomy-asplenia","myelofibrosis","sickle-cell-disease"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">An enlarged spleen traps and destroys blood cells, so a patient with a big spleen may have low platelets, white cells or haemoglobin; the counts are usually only mildly low and rarely cause bleeding or infection on their own, so the work is to find and treat the cause of the big spleen (often portal hypertension, malaria, kala-azar or a blood disorder) and to exclude marrow failure, while splenectomy or partial splenic embolisation is reserved for severe, troublesome cytopenias after vaccination.${r(1,2)}</p>
<div class="glance">
<div><h4>What</h4><p>Big spleen + low counts.</p></div>
<div><h4>Usual</h4><p>Mild cytopenia.</p></div>
<div><h4>Find</h4><p>Cause of spleen.</p></div>
<div><h4>Exclude</h4><p>Marrow failure.</p></div>
<div><h4>Severe</h4><p>Embolise / remove.</p></div>
<div><h4>Before</h4><p>Vaccinate.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, common causes are cirrhosis (alcohol, hepatitis B), extrahepatic portal vein obstruction in young people, thalassaemia and past malaria; splenectomy is done at JDWNRH with pneumococcal, meningococcal and Hib vaccination beforehand ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>A normal spleen holds about one-third of platelets; a big spleen can hold up to 90% (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Pooling (sequestration) and destruction of cells, plus dilution from expanded plasma volume.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Partial splenic embolisation versus splenectomy versus TIPS in portal hypertension.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Left upper abdominal fullness, early satiety.</li><li>Features of the cause: jaundice, ascites, fever, anaemia.</li><li>Bleeding uncommon unless platelets &lt; 30 or another cause.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Marrow infiltration or failure, ITP, B12/folate deficiency, alcohol, drugs, hypersplenism plus another cause.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FBC, film, reticulocytes; LFT, INR; ultrasound with Doppler of portal vein.</li><li>Malaria test, rK39 (kala-azar) where relevant; haemoglobin electrophoresis.</li><li>Bone marrow if counts are lower than expected, abnormal film, or no clear cause.</li></ul>
` },

{ id: "staging", title: "Hypersplenism tool", html: `
<p>Enter counts and features: the tool suggests next steps.</p>
<div class="calc" data-calc="hyspcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Treat the cause (antimalarials, kala-azar treatment, portal hypertension care, transfusion programme).${r(1,2)}</li><li>No treatment for mild stable cytopenias.</li><li>Before procedures with platelets &lt; 50: discuss platelet transfusion (often less effective because of pooling).</li><li>Severe symptomatic cytopenia or massive painful spleen: partial splenic embolisation or splenectomy (vaccinate ≥ 2 weeks before).</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>After splenectomy: vaccines and ${dr("amoxicillin")} or phenoxymethylpenicillin prophylaxis as advised.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: thalassaemia — splenectomy if transfusion need rises; delay until ≥ 5 years.</li><li>Pregnancy: splenic artery aneurysm risk in portal hypertension.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Cirrhosis, platelets 60, no bleeding", "No treatment; manage portal hypertension"],["Platelets 20 with big spleen", "Exclude ITP and marrow disease"],["Thalassaemia needing more blood each year", "Consider splenectomy"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Splenic infarct, rupture, post-splenectomy sepsis, portal vein thrombosis after splenectomy.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>FBC every 3–6 months; review the cause.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Big spleen + low counts", [F.s("Film, LFT, Doppler USS"), F.a, F.d("Counts much lower or abnormal film?"), F.b([["Yes", F.e("Bone marrow, haematology")], ["No", F.e("Treat cause; monitor")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Blaming spleen for severe pancytopenia", "Missed leukaemia", "Marrow if severe"],["Splenectomy without vaccines", "Fatal sepsis", "Vaccinate first"],["Transfusing platelets for numbers", "Wasted, alloimmunisation", "Transfuse for bleeding/procedures"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Define hypersplenism.", "Cytopenia due to splenomegaly.")}
${qa("Intern/MO", "Vaccines before splenectomy?", "Pneumococcal, meningococcal, Hib.")}
${qa("Specialist", "Non-surgical option in cirrhosis?", "Partial splenic embolisation.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">MSD Manual Professional — Hypersplenism (via search summary). <a href="https://www.msdmanuals.com/professional/hematology-and-oncology/spleen-disorders/hypersplenism" target="_blank" rel="noopener">MSD</a></li>
<li id="ref-2">Partial splenic embolisation review, World J Radiol 2014 (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4037542/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Definition, treatment principles", "<span class='warn'>Search summary</span>", "MSD"],["Causes, thresholds", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "hyspcalc"]], "qc")}
` }
]
});
