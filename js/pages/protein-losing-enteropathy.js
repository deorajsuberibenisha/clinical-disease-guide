/* Protein-losing enteropathy — NEW (batch N-174, 22 Dec 2026). Related: oedema-adult, nephrotic-child, cirrhosis-adult, crohns-adult, coeliac-malabsorption, pericarditis-adult, hf-adult, achd-adult, lymphopenia-approach, nutrition-adult. Sources (search summaries): StatPearls PLE (NBK article 27885): faecal A1AT is the primary test; 24-h stool A1AT clearance (normal &lt; 13 mL/24 h); exclude other causes of hypoalbuminaemia; radiolabelled albumin scintigraphy alternative; PLE in ~5% after Fontan. Clin Exp Gastroenterol review (PMC5522668): test of choice; &gt; 60 associated conditions; lymphatic mechanisms. PubMed 19789526 case review. South Tees lab: check serum A1AT (low serum lowers faecal value). Cleveland Clinic patient info. Lymphopenia, hypogammaglobulinaemia in lymphatic PLE, diarrhoea may increase clearance threshold (&gt; 24–56), MCT diet, octreotide, Fontan therapies (budesonide) recalled, marked. Calculator: plecheck. */
registerPage({
id: "protein-losing-enteropathy",
title: "Protein-losing enteropathy",
subtitle: "In protein-losing enteropathy, plasma proteins leak excessively into the gut, causing low albumin and oedema. It is diagnosed once kidney loss (proteinuria) and liver failure have been excluded. Causes include mucosal disease (IBD, coeliac disease, infections), lymphatic obstruction (intestinal lymphangiectasia, constrictive pericarditis, right heart failure, after the Fontan operation) and autoimmune disease. Faecal alpha-1 antitrypsin clearance confirms it. Treat the cause, and use a high-protein, low-fat diet with MCT for lymphatic causes.",
age: "All ages", specs: ["gi","medicine","paeds"],
keywords: ["protein-losing enteropathy","PLE","hypoalbuminaemia gut","faecal alpha-1 antitrypsin","intestinal lymphangiectasia","Waldmann disease","Fontan protein losing enteropathy","MCT diet","enteric protein loss"],
related: ["oedema-adult","nephrotic-child","cirrhosis-adult","crohns-adult","coeliac-malabsorption","pericarditis-adult","hf-adult","achd-adult","lymphopenia-approach","nutrition-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Faecal alpha-1 antitrypsin is the test of choice;${r(1,2)} exclude renal and hepatic causes of low albumin first;${r(1)} &gt; 60 associated conditions.${r(2)}</p>
<div class="glance">
<div><h4>Sign</h4><p>Low albumin, oedema.</p></div>
<div><h4>Exclude</h4><p>Proteinuria, liver.</p></div>
<div><h4>Test</h4><p>Faecal A1AT.</p></div>
<div><h4>Mucosal</h4><p>IBD, coeliac.</p></div>
<div><h4>Lymphatic</h4><p>Lymphangiectasia, Fontan.</p></div>
<div><h4>Diet</h4><p>Low fat + MCT.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Faecal A1AT may need referral; in practice, low albumin with normal urine protein and liver function plus GI symptoms should prompt endoscopy and stool tests at JDWNRH ${LB.loc()}. Consider intestinal TB and parasites locally ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Normally &lt; 10% of albumin catabolism occurs via the gut; in PLE this rises markedly ${LB.exp()}.</p>
` },

{ id: "patho", title: "Causes", html: `
${tbl(["Mechanism", "Examples"], [["Erosive mucosal", "IBD, GI cancers, NSAID enteropathy, C. difficile"],["Non-erosive mucosal", "Coeliac disease, Ménétrier disease, SLE, amyloidosis, tropical sprue, parasites, SIBO"],["Lymphatic", "Primary intestinal lymphangiectasia, lymphoma, constrictive pericarditis, right heart failure, Fontan, TB"]])}
<p>${r(2)}${LB.exp()}</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Diarrhoea alters faecal A1AT thresholds; protocols vary.${r(1)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Oedema, ascites, pleural effusions; diarrhoea or none; infections (low immunoglobulins, lymphopenia in lymphatic types); growth failure in children.</p>
` },

{ id: "ddx", title: "Differential of hypoalbuminaemia", html: `
<p>Nephrotic syndrome, liver failure, malnutrition, inflammation, burns, capillary leak.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Urine protein (ACR/PCR), liver function, INR.</li><li>Faecal A1AT concentration/clearance; check serum A1AT.${r(1,3)}</li><li>Lymphocytes, immunoglobulins, coeliac serology, endoscopy with biopsies, echo (constriction, Fontan), CT/MR enterography.</li></ul>
` },

{ id: "staging", title: "PLE checker", html: `
<p>Enter values and tick features: the tool suggests mechanism.</p>
<div class="calc" data-calc="plecheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Treat cause (gluten-free diet, IBD therapy, pericardiectomy, cardiac optimisation).</li><li>High-protein, low-long-chain-fat diet with MCT for lymphatic PLE ${LB.exp()}.</li><li>Diuretics, compression; albumin infusions give temporary benefit.</li><li>Octreotide, budesonide (Fontan) in selected cases; immunoglobulin if recurrent infections.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("furosemide")}; ${dr("spironolactone")}; ${dr("albumin")} (temporary); ${dr("octreotide")} (specialist).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children after Fontan: PLE in ~5%, poor prognosis — cardiology.${r(1)}</li><li>Pregnancy: oedema overlap with pre-eclampsia.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Albumin 18, no proteinuria, normal LFT, lymphopenia", "Lymphatic PLE — endoscopy, MRI lymphangiography"],["Child post-Fontan with oedema", "PLE — cardiology; faecal A1AT"],["Raised JVP, Kussmaul sign, low albumin", "Constrictive pericarditis"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Infections, thrombosis, malnutrition, fat-soluble vitamin deficiency.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Albumin, weight, immunoglobulins.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Low albumin with oedema", [F.s("Urine protein, LFT/INR"), F.a, F.d("Normal kidney and liver results?"), F.b([["Yes", F.e("Faecal A1AT — PLE; find cause")], ["No", F.e("Nephrotic or liver disease")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Repeated albumin infusions only", "No cure", "Find cause"],["Missing constrictive pericarditis", "Treatable cause", "Check JVP, echo"],["Ignoring low immunoglobulins", "Infections", "Measure"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Diagnostic stool test?", "Faecal alpha-1 antitrypsin.")}
${qa("Intern/MO", "First step in low albumin + oedema?", "Exclude proteinuria and liver disease.")}
${qa("Specialist", "Diet in lymphangiectasia?", "Low long-chain fat with MCT, high protein.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">StatPearls. Protein-losing enteropathy (via search summary). <a href="https://www.statpearls.com/articlelibrary/viewarticle/27885" target="_blank" rel="noopener">StatPearls</a></li>
<li id="ref-2">Protein-losing enteropathy review (PMC5522668) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/5522668" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">South Tees Pathology. Faecal alpha-1 antitrypsin (via search summary). <a href="https://www.southtees.nhs.uk/services/pathology/tests/faecal-alpha-1-antitrypsin/" target="_blank" rel="noopener">South Tees</a></li>
<li id="ref-4">Protein-losing enteropathy: case illustrations and review (PubMed 19789526) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/19789526/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Test, clearance, causes, Fontan", "<span class='warn'>Search summary</span>", "StatPearls/PMC"],["Diet, drugs, lymphatic features", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "plecheck"]], "qc")}
` }
]
});
