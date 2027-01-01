/* Holt-Oram syndrome — NEW (batch N-455, 22 Dec 2026). Related: congenital-hand-differences, septal-child, bradycardia-heart-block, pacemaker-devices, genetic-counselling, vacterl-association, heterotaxy, scoliosis, hearing-loss, intellectual-disability-adult. Sources (search summaries): GeneReviews Holt-Oram syndrome NBK1111 (PubMed 20301290 — upper-limb defects, congenital heart malformation and cardiac conduction disease; TBX5 variants in more than 70% meeting strict criteria; presence or absence of a variant not altering management; multidisciplinary team of medical genetics, cardiology, orthopaedics and hand surgery; presymptomatic evaluation of at-risk relatives; cardiac evaluation of affected women before or early in pregnancy; atrioventricular block progressing unpredictably from first-degree block); MedlinePlus Genetics (conduction disease with or without structural defects). Full pacing and septal-defect criteria were not retrieved. The thumb as the diagnostic sign, the reciprocal examination rule, the progressive nature of conduction disease and the need for annual electrocardiography, consideration of epicardial leads at septal surgery, and the absence of correlation between limb and heart severity recalled, marked. Calculator: hoscalc. */
registerPage({
id: "holt-oram-syndrome",
title: "Holt-Oram syndrome",
subtitle: "GeneReviews and reference sources (via search summary): the condition involves upper-limb defects, congenital heart malformation and cardiac conduction disease, and conduction disease can occur along with other heart defects such as an atrial or ventricular septal defect or as the only heart problem; variants in TBX5 account for more than 70% of individuals who meet strict diagnostic criteria, and the presence or absence of a TBX5 variant does not alter management; management involves a multidisciplinary team of specialists in medical genetics, cardiology, orthopaedics and hand surgery, presymptomatic evaluation of at-risk relatives is recommended so that those who would benefit from cardiac management can be identified, and cardiac evaluation is advised for affected women before or early in pregnancy; an earlier version notes that atrioventricular block can progress unpredictably from first-degree block, which supports closer rhythm monitoring, and the full current pacing and septal-defect recommendations were not retrieved. Recalled: the physical sign that makes the diagnosis and is regularly walked past is an abnormal THUMB — it may be absent, hypoplastic, triphalangeal so that it lies in the plane of the other fingers and cannot oppose, or duplicated, and the defect runs along the radial ray so the radius and the scaphoid may also be affected with limited forearm rotation and a restricted shoulder; the rule worth carrying is that every child born with a thumb or radial anomaly needs an echocardiogram and an electrocardiogram, and every patient with an atrial septal defect should have their thumbs examined, because the limb defect is visible from birth while the conduction disease is silent; the conduction disease is the real danger and it is progressive and unpredictable, beginning as sinus bradycardia or first-degree block and advancing to complete heart block with syncope or sudden death, so a normal electrocardiogram today means only that it must be repeated, and annual electrocardiography with periodic Holter monitoring is the standard of care even in a patient with no structural defect and a repaired or absent septal defect; pacing is needed more often than the structural disease would suggest, and a patient having septal defect surgery should be considered for epicardial pacing leads at the same operation; the inheritance is autosomal dominant with marked variability within families, so a mildly affected parent with only a subtle thumb abnormality may have a severely affected child, and the limb and heart severity do NOT correlate, so a trivial hand is no reassurance about the heart.",
age: "Newborns, children and adults", specs: ["cardio","ortho","paeds"],
keywords: ["holt-oram syndrome","tbx5","heart-hand syndrome","triphalangeal thumb","radial ray defect with septal defect","progressive atrioventricular block","examine the thumbs in atrial septal defect","limb and heart severity do not correlate"],
related: ["congenital-hand-differences","septal-child","bradycardia-heart-block","pacemaker-devices","genetic-counselling","vacterl-association","heterotaxy","scoliosis","hearing-loss","intellectual-disability-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">An abnormal THUMB — absent, hypoplastic, triphalangeal or duplicated — with a septal defect is Holt-Oram syndrome. The limb defect is visible from birth but the conduction disease is silent and progressive, advancing unpredictably from first-degree block to complete block, so annual electrocardiography is standard even with a normal heart structure; limb and cardiac severity do NOT correlate.${r(1,2)}</p>
<div class="glance">
<div><h4>Thumb</h4><p>Look at it.</p></div>
<div><h4>Heart</h4><p>Septal defect.</p></div>
<div><h4>Rhythm</h4><p>Creeping block.</p></div>
<div><h4>Check</h4><p>Yearly ECG.</p></div>
<div><h4>Gene</h4><p>TBX5.</p></div>
<div><h4>Severity</h4><p>Uncorrelated.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, make the rule both ways: every child born with a thumb or radial anomaly gets an echocardiogram and an electrocardiogram, and every patient with an atrial septal defect has their thumbs examined. Repeat the electrocardiogram yearly for life — a normal trace today says nothing about next year, and complete block can present as syncope or sudden death ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Autosomal dominant TBX5 heart-hand syndrome ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>TBX5 patterns the forelimb and the cardiac septa and conduction system, so radial ray, septal and conduction defects occur together.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Specific pacing and septal-defect criteria were not retrieved.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Radial ray defects: absent, hypoplastic, triphalangeal or duplicated thumb, radial and scaphoid anomalies, limited forearm rotation, restricted shoulder.</li><li>Atrial and ventricular septal defects; conduction disease with or without a structural defect.</li><li>Progressive atrioventricular block from sinus bradycardia or first-degree block to complete block, with syncope or sudden death.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["VACTERL association", "Vertebral, anal, tracheo-oesophageal and renal anomalies too"],["Fanconi anaemia", "Pancytopenia; chromosome breakage testing"],["Thrombocytopenia-absent radius syndrome", "Thumbs PRESENT despite absent radii; low platelets"],["Townes-Brocks syndrome", "Anal, ear and thumb anomalies; SALL1"],["Thalidomide embryopathy", "Exposure history"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Electrocardiogram and echocardiogram in every patient, repeated annually; Holter monitoring periodically.</li><li>Radiographs of hands, forearms and shoulders.</li><li>TBX5 testing, noting that it does not alter management; presymptomatic evaluation of at-risk relatives.</li></ul>
` },

{ id: "staging", title: "Holt-Oram tool", html: `
<p>Enter PR interval and heart rate and note findings: the tool sets the rhythm surveillance and referral.</p>
<div class="calc" data-calc="hoscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Multidisciplinary care across medical genetics, cardiology, orthopaedics and hand surgery.${r(1,2)}</li><li>Annual electrocardiography for life, with pacing for advancing block — needed more often than the structural disease suggests.</li><li>Consider epicardial pacing leads at the time of septal defect surgery.</li><li>Cardiac evaluation of affected women before or early in pregnancy; evaluate at-risk relatives presymptomatically.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No drug alters the disease; avoid atrioventricular nodal blocking drugs where block is present.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnant women: assess the heart before or early in pregnancy.</li><li>Mildly affected parents: a subtle thumb anomaly can produce a severely affected child.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Normal electrocardiogram", "Repeat annually — block progresses unpredictably"],["Trivial hand anomaly", "No reassurance about the heart"],["Septal surgery planned", "Discuss epicardial pacing leads"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Complete heart block with syncope or sudden death, heart failure from unrepaired defects, limb functional limitation.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Annual electrocardiogram and clinical review; echocardiography as indicated; periodic Holter monitoring.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Child with a thumb or radial anomaly", [F.s("Electrocardiogram, echocardiogram, limb radiographs, TBX5 testing"), F.a, F.d("Septal defect or conduction abnormality?"), F.b([["Yes", F.e("Holt-Oram syndrome: cardiac and hand care, annual rhythm surveillance, family evaluation")], ["No", F.e("Other radial ray condition — but repeat the electrocardiogram")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not examining the thumbs", "Diagnosis missed in septal defect", "Look at every thumb"],["One normal electrocardiogram", "Progressive block unrecognised", "Repeat yearly for life"],["Assuming mild hand means mild heart", "False reassurance", "Severity does not correlate"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which gene?", "TBX5.")}
${qa("Intern/MO", "What must be repeated annually?", "The electrocardiogram.")}
${qa("Specialist", "Does the TBX5 result change management?", "No.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews. Holt-Oram syndrome (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK1111/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">MedlinePlus Genetics. Holt-Oram syndrome (via search summary). <a href="https://medlineplus.gov/genetics/condition/holt-oram-syndrome" target="_blank" rel="noopener">MedlinePlus</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Core features, TBX5 frequency and its neutrality for management, multidisciplinary care, relative and pregnancy evaluation, unpredictable progression of block", "<span class='warn'>Search summary</span>", "GeneReviews"],["Thumb morphology as the diagnostic sign, reciprocal examination rule, annual electrocardiography, epicardial leads at surgery, lack of severity correlation", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "hoscalc"]], "qc")}
` }
]
});
