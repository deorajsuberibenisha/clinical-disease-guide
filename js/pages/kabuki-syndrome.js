/* Kabuki syndrome — NEW (batch N-302, 22 Dec 2026). Related: microdeletion-syndromes, genetic-counselling, intellectual-disability-adult, primary-immunodeficiency, chd-child, cleft-child, hearing-loss, short-stature, itp, feeding-difficulties-child. Sources: no search run this batch — recalled from Adam MP et al. Kabuki syndrome: international consensus diagnostic criteria (J Med Genet 2019), GeneReviews Kabuki syndrome (Adam MP, Hudgins L), marked. Calculator: kabukicalc. */
registerPage({
id: "kabuki-syndrome",
title: "Kabuki syndrome",
subtitle: "A multisystem genetic syndrome caused by KMT2D (most) or KDM6A variants, about 1 in 32,000 births (recalled; international consensus diagnostic criteria, Adam 2019). Features: Long palpebral fissures with eversion of the lateral lower eyelid; arched eyebrows sparse laterally; prominent cup-shaped ears; short columella; Persistent fetal fingertip pads; Mild to moderate intellectual disability; hypotonia; Postnatal growth deficiency; Congenital heart disease (coarctation, septal defects); Renal anomalies; cleft palate; hearing loss; Immune deficiency (hypogammaglobulinaemia, recurrent infections) and autoimmunity (ITP, autoimmune haemolysis); Hyperinsulinaemic hypoglycaemia in infancy (especially KDM6A); Feeding difficulty; joint laxity; seizures; Diagnosis (consensus criteria): infantile hypotonia, developmental delay or intellectual disability plus a pathogenic KMT2D or KDM6A variant, or typical facial features with persistent fingertip pads or other supportive features. Management: Echocardiography and renal ultrasound; hearing and vision assessment; Immunoglobulins, vaccine responses, FBC; glucose monitoring in infancy; Feeding and growth support; growth hormone if deficient; Developmental therapies; seizure care; Genetic counselling: KMT2D is autosomal dominant (mostly de novo); KDM6A is X-linked;",
age: "Children (lifelong)", specs: ["paeds"],
keywords: ["Kabuki syndrome","KMT2D KDM6A","long palpebral fissures lower eyelid eversion","persistent fetal fingertip pads","intellectual disability hypotonia syndrome","congenital heart coarctation syndrome","hypogammaglobulinaemia autoimmunity child","hyperinsulinaemic hypoglycaemia infant syndrome","cleft palate hearing loss syndrome","consensus diagnostic criteria Kabuki","growth deficiency syndrome","X-linked KDM6A"],
related: ["microdeletion-syndromes","genetic-counselling","intellectual-disability-adult","primary-immunodeficiency","chd-child","cleft-child","hearing-loss","short-stature","itp","feeding-difficulties-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A hypotonic child with developmental delay, long eye openings with everted outer lower lids, arched sparse eyebrows, prominent ears and persistent fingertip pads may have Kabuki syndrome — confirm with KMT2D/KDM6A testing, then screen heart, kidneys, hearing, vision, immunity (low immunoglobulins, autoimmune cytopenias) and infant glucose, with developmental and feeding support.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Gene</h4><p>KMT2D.</p></div>
<div><h4>Eyes</h4><p>Long fissures.</p></div>
<div><h4>Fingers</h4><p>Fetal pads.</p></div>
<div><h4>Heart</h4><p>Coarctation.</p></div>
<div><h4>Immune</h4><p>Low Ig.</p></div>
<div><h4>Infant</h4><p>Hypoglycaemia.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, genetic confirmation requires referral abroad; echo, renal ultrasound, immunoglobulins and audiology can be done at JDWNRH — recurrent infections in a dysmorphic child warrant immunoglobulin testing ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare multisystem syndrome ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Histone methylation (chromatin) defect.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Criteria for clinical-only diagnosis.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>As above; friendly personality often.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>CHARGE, 22q11.2 deletion, Turner, other chromatinopathies.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Gene panel, echo, renal US, immunoglobulins, FBC, glucose, audiology, ophthalmology.</li></ul>
` },

{ id: "staging", title: "Kabuki screening tool", html: `
<p>Tick features: the tool suggests testing and screening.</p>
<div class="calc" data-calc="kabukicalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Organ screening, immune, endocrine, development.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("ivig")} if hypogammaglobulinaemia with infections; diazoxide for hyperinsulinism (specialist).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Infants: hypoglycaemia, feeding.</li><li>Adolescents: autoimmunity, obesity.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Recurrent pneumonia", "Immunoglobulins; IVIG if low"],["Neonatal hypoglycaemia + dysmorphism", "Hyperinsulinism work-up, KDM6A"],["Easy bruising", "FBC — ITP"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Infections, cytopenias, cardiac disease, learning disability.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Annual multisystem review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Hypotonia + dysmorphism", [F.s("Facial features + fingertip pads?"), F.a, F.d("Suggestive?"), F.b([["Yes", F.e("KMT2D/KDM6A testing; screening")], ["No", F.e("Microarray/exome")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not checking immunity", "Severe infections", "Immunoglobulins"],["Missing infant hypoglycaemia", "Brain injury", "Glucose monitoring"],["No echo", "Missed coarctation", "Screen"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest gene?", "KMT2D.")}
${qa("Intern/MO", "Hand sign?", "Persistent fetal fingertip pads.")}
${qa("Specialist", "Immune issue?", "Hypogammaglobulinaemia/autoimmunity.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Adam MP et al. Kabuki consensus criteria (J Med Genet 2019) (recalled, not searched). <a href="https://pubmed.ncbi.nlm.nih.gov/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">GeneReviews. Kabuki syndrome (recalled). <a href="https://www.ncbi.nlm.nih.gov/books/NBK62111/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-3">Kabuki syndrome reviews (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["All content", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "kabukicalc"]], "qc")}
` }
]
});
