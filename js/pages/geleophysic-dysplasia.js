/* Geleophysic dysplasia — NEW (batch N-450, 22 Dec 2026). Related: myhre-syndrome, aortic-stenosis, hypertrophic-cardiomyopathy, short-stature, scoliosis, genetic-counselling, hearing-loss, microdeletion-syndromes, schimke-immunoosseous-dysplasia, asthma-child. Sources (search summaries): GeneReviews geleophysic dysplasia NBK11168 (PubMed 20301776 — symptom-directed care; cardiac septal defects managed by cardiologist and cardiac surgeon; tracheostomy for severe tracheal stenosis; valve replacement for severe stenosis or insufficiency; physiotherapy for joint limitation; respiratory care for restrictive lung disease and sleep apnoea; multigene panel including ADAMTSL2, FBN1 and LTBP3; autosomal recessive ADAMTSL2 and autosomal dominant FBN1 or LTBP3 inheritance); Marzin et al., Genet Med 2021 10.1038/s41436-020-00994-x (38 cases; heart valve disease at presentation in 68%, upper airway obstruction in 25%, early death in eight); PMC6732269 preclinical study (losartan as a promising candidate for the FBN1-related form, not yet supporting clinical use); PMC6051107; MedlinePlus. The happy-face gestalt and the usual misdiagnosis as a storage disorder, the primacy of cardiac and airway disease for survival with the need for scheduled echocardiography and advance airway planning, normal intelligence, and the contrast with acromicric dysplasia recalled, marked. Calculator: geleocalc. */
registerPage({
id: "geleophysic-dysplasia",
title: "Geleophysic dysplasia",
subtitle: "GeneReviews and studies (via search summary): care is largely symptom-directed, with cardiac septal defects handled by a cardiologist and cardiac surgeon, tracheostomy used when tracheal stenosis is severe, cardiac valve replacement reserved for those with severe stenosis or insufficiency, physiotherapy for joint limitation and respiratory care for restrictive lung disease or sleep apnoea; in a 2021 single-centre series of 38 cases, 68% presented with heart valve disease and 25% developed upper airway obstruction, with early death in eight patients with this condition and one with anauxetic dysplasia, though as a single-centre series these figures may not generalise; biallelic ADAMTSL2 variants follow autosomal recessive inheritance while heterozygous FBN1 or LTBP3 variants follow autosomal dominant inheritance, and a multigene panel including ADAMTSL2, FBN1 and LTBP3 is most likely to identify the cause; a preclinical study found that losartan is a promising candidate drug for treatment of the FBN1-related form, which is early-stage evidence that does not yet support clinical use; data were not found on valve-intervention timing, tracheal surgery outcomes, or management differences between the FBN1 and ADAMTSL2 forms. Recalled: the name comes from the happy face, and that is the first thing noticed — a round, full, smiling face with a short nose, anteverted nostrils, a long flat philtrum and full cheeks, in a very short child with short hands and feet, progressive joint contractures, thickened skin and a hoarse voice, which together look so like a storage disorder that the commonest error is a prolonged and fruitless metabolic work-up; the feature that actually determines survival is not the skeleton but the heart and airway, because progressive thickening of the cardiac valves, particularly mitral and aortic, produces stenosis and regurgitation that advance relentlessly through childhood and is the usual cause of early death, while tracheal narrowing and a small airway bring respiratory failure and make anaesthesia hazardous; so every child with this diagnosis needs scheduled echocardiography from the start rather than when a murmur appears, and any anaesthetic needs advance airway planning and an experienced team; the practical counselling point is that intelligence is normal, which families deserve to hear; the differential with acromicric dysplasia is resolved by the presence of cardiac and airway involvement, which acromicric dysplasia lacks, and both sit in the same group of acromelic dysplasias caused by disturbed transforming growth factor beta handling in the extracellular matrix, which is why losartan is being explored.",
age: "Newborns, children and adults", specs: ["cardio","resp","paeds"],
keywords: ["geleophysic dysplasia","adamtsl2 fbn1 ltbp3","happy face with severe short stature","progressive cardiac valve thickening in a child","tracheal stenosis in a dysplasia","acromelic dysplasia","storage disorder mimic","difficult airway planning"],
related: ["myhre-syndrome","aortic-stenosis","hypertrophic-cardiomyopathy","short-stature","scoliosis","genetic-counselling","hearing-loss","microdeletion-syndromes","schimke-immunoosseous-dysplasia","asthma-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A very short child with a round, full, smiling face, short hands and feet, progressive joint contractures, thickened skin and a hoarse voice has geleophysic dysplasia, not a storage disorder; what decides survival is the heart and airway — valve thickening advances relentlessly, so echocardiography is scheduled from diagnosis, not ordered when a murmur appears, and every anaesthetic needs airway planning in advance.${r(1,2)}</p>
<div class="glance">
<div><h4>Face</h4><p>Happy, full.</p></div>
<div><h4>Hands</h4><p>Very short.</p></div>
<div><h4>Valves</h4><p>Thicken.</p></div>
<div><h4>Airway</h4><p>Narrows.</p></div>
<div><h4>Mind</h4><p>Normal.</p></div>
<div><h4>Not</h4><p>A storage disorder.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, stop the metabolic work-up once this is recognised and start scheduled echocardiography instead — valve disease was present at presentation in about two-thirds of a reported series and is the usual cause of early death. Flag the difficult airway in the notes: tracheal narrowing makes anaesthesia hazardous and needs an experienced team. Tell families that intelligence is normal ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare acromelic dysplasia from ADAMTSL2, FBN1 or LTBP3 variants ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Disturbed handling of transforming growth factor beta in the extracellular matrix thickens cartilage, valves, skin and airway tissue; this is why losartan is being explored preclinically.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Timing of valve intervention; no data were found.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Severe short stature with very short hands and feet; progressive joint contractures; thickened skin; hoarse voice.</li><li>Round full smiling face with short nose, anteverted nostrils, long flat philtrum and full cheeks.</li><li>Progressive mitral and aortic valve thickening with stenosis and regurgitation; tracheal narrowing with upper airway obstruction; restrictive lung disease and sleep apnoea; normal intelligence.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Acromicric dysplasia", "Same acromelic group but NO cardiac or airway disease; FBN1"],["Mucopolysaccharidosis", "Organomegaly, corneal clouding; urine glycosaminoglycans"],["Myhre syndrome", "Thick skin with fibrosis after trauma; SMAD4"],["Weill-Marchesani syndrome", "Lens dislocation with short stature"],["Hurler-Scheie disease", "Enzyme assay"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Multigene panel including ADAMTSL2, FBN1 and LTBP3.</li><li>Echocardiography at diagnosis and on a schedule thereafter; airway assessment and imaging.</li><li>Lung function and sleep study; urine glycosaminoglycans to exclude storage disease.</li></ul>
` },

{ id: "staging", title: "Geleophysic dysplasia tool", html: `
<p>Enter age and note features: the tool sets cardiac and airway surveillance and flags anaesthetic risk.</p>
<div class="calc" data-calc="geleocalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Scheduled echocardiography; valve replacement for severe stenosis or insufficiency; cardiac surgery for septal defects.${r(1,2)}</li><li>Tracheostomy for severe tracheal stenosis; respiratory care for restrictive lung disease and sleep apnoea.</li><li>Physiotherapy for joint limitation.</li><li>Advance airway planning with an experienced team before any anaesthetic; genetic counselling, noting both recessive and dominant forms.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("losartan")} is a preclinical candidate for the FBN1-related form; the evidence does not yet support clinical use.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Infants: airway obstruction may dominate.</li><li>Older children: progressive valve disease is the main threat.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Planned anaesthetic", "Airway assessment and experienced team in advance"],["New murmur", "Valve disease is expected — echocardiogram now"],["Repeated metabolic work-ups", "Stop them; this is not a storage disorder"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Valvular heart disease and early death, airway obstruction, respiratory failure, joint contracture.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>6-12-monthly cardiac and respiratory review with echocardiography, more often with progression.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Very short child with a happy face, short hands and stiff joints", [F.s("Urine glycosaminoglycans; ADAMTSL2, FBN1 and LTBP3 panel; echocardiogram; airway assessment"), F.a, F.d("Pathogenic variant with valve or airway involvement?"), F.b([["Yes", F.e("Geleophysic dysplasia: scheduled cardiac and airway surveillance")], ["No", F.e("Acromicric dysplasia or a storage disorder")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Prolonged metabolic work-up", "Cardiac disease progresses unwatched", "Recognise the dysplasia"],["Echocardiography only when a murmur appears", "Late valve disease", "Schedule it from diagnosis"],["Unprepared anaesthesia", "Airway catastrophe", "Plan in advance"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which genes?", "ADAMTSL2, FBN1 and LTBP3.")}
${qa("Intern/MO", "What usually causes early death?", "Progressive cardiac valve disease.")}
${qa("Specialist", "How does acromicric dysplasia differ?", "It lacks the cardiac and airway involvement.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews. Geleophysic dysplasia (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK11168/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">Marzin et al. Geleophysic and acromicric dysplasias: natural history (via search summary). <a href="https://www.nature.com/articles/s41436-020-00994-x.pdf" target="_blank" rel="noopener">Genet Med</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Symptom-directed management list, series proportions and early deaths, genes and inheritance, losartan as preclinical", "<span class='warn'>Search summary</span>", "GeneReviews/Genet Med 2021"],["Happy-face gestalt and storage-disorder misdiagnosis, primacy of cardiac and airway disease, scheduled echocardiography and airway planning, normal intelligence, contrast with acromicric dysplasia", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "geleocalc"]], "qc")}
` }
]
});
