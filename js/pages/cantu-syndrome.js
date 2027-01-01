/* Cantu syndrome — NEW (batch N-449, 22 Dec 2026). Related: hypertrophic-cardiomyopathy, dilated-cardiomyopathy, pulmonary-hypertension, pericardial-effusion, hirsutism, lymphoedema, scoliosis, genetic-counselling, aortic-stenosis, microdeletion-syndromes. Sources (search summaries): JCI Insight 2020 10.1172/jci.insight.130571 and PMC6899598, PMC7269588, PMC7269573 (gain-of-function ABCC9 and less often KCNJ8 variants encoding SUR2 and Kir6.1 subunits of vascular smooth muscle ATP-sensitive potassium channels; knock-in mouse model in which reducing channel activity reversed cardiac hypertrophy and glibenclamide reversed the cardiovascular abnormalities, showing reversibility); glibenclamide case report (premature neonate with p.Arg1116His and pulmonary hypertension, dose raised to 0.15 mg/kg/day over 12 weeks, mild transient hypoglycaemia, no cardiovascular dysfunction; benefit needing confirmation in more patients; some variants insensitive). The hypertrichosis and facial gestalt with its usual misdiagnoses, the full cardiovascular and skeletal picture, normal intelligence, the framing of cardiomegaly as a vascular consequence, and the minoxidil parallel recalled, marked. Calculator: cantucalc. */
registerPage({
id: "cantu-syndrome",
title: "Cantu syndrome",
subtitle: "Studies (via search summary): the syndrome stems from gain-of-function variants in ABCC9 and, less often, KCNJ8, which encode the SUR2 and Kir6.1 subunits of vascular smooth muscle ATP-sensitive potassium channels; in a knock-in mouse model, reducing channel activity in vascular smooth muscle reversed cardiac hypertrophy, and glibenclamide, a channel blocker, also reversed the cardiovascular abnormalities, demonstrating that vascular smooth muscle channel gain of function underlies the cardiac enlargement and that the associated abnormalities are reversible; in a human case, a premature neonate with the p.Arg1116His ABCC9 variant and pulmonary hypertension was started on glibenclamide with the dose raised to 0.15 mg/kg/day over 12 weeks, and mild transient hypoglycaemia was observed but there was no cardiovascular dysfunction; the evidence rests on one patient, the authors state that confirmation of therapeutic benefit will require studies of more patients, and some variants are insensitive to glibenclamide. Recalled: the reason this syndrome is recognisable at all is the hair — generalised hypertrichosis present from birth, with thick scalp hair growing low on the forehead and abundant body hair, which in combination with a coarse face, a broad nasal bridge, a wide mouth with thick lips, gum hypertrophy and macrocephaly gives a gestalt that is often mistaken for a storage disorder or for congenital hypothyroidism; the cardiovascular findings are the reason it matters, and they are consistent — cardiomegaly with left ventricular hypertrophy, a large patent ductus arteriosus that often needs closure in infancy, pericardial effusion, aortic and other arterial dilatation, and pulmonary hypertension, all arising because vascular smooth muscle is abnormally relaxed, so these children are frequently referred with an enlarged heart of unknown cause; lymphoedema of the lower limbs, joint hypermobility, scoliosis and a characteristic skeletal pattern with a narrow thorax and broad ribs complete the picture, intelligence is usually normal, and the important counselling point is that the cardiomegaly is a consequence of the vascular abnormality rather than primary heart muscle disease, which changes how it is monitored; sulfonylureas are a rational targeted treatment because they block the very channel that is overactive, and although the human evidence is one case, the direction of treatment is clear, while minoxidil, which opens the same channels, produces a strikingly similar picture and is worth knowing as the pharmacological mirror.",
age: "Newborns, children and adults", specs: ["cardio","paeds","derm"],
keywords: ["cantu syndrome","abcc9 kcnj8 gain of function","hypertrichotic osteochondrodysplasia","hypertrichosis from birth with cardiomegaly","unexplained enlarged heart in a child","patent ductus arteriosus with coarse face","glibenclamide targeted treatment","minoxidil-like phenotype"],
related: ["hypertrophic-cardiomyopathy","dilated-cardiomyopathy","pulmonary-hypertension","pericardial-effusion","hirsutism","lymphoedema","scoliosis","genetic-counselling","aortic-stenosis","microdeletion-syndromes"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Generalised hypertrichosis from birth with a coarse face, gum hypertrophy and macrocephaly, in a child with unexplained cardiomegaly, a large patent ductus arteriosus or pulmonary hypertension, is Cantu syndrome — the heart is enlarged because vascular smooth muscle is abnormally relaxed, not from primary muscle disease, and a sulfonylurea blocks the very channel that is overactive.${r(1,2)}</p>
<div class="glance">
<div><h4>Hair</h4><p>Everywhere, from birth.</p></div>
<div><h4>Heart</h4><p>Large.</p></div>
<div><h4>Duct</h4><p>Often open.</p></div>
<div><h4>Vessels</h4><p>Too relaxed.</p></div>
<div><h4>Mind</h4><p>Usually normal.</p></div>
<div><h4>Mirror</h4><p>Minoxidil.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, a hairy infant with a coarse face and an enlarged heart is more often sent for thyroid tests or a storage disorder screen than recognised. Echocardiography for cardiomegaly, patent ductus arteriosus, pericardial effusion, arterial dilatation and pulmonary hypertension is the key investigation, and families can be told that intelligence is usually normal. Targeted sulfonylurea treatment exists but the human evidence is still a single case ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare autosomal dominant channelopathy of vascular smooth muscle ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Gain of function of SUR2 or Kir6.1 keeps ATP-sensitive potassium channels open, relaxing vascular smooth muscle; the heart enlarges in response to the altered load.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Whether glibenclamide helps in people; human evidence is a single case.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Generalised hypertrichosis from birth with low frontal hairline; coarse face, broad nasal bridge, thick lips, gum hypertrophy, macrocephaly.</li><li>Cardiomegaly with left ventricular hypertrophy, large patent ductus arteriosus, pericardial effusion, aortic and arterial dilatation, pulmonary hypertension.</li><li>Lymphoedema, joint hypermobility, scoliosis, narrow thorax with broad ribs; intelligence usually normal.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Mucopolysaccharidosis", "Organomegaly, corneal clouding; urine glycosaminoglycans"],["Congenital hypothyroidism", "Thyroid function tests"],["Minoxidil exposure", "Drug history; same channel opened pharmacologically"],["Congenital generalised hypertrichosis", "No cardiac involvement"],["Hypertrophic cardiomyopathy", "No hypertrichosis; sarcomere genes"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Echocardiography for cardiomegaly, ductus, effusion, arterial dilatation and pulmonary pressure.</li><li>ABCC9 and KCNJ8 sequencing.</li><li>Thyroid function and urine glycosaminoglycans to exclude mimics; spine and chest radiographs.</li></ul>
` },

{ id: "staging", title: "Cantu syndrome tool", html: `
<p>Note the features present: the tool weighs the diagnosis and sets the cardiac work-up.</p>
<div class="calc" data-calc="cantucalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Cardiological assessment and follow-up; closure of a large patent ductus arteriosus in infancy where indicated.${r(1,2)}</li><li>Treat pulmonary hypertension and monitor arterial dilatation.</li><li>Orthopaedic review for scoliosis and hypermobility; conservative management of lymphoedema.</li><li>Sulfonylurea treatment is mechanistically targeted and reversed the abnormalities in mice, but human evidence is a single case and some variants are insensitive — specialist decision only.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Mild transient hypoglycaemia was seen in the reported neonate treated with a sulfonylurea.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Neonates: a large ductus and pulmonary hypertension dominate.</li><li>Adults: arterial dilatation, lymphoedema and joint problems persist.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Unexplained cardiomegaly in a hairy infant", "Echocardiogram and genetic testing"],["Family fears heart muscle disease", "Explain the vascular mechanism"],["Considering a sulfonylurea", "Specialist decision; evidence is preliminary"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Heart failure, pulmonary hypertension, arterial dilatation and its consequences, scoliosis, lymphoedema.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>6-12-monthly cardiological review with echocardiography; annual spine and lymphoedema assessment.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Infant with generalised hypertrichosis and a coarse face", [F.s("Echocardiogram; thyroid function; urine glycosaminoglycans; ABCC9 and KCNJ8 sequencing"), F.a, F.d("Cardiomegaly, ductus or pulmonary hypertension with a gain-of-function variant?"), F.b([["Yes", F.e("Cantu syndrome: cardiological follow-up, orthopaedic and lymphoedema care")], ["No", F.e("Storage disorder, hypothyroidism or drug-induced hypertrichosis")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating it as a storage disorder", "Cardiac disease missed", "Echocardiogram early"],["Calling the cardiomegaly primary muscle disease", "Wrong monitoring and advice", "It follows the vascular abnormality"],["Assuming intellectual disability", "Needless gloom", "Intelligence is usually normal"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which genes?", "ABCC9 and KCNJ8.")}
${qa("Intern/MO", "Which drug produces a similar picture?", "Minoxidil, which opens the same channels.")}
${qa("Specialist", "Why might a sulfonylurea help?", "It blocks the channel whose gain of function causes the disease.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Glibenclamide reverses cardiovascular abnormalities of Cantu syndrome (via search summary). <a href="https://jci.org/articles/view/130571" target="_blank" rel="noopener">JCI Insight</a></li>
<li id="ref-2">Cantu syndrome channel biology review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7269588" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Genes and channel mechanism, mouse reversal, human case and dose, variant insensitivity", "<span class='warn'>Search summary</span>", "JCI Insight 2020/case report"],["Hypertrichosis and facial gestalt, full cardiovascular and skeletal picture, normal intelligence, minoxidil parallel", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "cantucalc"]], "qc")}
` }
]
});
