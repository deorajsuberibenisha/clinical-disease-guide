/* Beta-thalassaemia — NEW (batch N-194, 22 Dec 2026). Related: anaemia-adult, anaemia-child, sickle-cell-disease, hereditary-spherocytosis, splenectomy-asplenia, splenomegaly-approach, hf-child, dm-adult, osteoporosis-adult, hepatitis-b-pregnancy. Sources (search summaries): Farmakis D, et al. 2021 TIF Guidelines for management of transfusion-dependent thalassaemia (4th edn; HemaSphere 2022 summary PMC9345633; DOAJ; UCL Discovery; NCBI Bookshelf tifgmtdt4 chapters; TIF slideshare; thalassaemia.org.cy PDF; iris.unica.it): MRI T2*-guided chelation estimated 71% reduction in iron-overload mortality; iron overload cardiomyopathy reversible with intensive chelation; chelation chapter on regimens. 2025 TIF guideline for TDT (HemaSphere 2025;9:e70095; PubMed 40045934). Pre-transfusion Hb 9.5–10.5 (11–12 with cardiac disease), 10–15 mL/kg, leucodepleted red cells, start chelation after 10–20 transfusions or ferritin &gt; 1000, deferasirox/deferiprone (agranulocytosis — weekly FBC)/desferrioxamine, T2* &lt; 20 ms cardiac iron, liver iron concentration, luspatercept, HSCT, gene therapy, HbA2 &gt; 3.5% trait, iron deficiency mimic (Mentzer index), carrier screening, Bhutan HbE recalled, marked. Calculator: thalcalc. */
registerPage({
id: "beta-thalassaemia",
title: "Beta-thalassaemia",
subtitle: "Beta-thalassaemia is an inherited reduction (β⁺) or absence (β⁰) of beta-globin chain synthesis. It is very common across South and South-East Asia, the Mediterranean and the Middle East, including among Bhutanese populations, where HbE/β-thalassaemia is important. Carriers (trait) have mild microcytosis with raised HbA2 (> 3.5%) and need no treatment, only counselling. Transfusion-dependent thalassaemia (major, or severe HbE/β) presents at 6–24 months with severe anaemia, hepatosplenomegaly, growth failure and bone deformity. TIF 2021 guidance is regular transfusion keeping pre-transfusion Hb around 9.5–10.5 g/dL, iron chelation (deferasirox, deferiprone, desferrioxamine) guided by ferritin and MRI T2* (which cut cardiac iron deaths by ~71%), endocrine, bone and cardiac surveillance, and splenectomy only in selected cases. Haematopoietic stem cell transplant is curative. Non-transfusion-dependent forms also need iron monitoring.",
age: "Children from 6 months; lifelong", specs: ["paeds","medicine","ph"],
keywords: ["beta thalassaemia","thalassaemia major","thalassaemia trait","HbE beta thalassaemia","transfusion dependent thalassaemia","NTDT","iron overload","chelation","deferasirox","desferrioxamine","cardiac T2* MRI","HbA2 raised"],
related: ["anaemia-adult","anaemia-child","sickle-cell-disease","hereditary-spherocytosis","splenectomy-asplenia","splenomegaly-approach","hf-child","dm-adult","osteoporosis-adult","hepatitis-b-pregnancy"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">2021 TIF guidance: transfusion + chelation;${r(1)} MRI T2*-guided chelation cut iron-overload deaths ~71%;${r(1,2)} iron cardiomyopathy reversible with intensive chelation.${r(2)}</p>
<div class="glance">
<div><h4>Trait</h4><p>HbA2 &gt; 3.5%.</p></div>
<div><h4>Major</h4><p>6–24 months.</p></div>
<div><h4>Transfuse</h4><p>Pre-Hb 9.5–10.5.</p></div>
<div><h4>Chelate</h4><p>Ferritin &gt; 1000.</p></div>
<div><h4>Heart</h4><p>T2* MRI.</p></div>
<div><h4>Cure</h4><p>HSCT.</p></div>
</div>
${box("bt", "Bhutan note", `<p>HbE and β-thalassaemia trait are common in southern Bhutan — screen microcytic patients with normal ferritin by Hb electrophoresis/HPLC, and offer carrier counselling to couples ${LB.loc()}. Transfusion and desferrioxamine/deferasirox are provided at JDWNRH and regional hospitals; MRI T2* may need referral ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>~1.5% of the world population carry β-thalassaemia; HbE/β-thalassaemia is the commonest severe form in parts of Asia ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Excess unpaired α-chains precipitate → ineffective erythropoiesis, haemolysis → marrow expansion, splenomegaly, increased iron absorption (low hepcidin) plus transfusional iron.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Transfusion thresholds in NTDT; choice/combination of chelators; luspatercept role.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Major: pallor, failure to thrive, hepatosplenomegaly, frontal bossing, maxillary hyperplasia, jaundice. Iron overload: endocrinopathy (delayed puberty, diabetes, hypothyroidism), cardiomyopathy, liver fibrosis. Trait: asymptomatic.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Iron deficiency, α-thalassaemia, HbE disease, sideroblastic anaemia, anaemia of chronic disease.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FBC (microcytosis, Mentzer index &lt; 13), film, ferritin, Hb electrophoresis/HPLC (HbA2, HbF, HbE).</li><li>Genotyping; family screening.</li><li>TDT monitoring: ferritin 3-monthly, cardiac T2* and liver iron MRI yearly, endocrine and bone tests, viral serology.${r(2)}</li></ul>
` },

{ id: "staging", title: "Thalassaemia tool", html: `
<p>Enter values: the tool screens for trait and checks transfusion/chelation targets.</p>
<div class="calc" data-calc="thalcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Trait: reassurance, avoid unnecessary iron, partner testing.</li><li>TDT: transfusions every 2–5 weeks keeping pre-transfusion Hb 9.5–10.5 g/dL.${r(1)}</li><li>Chelation from ferritin &gt; 1000 µg/L or ~10–20 transfusions; intensify for cardiac T2* &lt; 20 ms.${r(1,2)}</li><li>Folic acid in NTDT; vaccinations; hepatitis B vaccine.</li><li>Splenectomy only if hypersplenism (vaccinate, penicillin prophylaxis, thrombosis risk).</li><li>HSCT from matched sibling (curative); luspatercept/gene therapy where available.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("desferrioxamine")}; ${dr("folic_acid")}; deferasirox, deferiprone, luspatercept (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy in TDT: pre-conception cardiac/endocrine review; stop deferasirox/deferiprone.</li><li>NTDT: periodic iron assessment; transfuse for stress/growth failure.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Microcytosis, ferritin normal, HbA2 5%", "β-thal trait: counsel, no iron"],["Child, ferritin 3500, T2* 12 ms", "Intensive combination chelation; cardiology"],["Fever on deferiprone", "FBC for agranulocytosis; stop drug"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Iron-overload cardiomyopathy (leading cause of death), endocrinopathies, osteoporosis, liver disease, transfusion infections, alloimmunisation, thrombosis, extramedullary haematopoiesis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Monthly transfusion clinic; 3-monthly ferritin; yearly MRI, endocrine, bone, echo.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Microcytic anaemia", [F.s("Ferritin; Hb HPLC"), F.a, F.d("Thalassaemia?"), F.b([["Trait", F.e("Counsel; partner screening")], ["Major/TDT", F.e("Transfusion + chelation + surveillance")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Iron for trait", "Iron overload", "Check ferritin"],["Under-transfusion", "Bone deformity, growth failure", "Pre-Hb 9.5–10.5"],["No cardiac MRI", "Silent cardiac iron", "T2*"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Trait marker?", "Raised HbA2 (&gt; 3.5%).")}
${qa("Intern/MO", "Pre-transfusion Hb target?", "9.5–10.5 g/dL.")}
${qa("Specialist", "Tool guiding cardiac chelation?", "MRI T2*.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Farmakis D, et al. 2021 TIF guidelines for TDT (HemaSphere summary, PMC9345633) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/9345633" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">TIF Guidelines 4th edition (NCBI Bookshelf) (via search summary). <a href="https://ncbi.nlm.nih.gov/books/n/tifgmtdt4/Ch5" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-3">TIF guidelines for TDT 2025 (PubMed 40045934) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/40045934/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["T2* mortality benefit, reversible cardiomyopathy, guideline editions", "<span class='warn'>Search summary</span>", "TIF 2021/2025"],["Hb target, ferritin thresholds, chelator details", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "thalcalc"]], "qc")}
` }
]
});
