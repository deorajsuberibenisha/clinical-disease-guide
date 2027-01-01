/* Myhre syndrome — NEW (batch N-449, 22 Dec 2026). Related: constrictive-pericarditis, pericardial-effusion, hypertrophic-cardiomyopathy, pulmonary-hypertension, hearing-loss, short-stature, scoliosis, genetic-counselling, intellectual-disability-adult, osteogenesis-imperfecta. Sources (search summaries): GeneReviews Myhre syndrome NBK425723 (limiting tissue trauma as the single most important preventive measure, with non-invasive alternatives where possible; agents and circumstances to avoid including smoking, tissue trauma, elective tracheal surgery or intubation, tracheal resection and growth hormone therapy; medical therapy for systemic or pulmonary hypertension; long-term tracheostomy for complete or recurrent tracheal stenosis; fibrosis occurring spontaneously or after surgery or trauma); Starr et al. 2015, Am J Med Genet A (PubMed 28406602 — routine cardiopulmonary surveillance; surgery with extreme caution and as little invasion as possible; two individuals with restrictive cardiomyopathy not surviving heart and heart-lung transplantation); PubMed 35025139 tetralogy of Fallot study. The inversion that doing less is the treatment, the physical and radiographic phenotype, the SMAD4 gain-of-function mechanism contrasted with loss-of-function SMAD4 disorders, and the need for early rather than late cardiorespiratory assessment recalled, marked. Calculator: myhrecalc. */
registerPage({
id: "myhre-syndrome",
title: "Myhre syndrome",
subtitle: "GeneReviews and a case series (via search summary): no formal consensus guideline exists, and management advice comes from a 2015 case series and the GeneReviews entry; routine cardiopulmonary surveillance is recommended, and surgical intervention should be approached with extreme caution and with as little invasion as possible because of the risk of fibrosis; limiting tissue trauma appears to be the single most important preventive measure, and when possible alternative non-invasive approaches should be pursued during diagnosis and management; agents and circumstances to avoid are listed as smoking, tissue trauma, elective tracheal surgery or intubation if possible, tracheal resection, and growth hormone therapy; in the 2015 series two affected individuals with restrictive cardiomyopathy treated with heart and heart-lung transplantation did not survive postoperative complications; medical therapy for systemic or pulmonary hypertension is listed, and long-term tracheostomy may be required for those with complete or recurrent tracheal stenosis; fibrosis can occur in the absence of injury, spontaneously, or develop following surgery or trauma; a 2022 study on tetralogy of Fallot in this syndrome says more research is needed on whether postoperative haemodynamics resemble restrictive physiology. Recalled: this is the syndrome in which doing less is the treatment, and that inversion is the thing to remember — every intervention risks provoking fibrosis, so a cardiac catheter, a tracheal dilatation, a joint operation or an intubation can each set off a process far worse than the problem being treated; the phenotype is short stature with a thickset, muscular build, markedly limited joint mobility that progresses, thickened skin, a short neck, a small mouth with a short philtrum, narrow palpebral fissures, prognathism, deafness that is both conductive and sensorineural, and intellectual disability that is usually mild with autistic features and marked behavioural rigidity; the striking radiographic features are broad ribs, thickened calvarium, large vertebrae and hypoplastic iliac wings; SMAD4 gain-of-function variants clustered at the Ile500 residue cause it, and the contrast with the loss-of-function SMAD4 variants that cause juvenile polyposis and hereditary haemorrhagic telangiectasia is a useful teaching point; the lethal complications are restrictive cardiomyopathy, constrictive pericarditis and pericardial effusion, restrictive lung disease and laryngotracheal stenosis, so any new breathlessness needs cardiology and respiratory assessment early rather than late, while transplantation has repeatedly failed, which must be said honestly when families ask.",
age: "Children and adults", specs: ["cardio","resp","paeds"],
keywords: ["myhre syndrome","smad4 ile500","fibrosis after surgery","restrictive cardiomyopathy with short stature","limited joint mobility with thick skin","laryngotracheal stenosis avoid dilatation","avoid growth hormone","constrictive pericarditis in a syndrome"],
related: ["constrictive-pericarditis","pericardial-effusion","hypertrophic-cardiomyopathy","pulmonary-hypertension","hearing-loss","short-stature","scoliosis","genetic-counselling","intellectual-disability-adult","osteogenesis-imperfecta"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Short stature with a thickset muscular build, progressively stiff joints, thickened skin, deafness and mild intellectual disability is Myhre syndrome; here doing LESS is the treatment, because every intervention risks provoking fibrosis — avoid elective intubation, tracheal surgery and growth hormone, keep any necessary surgery minimal, and know that heart and lung transplantation has repeatedly failed.${r(1,2)}</p>
<div class="glance">
<div><h4>Joints</h4><p>Stiffen.</p></div>
<div><h4>Skin</h4><p>Thick.</p></div>
<div><h4>Surgery</h4><p>Provokes fibrosis.</p></div>
<div><h4>Airway</h4><p>Don't dilate lightly.</p></div>
<div><h4>Growth hormone</h4><p>Avoid.</p></div>
<div><h4>Gene</h4><p>SMAD4, gain.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, write the warning in the notes and give the family a card: avoid elective intubation and tracheal procedures where possible, avoid ${dr("somatropin")}, and keep any necessary surgery as small as possible, because fibrosis follows tissue trauma in this syndrome. New breathlessness needs early cardiology and respiratory assessment for restrictive cardiomyopathy, constrictive pericarditis or restrictive lung disease ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare autosomal dominant SMAD4 gain-of-function disorder ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Gain-of-function SMAD4 variants clustered at Ile500 stabilise the protein and enhance transforming growth factor beta signalling, driving fibrosis; this contrasts with loss-of-function SMAD4 variants causing juvenile polyposis.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>No consensus guideline exists; advice comes from a case series.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Short stature with a thickset muscular build; progressive limitation of joint mobility; thickened skin; short neck.</li><li>Small mouth with short philtrum, narrow palpebral fissures, prognathism; conductive and sensorineural deafness; usually mild intellectual disability with autistic features and behavioural rigidity.</li><li>Restrictive cardiomyopathy, constrictive pericarditis, pericardial effusion, restrictive lung disease, laryngotracheal stenosis; broad ribs, thickened calvarium, large vertebrae, hypoplastic iliac wings.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Mucopolysaccharidosis", "Organomegaly; urine glycosaminoglycans"],["Stiff skin syndrome", "Skin only; no cardiac fibrosis"],["Geleophysic dysplasia", "Similar stiffness; different genes"],["Acromicric dysplasia", "Short hands; FBN1"],["Scleroderma", "Acquired, Raynaud phenomenon, autoantibodies"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>SMAD4 sequencing, looking for Ile500 variants.</li><li>Echocardiography and cardiac imaging for restrictive physiology and pericardial disease; lung function tests.</li><li>Audiology; airway assessment, non-invasively where possible.</li></ul>
` },

{ id: "staging", title: "Myhre syndrome tool", html: `
<p>Note the features and any planned procedure: the tool sets surveillance and flags the intervention risk.</p>
<div class="calc" data-calc="myhrecalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Routine cardiopulmonary surveillance; treat systemic and pulmonary hypertension medically.${r(1,2)}</li><li>Limit tissue trauma — the single most important preventive measure; use non-invasive approaches wherever possible.</li><li>Avoid smoking, elective tracheal surgery or intubation where possible, tracheal resection, and growth hormone therapy.</li><li>Long-term tracheostomy may be required for complete or recurrent tracheal stenosis; counsel honestly that transplantation has repeatedly failed.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No drug prevents the fibrosis; medical therapy targets hypertension and heart failure.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: growth hormone is to be avoided despite short stature.</li><li>Adults: restrictive cardiac and lung disease dominate.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Surgery unavoidable", "Smallest possible intervention, with the team warned"],["Progressive breathlessness", "Early cardiology and respiratory assessment"],["Family asks about transplantation", "Outcomes have been poor; be honest"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Restrictive cardiomyopathy, constrictive pericarditis, restrictive lung disease, airway stenosis, joint contracture, deafness.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Annual cardiac, respiratory, hearing and joint review, more often if symptomatic.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Short stiff-jointed person with thick skin and deafness", [F.s("SMAD4 sequencing; echocardiogram; lung function; audiology"), F.a, F.d("SMAD4 Ile500 variant found?"), F.b([["Yes", F.e("Myhre syndrome: cardiopulmonary surveillance, minimise every intervention, avoid growth hormone")], ["No", F.e("Storage disorder or another stiff skin dysplasia")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Routine elective intubation", "Fibrosis and airway stenosis", "Avoid where possible"],["Growth hormone for short stature", "Listed among things to avoid", "Do not prescribe"],["Late cardiac assessment", "Restrictive disease advanced", "Survey routinely"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which gene?", "SMAD4, with gain of function.")}
${qa("Intern/MO", "What is the single most important preventive measure?", "Limiting tissue trauma.")}
${qa("Specialist", "Why is transplantation problematic?", "Reported individuals did not survive postoperative complications.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews. Myhre syndrome (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK425723/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">Starr et al. Myhre syndrome: clinical features and restrictive cardiopulmonary complications (via search summary). <a href="https://www.pubmed.gov/28406602/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Absence of guidelines, surveillance and surgical caution, list of things to avoid, transplantation outcomes, spontaneous and post-traumatic fibrosis", "<span class='warn'>Search summary</span>", "GeneReviews/2015 series"],["Physical and radiographic phenotype, SMAD4 mechanism and contrast with loss-of-function disorders, timing of assessment", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "myhrecalc"]], "qc")}
` }
]
});
