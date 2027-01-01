/* Heterotaxy syndrome — NEW (batch N-453, 22 Dec 2026). Related: splenectomy-asplenia, primary-ciliary-dyskinesia, genetic-counselling, ckd-child, devdelay-child, nephronophthisis, joubert-syndrome, bardet-biedl-syndrome, amyloidosis, intellectual-disability-adult. Sources (search summaries): Children's Minnesota heterotaxy clinic resource (daily prophylaxis with penicillin or amoxicillin until at least age 5 in asplenia with immunology consultation; prophylaxis in polysplenia until splenic function is assessed; pneumococcal immunisation at age 2 for asplenia and possibly polysplenia without functional tissue); Boston Children's heterotaxy immune resource 2024; Pediatr Cardiol 10.1007/s00246-010-9764-z (sepsis in 24% of 29 patients, six of seven while on prescribed prophylaxis); PMC8614211 systematic review (about 79% of bacteraemia in anatomic asplenia, similar mortality in both groups); Congenit Heart Dis survey of North American paediatric cardiologists (wide practice variation; call for formal guidelines); Cardiol Young Birmingham cohort (unsatisfactory parental knowledge and adherence). The isomerism framework and what follows from each side, the differing urgent priorities of right and left isomerism including heart block and biliary atresia, malrotation with volvulus as a missed killer, and the vascular access implications of an interrupted inferior vena cava recalled, marked. Calculator: heterotaxycalc. */
registerPage({
id: "heterotaxy",
title: "Heterotaxy syndrome",
subtitle: "Clinic resources and studies (via search summary): for asplenia, daily antibiotic prophylaxis is advised until at least age 5, typically with penicillin or amoxicillin, with an immunology consultation recommended; for polysplenia, daily prophylaxis is advised until the functional status of the splenic tissue can be assessed, and pneumococcal immunisation at age 2 is indicated for asplenia and may be indicated for polysplenia without functional tissue; in one cohort of 29 patients sepsis occurred in 24%, and most of those episodes, six of seven patients, happened while patients were on prescribed prophylaxis, while a systematic review found that about 79% of bacteraemia cases occurred in anatomic asplenia with similar mortality in both groups; a survey of North American paediatric cardiologists found wide variation in prophylaxis practice, with some prescribing it regardless of testing and stopping timing varying widely, and the authors call for formal guidelines on splenic testing, prophylaxis duration and management of bacterial illness; a Birmingham cohort found parental knowledge of splenic status and adherence to penicillin and pneumococcal vaccination were unsatisfactory; the sources are mostly clinic handouts and small studies rather than consensus. Recalled: the concept that makes this manageable is that the body has failed to establish left-right asymmetry, so organs that should differ between the sides become mirror copies of one another, and everything follows from which side was duplicated — right isomerism means two right-sided bodies, which have no spleen, so these children have ASPLENIA with severe complex cyanotic heart disease, usually with an atrioventricular septal defect, total anomalous pulmonary venous drainage and pulmonary stenosis or atresia, and they die of infection and of heart disease; left isomerism means two left-sided bodies, which have many small spleens, so these children have POLYSPLENIA with less severe heart disease but interrupted inferior vena cava with azygos continuation, biliary atresia and, crucially, heart block from an abnormal conduction system; the practical consequences are therefore different — in right isomerism the urgent things are Howell-Jolly bodies and a spleen scan, lifelong antibiotic prophylaxis and full encapsulated-organism vaccination, and irradiated blood products, while in left isomerism the urgent things are a rhythm check for complete heart block, which may need pacing in the newborn, and assessment for biliary atresia in a jaundiced baby before the window for Kasai surgery closes; intestinal malrotation is common in both and any bilious vomiting is a surgical emergency for volvulus, which is a frequently missed killer; and the interrupted inferior vena cava matters to anyone planning femoral vascular access or cardiac catheterisation.",
age: "Newborns, children and adults", specs: ["cardio","paeds","surg"],
keywords: ["heterotaxy syndrome","right isomerism asplenia","left isomerism polysplenia","howell-jolly bodies","antibiotic prophylaxis in asplenia","complete heart block in a newborn","intestinal malrotation with bilious vomiting","interrupted inferior vena cava"],
related: ["splenectomy-asplenia","primary-ciliary-dyskinesia","genetic-counselling","ckd-child","devdelay-child","nephronophthisis","joubert-syndrome","bardet-biedl-syndrome","amyloidosis","intellectual-disability-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Heterotaxy means the body failed to set left from right, and everything follows from which side was duplicated: right isomerism brings ASPLENIA with severe cyanotic heart disease, so prophylaxis and vaccination are urgent; left isomerism brings polysplenia with interrupted inferior vena cava, biliary atresia and HEART BLOCK. Malrotation occurs in both — bilious vomiting is a surgical emergency.${r(1,2)}</p>
<div class="glance">
<div><h4>Right</h4><p>No spleen.</p></div>
<div><h4>Left</h4><p>Many spleens.</p></div>
<div><h4>Right risk</h4><p>Sepsis.</p></div>
<div><h4>Left risk</h4><p>Heart block.</p></div>
<div><h4>Both</h4><p>Malrotation.</p></div>
<div><h4>Bilious</h4><p>Operate.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, check a blood film for Howell-Jolly bodies in any child with heterotaxy and start ${dr("amoxicillin")} prophylaxis with full encapsulated-organism vaccination where the spleen is absent or of unknown function. Check the rhythm in a newborn with left isomerism, since complete heart block may need pacing, and look for biliary atresia in a jaundiced baby before the Kasai window closes. Treat bilious vomiting as volvulus until proved otherwise ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Failure of left-right patterning, often from ciliary gene defects ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Defective nodal cilia or signalling prevents normal left-right determination, duplicating one side's anatomy across the midline.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>No formal guidelines exist for splenic testing or prophylaxis duration.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Right isomerism: asplenia, complex cyanotic heart disease with atrioventricular septal defect, total anomalous pulmonary venous drainage and pulmonary stenosis or atresia.</li><li>Left isomerism: polysplenia, interrupted inferior vena cava with azygos continuation, biliary atresia, complete heart block.</li><li>Intestinal malrotation in both, with risk of midgut volvulus; variable situs of liver, stomach and bronchi.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Situs inversus totalis", "Complete mirror image; usually healthy"],["Primary ciliary dyskinesia", "Airway disease; situs abnormality in about half"],["Isolated congenital heart disease", "Normal abdominal situs and spleen"],["Biliary atresia alone", "No situs or splenic abnormality"],["Congenital complete heart block from maternal antibodies", "Maternal anti-Ro or anti-La"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Blood film for Howell-Jolly bodies and imaging or scintigraphy of splenic tissue.</li><li>Echocardiography and electrocardiography; Holter monitoring where left isomerism.</li><li>Abdominal ultrasound for situs and vena cava; upper gastrointestinal contrast study for malrotation; liver function and biliary assessment in a jaundiced infant.</li></ul>
` },

{ id: "staging", title: "Heterotaxy tool", html: `
<p>Select the isomerism and note findings: the tool sets the prophylaxis, rhythm and surgical priorities.</p>
<div class="calc" data-calc="heterotaxycalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Daily antibiotic prophylaxis with penicillin or ${dr("amoxicillin")} in asplenia until at least age 5, and in polysplenia until splenic function is assessed; immunology consultation.${r(1,2)}</li><li>Pneumococcal immunisation at age 2 in asplenia, and in polysplenia without functional tissue; full encapsulated-organism vaccination.</li><li>Cardiac surgical planning; pacing for complete heart block; Kasai portoenterostomy for biliary atresia within the window.</li><li>Surgical assessment of malrotation; treat bilious vomiting as volvulus until excluded; use irradiated blood products where asplenic.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Prophylaxis does not prevent all sepsis — most episodes in one cohort occurred on prescribed prophylaxis, so fever still needs urgent assessment.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Newborns with left isomerism: check the rhythm; block may need pacing.</li><li>Patients needing vascular access: an interrupted inferior vena cava changes the approach.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Fever on prophylaxis", "Treat urgently; prophylaxis failures are common"],["Bilious vomiting", "Surgical emergency — volvulus"],["Femoral access planned", "Check for interrupted inferior vena cava first"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Overwhelming sepsis, heart failure and surgical mortality, midgut volvulus with bowel loss, cirrhosis from biliary atresia.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Regular cardiology review with rhythm assessment; annual reinforcement of prophylaxis, vaccination and fever instructions.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Newborn with an abnormal situs on imaging", [F.s("Echocardiogram, electrocardiogram, blood film for Howell-Jolly bodies, abdominal ultrasound, contrast study"), F.a, F.d("Asplenia with complex cyanotic heart disease (right isomerism)?"), F.b([["Yes", F.e("Prophylaxis, vaccination, irradiated blood, cardiac surgical planning")], ["No", F.e("Left isomerism: rhythm assessment, biliary atresia screen, prophylaxis pending splenic testing")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Assuming prophylaxis prevents sepsis", "Delayed treatment of fever", "Most episodes occurred on prophylaxis"],["Missing malrotation", "Fatal volvulus", "Contrast study; operate on bilious vomiting"],["Not checking the rhythm in left isomerism", "Unrecognised heart block", "Electrocardiogram and Holter"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which isomerism has no spleen?", "Right isomerism.")}
${qa("Intern/MO", "Which rhythm problem belongs to left isomerism?", "Complete heart block.")}
${qa("Specialist", "Why do irradiated blood products matter?", "Because of the immune defect in asplenia.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Heterotaxy syndrome clinic resource (via search summary). <a href="https://WWW.CHILDRENSMN.ORG/downloads/2022/06/heterotaxy-syndrome.pdf" target="_blank" rel="noopener">Children's Minnesota</a></li>
<li id="ref-2">Infection in heterotaxy and asplenia: systematic review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8614211" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Prophylaxis and vaccination advice, sepsis frequencies and prophylaxis failures, practice variation and adherence data", "<span class='warn'>Search summary</span>", "Clinic resources/small studies"],["Isomerism framework, differing priorities including heart block and biliary atresia, malrotation with volvulus, vascular access implications", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "heterotaxycalc"]], "qc")}
` }
]
});
