/* Myelofibrosis (primary and post-PV/ET) — NEW (batch N-179, 22 Dec 2026). Related: mpn-polycythaemia, essential-thrombocythaemia, splenomegaly-approach, pancytopenia-aplastic, peripheral-blood-film, transfusion-adult, hairy-cell-leukaemia, kala-azar, myelodysplastic-syndromes. Sources (search summaries): Frontiers in Oncology 2024 transplant review (PMC pmid 38966064; Curr Hematol Malig Rep 2024 s11899-024-00729-8): allogeneic HSCT only route to cure; pre-ruxolitinib only high-risk clearly benefited; molecular scores. DIPSS factors: age &gt; 65, Hb &lt; 100 g/L, WBC &gt; 25, circulating blasts ≥ 1%, constitutional symptoms; applies at any time. MSD Manual PMF: ruxolitinib approved for intermediate/high risk; fedratinib, pacritinib, momelotinib; works irrespective of JAK2; abrupt withdrawal syndrome; teardrop cells and nucleated RBCs; leukoerythroblastosis from extramedullary haematopoiesis. Ann Hematol 2025 post-transplant ruxolitinib. DIPSS point weights (Hb 2 points), MIPSS70, momelotinib for anaemia, pacritinib for thrombocytopenia, splenic irradiation, luspatercept, kala-azar mimic recalled, marked. Calculator: dipsscalc. */
registerPage({
id: "myelofibrosis",
title: "Myelofibrosis (primary and post-PV/ET)",
subtitle: "Myelofibrosis is a myeloproliferative neoplasm with marrow fibrosis and extramedullary haematopoiesis. It causes anaemia, massive splenomegaly, constitutional symptoms and a leukoerythroblastic film with teardrop cells. It may be primary or follow PV or ET. Risk is assessed with DIPSS. JAK inhibitors such as ruxolitinib relieve spleen size and symptoms, and allogeneic transplant is the only cure, for selected higher-risk patients. Anaemia support and transfusion are central to care.",
age: "Adults over 60", specs: ["onc","medicine"],
keywords: ["myelofibrosis","primary myelofibrosis","post-polycythaemia myelofibrosis","teardrop cells","dacrocytes","leukoerythroblastic","massive splenomegaly","DIPSS","ruxolitinib","JAK inhibitor","dry tap","extramedullary haematopoiesis"],
related: ["mpn-polycythaemia","essential-thrombocythaemia","splenomegaly-approach","pancytopenia-aplastic","peripheral-blood-film","transfusion-adult","hairy-cell-leukaemia","kala-azar","myelodysplastic-syndromes"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Transplant is the only cure;${r(1)} DIPSS guides risk;${r(2)} ruxolitinib for intermediate/high-risk spleen and symptoms.${r(3)}</p>
<div class="glance">
<div><h4>Blood</h4><p>Teardrops, NRBC.</p></div>
<div><h4>Spleen</h4><p>Massive.</p></div>
<div><h4>Marrow</h4><p>Fibrosis, dry tap.</p></div>
<div><h4>Risk</h4><p>DIPSS.</p></div>
<div><h4>Drug</h4><p>JAK inhibitor.</p></div>
<div><h4>Cure</h4><p>Transplant.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Massive splenomegaly in Bhutan: exclude kala-azar, malaria, portal hypertension and lymphoma before labelling myelofibrosis ${LB.loc()}. Ruxolitinib requires specialist supply ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Median survival ranges from &gt; 15 years (low risk) to ~1.5 years (high risk) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Clonal stem cell (JAK2, CALR, MPL) releases cytokines driving fibrosis; haematopoiesis shifts to spleen/liver.${r(3)}</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Molecular scores (MIPSS70) versus DIPSS for transplant decisions.${r(1)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Fatigue, anaemia, early satiety, left upper quadrant pain (splenic infarct), night sweats, weight loss, itch, gout; portal hypertension; extramedullary masses.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>CML, hairy cell leukaemia, marrow metastases, TB, kala-azar, MDS with fibrosis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FBC, film (teardrop cells, leukoerythroblastic), LDH, urate.${r(3)}</li><li>JAK2/CALR/MPL, BCR::ABL1; marrow trephine (reticulin fibrosis).</li><li>Ultrasound spleen size; HLA typing if transplant candidate.</li></ul>
` },

{ id: "staging", title: "DIPSS calculator", html: `
<p>Enter details: the tool gives DIPSS risk.</p>
<div class="calc" data-calc="dipsscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Low risk asymptomatic: observe.</li><li>Symptomatic splenomegaly: ruxolitinib (or fedratinib; pacritinib if platelets low; momelotinib if anaemic) — taper, don't stop abruptly.${r(3)}</li><li>Anaemia: transfusion, ESA, danazol, luspatercept ${LB.exp()}.</li><li>Intermediate-2/high: allogeneic transplant evaluation.${r(1)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("allopurinol")}; ${dr("folic_acid")}; ruxolitinib (specialist, plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Older adults: symptom-focused care.</li><li>Iron overload from transfusions: chelation.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Massive spleen, teardrops, JAK2+", "Myelofibrosis — DIPSS, ruxolitinib"],["Stopped ruxolitinib suddenly, unwell", "Withdrawal syndrome — restart/taper"],["Severe LUQ pain", "Splenic infarct — analgesia"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Transfusion dependence, splenic infarction, portal hypertension, infection, AML transformation.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>FBC, spleen size, symptom scores.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Splenomegaly + leukoerythroblastic film", [F.s("JAK2/CALR/MPL, BCR::ABL1, marrow"), F.a, F.d("Myelofibrosis confirmed?"), F.b([["Yes", F.e("DIPSS → observe / JAK inhibitor / transplant")], ["No", F.e("Other causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Abrupt JAK inhibitor stop", "Rebound symptoms", "Taper"],["Missing kala-azar", "Treatable infection", "rK39 test"],["Splenectomy without expertise", "High morbidity", "Specialist"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Film hallmark?", "Teardrop cells, leukoerythroblastic picture.")}
${qa("Intern/MO", "Only curative option?", "Allogeneic stem cell transplant.")}
${qa("Specialist", "DIPSS factors?", "Age &gt; 65, Hb &lt; 100, WBC &gt; 25, blasts ≥ 1%, symptoms.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Transplant in myelofibrosis review 2024 (PMC pmid 38966064) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/pmid/38966064" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Myelofibrosis risk and management. Curr Hematol Malig Rep 2024 (via search summary). <a href="https://link.springer.com/content/pdf/10.1007/s11899-024-00729-8.pdf" target="_blank" rel="noopener">Springer</a></li>
<li id="ref-3">MSD Manual Professional. Primary myelofibrosis (via search summary). <a href="https://www.msdmanuals.com/professional/hematology-and-oncology/myeloproliferative-disorders/primary-myelofibrosis-pmf" target="_blank" rel="noopener">MSD</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["DIPSS, JAK inhibitors, transplant, film", "<span class='warn'>Search summary</span>", "Reviews/MSD"],["Point weights, anaemia options", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "dipsscalc"]], "qc")}
` }
]
});
