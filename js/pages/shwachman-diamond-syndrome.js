/* Shwachman-Diamond syndrome — NEW (batch N-452, 22 Dec 2026). Related: inherited-bone-marrow-failure, neutropenia-approach, exocrine-pancreatic-insufficiency, myelodysplastic-syndromes, acute-myeloid-leukaemia, pancytopenia-aplastic, diamond-blackfan-anaemia, short-stature, cartilage-hair-hypoplasia, genetic-counselling. Sources (search summaries): GeneReviews Shwachman-Diamond syndrome NBK1756, updated 2024 (PubMed 20301722 — biallelic SBDS in most, with DNAJC21, EFL1 and SRP54 also causative and autosomal recessive inheritance; persistent or intermittent neutropenia as an early finding in almost all children; complete blood counts at least every three to six months; nutrition and fat-soluble vitamin assessment every six months; haematopoietic stem cell transplantation for severe pancytopenia, myelodysplastic syndrome or acute myeloid leukaemia); Blood 2023 review (PubMed 36542827, PMC10082379 — optimal surveillance and transplant timing not established; single-cell DNA sequencing detecting premalignant biallelic TP53-mutated clones); PMC7984274 17-centre North American cohort (3-year overall survival 11% with leukaemia and 51% with myelodysplastic syndrome; surveillance performed in a minority; call for better algorithms); registry data on improved outcomes with routine marrow surveillance and pre-malignant transplantation. The combined presentation that is split between teams, the improvement of pancreatic function with age and the trap of a normal faecal elastase, the skeletal findings and contrast with cystic fibrosis, the intermittency of neutropenia, and the practical points that change outcome recalled, marked. Calculator: sdscalc. */
registerPage({
id: "shwachman-diamond-syndrome",
title: "Shwachman-Diamond syndrome",
subtitle: "GeneReviews, registry studies and a review (via search summary): most cases involve biallelic SBDS variants and the syndrome is usually autosomal recessive, though DNAJC21, EFL1 and SRP54 can also cause it, with the DNAJC21, EFL1 and SBDS forms inherited in an autosomal recessive manner; in almost all affected children persistent or intermittent neutropenia is an early finding; surveillance recommendations include complete blood counts at least every three to six months and assessment of nutrition and fat-soluble vitamin levels every six months, and haematopoietic stem cell transplantation should be considered for treatment of severe pancytopenia, myelodysplastic syndrome or acute myeloid leukaemia; registry data suggest outcomes are improved for patients who undergo routine bone marrow surveillance and receive a transplant before developing an overt malignancy, while a 2023 review notes that the optimal approach to haematological surveillance and the timing of transplantation is not clearly established; in a 17-centre North American cohort overall survival at 3 years was 11% for patients with leukaemia and 51% for patients with myelodysplastic syndrome, most patients were already known to have the syndrome before malignancy, yet bone marrow surveillance before myeloid malignancy diagnosis had been done in only three of nine patients with leukaemia and 46% of those with myelodysplastic syndrome, and the authors called for improved surveillance algorithms and risk stratification; single-cell DNA sequencing of bone marrow can detect premalignant biallelic TP53-mutated clones before clinical diagnosis; no formal international consensus guideline was found. Recalled: the classic presentation is a baby with steatorrhoea and failure to thrive who also has neutropenia, and the two halves are often investigated by separate teams who never put them together, which is the commonest reason for delay; the pancreatic insufficiency is present from infancy but characteristically IMPROVES with age, so about half of children no longer need enzyme replacement by school age, and a normal faecal elastase in an older child therefore does not exclude the diagnosis — this trips people up repeatedly; the skeletal findings are metaphyseal chondrodysplasia with a narrow thorax and short stature, which distinguishes it from cystic fibrosis, the other great cause of childhood steatorrhoea, in which sweat chloride is raised and the blood count is normal; the neutropenia is usually intermittent rather than constant, so a single normal count means nothing and serial counts are needed; the practical points that change outcome are serial full blood counts with annual or more frequent bone marrow examination, fat-soluble vitamin replacement, enzyme replacement while needed, and referral for transplantation planning BEFORE overt leukaemia because survival once leukaemia develops is dismal.",
age: "Infants, children and adults", specs: ["id","gi","paeds"],
keywords: ["shwachman-diamond syndrome","sbds","steatorrhoea with neutropenia","pancreatic insufficiency that improves with age","metaphyseal chondrodysplasia with short stature","intermittent neutropenia","bone marrow surveillance before leukaemia","normal faecal elastase does not exclude it"],
related: ["inherited-bone-marrow-failure","neutropenia-approach","exocrine-pancreatic-insufficiency","myelodysplastic-syndromes","acute-myeloid-leukaemia","pancytopenia-aplastic","diamond-blackfan-anaemia","short-stature","cartilage-hair-hypoplasia","genetic-counselling"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A baby with steatorrhoea and failure to thrive who also has neutropenia has Shwachman-Diamond syndrome until proved otherwise — the two halves are often investigated separately, pancreatic function IMPROVES with age so a normal faecal elastase in an older child does not exclude it, and the neutropenia is intermittent, so one normal count means nothing.${r(1,2)}</p>
<div class="glance">
<div><h4>Stools</h4><p>Fatty.</p></div>
<div><h4>Neutrophils</h4><p>Low, on and off.</p></div>
<div><h4>Pancreas</h4><p>Improves with age.</p></div>
<div><h4>Bones</h4><p>Metaphyseal.</p></div>
<div><h4>Risk</h4><p>Leukaemia.</p></div>
<div><h4>Act</h4><p>Survey the marrow.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, put the two halves together: a child being investigated for malabsorption who also has a low neutrophil count needs this diagnosis considered, not two separate referrals. Do serial full blood counts, since neutropenia is intermittent. Replace fat-soluble vitamins and pancreatic enzymes while they are needed, and discuss transplantation planning BEFORE leukaemia develops, since survival afterwards is dismal ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Autosomal recessive ribosome assembly disorder; SBDS in most ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>SBDS and its partners are needed to release the ribosome assembly factor eIF6; impaired ribosome maturation affects marrow, pancreas and bone, with TP53-mutated clones emerging in the marrow.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>How to survey the marrow and when to transplant; no consensus guideline exists.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Exocrine pancreatic insufficiency from infancy with steatorrhoea and failure to thrive, improving with age in about half.</li><li>Persistent or intermittent neutropenia in almost all; anaemia and thrombocytopenia later.</li><li>Metaphyseal chondrodysplasia with short stature and a narrow thorax; myelodysplastic syndrome and acute myeloid leukaemia.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Cystic fibrosis", "Raised sweat chloride; normal blood count"],["Pearson syndrome", "Sideroblastic anaemia; mitochondrial deletion"],["Severe congenital neutropenia", "No pancreatic disease; ELANE"],["Cartilage-hair hypoplasia", "Sparse hair, immune defect; RMRP"],["Coeliac disease", "Serology and biopsy; normal counts"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Serial full blood counts, at least every three to six months; faecal elastase, recognising it may normalise with age.</li><li>SBDS sequencing, with DNAJC21, EFL1 and SRP54 if negative.</li><li>Bone marrow examination with cytogenetics at baseline and on surveillance; skeletal survey; fat-soluble vitamins every six months.</li></ul>
` },

{ id: "staging", title: "Shwachman-Diamond tool", html: `
<p>Enter neutrophil count, age and faecal elastase: the tool sets surveillance and flags transplant planning.</p>
<div class="calc" data-calc="sdscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Pancreatic enzyme replacement while needed, with fat-soluble vitamin supplementation.${r(1,2)}</li><li>Complete blood counts at least every three to six months; nutrition and vitamin assessment every six months.</li><li>Bone marrow surveillance, since outcomes are better when transplantation happens before overt malignancy.</li><li>Haematopoietic stem cell transplantation for severe pancytopenia, myelodysplastic syndrome or acute myeloid leukaemia.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Growth factors are used with caution; transplantation is the definitive marrow treatment.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Older children: pancreatic function may have normalised; the marrow risk has not.</li><li>Adults: malignancy surveillance continues lifelong.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Normal faecal elastase in an older child", "Does not exclude the diagnosis"],["One normal neutrophil count", "Repeat; neutropenia is intermittent"],["New cytopenia or blasts", "Urgent marrow examination and transplant discussion"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Myelodysplastic syndrome and acute myeloid leukaemia with poor survival, severe infection, malnutrition, short stature.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>3-6-monthly blood counts, 6-monthly nutrition and vitamins, periodic marrow surveillance.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Child with steatorrhoea and a low neutrophil count", [F.s("Sweat chloride; faecal elastase; serial blood counts; SBDS sequencing; skeletal survey"), F.a, F.d("Biallelic SBDS variants or the full clinical picture?"), F.b([["Yes", F.e("Shwachman-Diamond syndrome: enzyme and vitamin replacement, marrow surveillance, transplant planning")], ["No", F.e("Cystic fibrosis or another cause")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Investigating gut and blood separately", "Commonest cause of delay", "Put the two halves together"],["Excluding it on a normal elastase", "Diagnosis missed in older children", "Pancreatic function improves with age"],["Waiting for leukaemia", "Survival then is dismal", "Survey the marrow and plan transplantation early"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which two systems are affected first?", "Pancreas and bone marrow.")}
${qa("Intern/MO", "Is the neutropenia constant?", "No — it is often intermittent.")}
${qa("Specialist", "What was 3-year survival with leukaemia in the reported cohort?", "About 11 per cent.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews. Shwachman-Diamond syndrome (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK1756/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">Myeloid malignancy in Shwachman-Diamond syndrome: North American cohort (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7984274" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Genes and inheritance, surveillance intervals, transplant indications, cohort survival figures, TP53 clone detection", "<span class='warn'>Search summary</span>", "GeneReviews 2024/cohort"],["Split-presentation delay, improvement of pancreatic function with age, skeletal findings and cystic fibrosis contrast, intermittency of neutropenia", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "sdscalc"]], "qc")}
` }
]
});
