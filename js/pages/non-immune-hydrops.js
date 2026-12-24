/* Non-immune hydrops fetalis — NEW (batch N-303, 22 Dec 2026). Related: red-cell-alloimmunisation, stillbirth, amniotic-fluid-disorders, beta-thalassaemia, cytomegalovirus, chd-child, preeclampsia-preg, neonatal-anaemia, fetal-soft-markers, genetic-counselling. Sources (search summaries): SMFM Clinical Guideline #7 NIHF (2015, PubMed 25557883) and SMFM Consult Series #75 Evaluation and management of NIHF (2026 — replaces #7; CMA ± karyotype; infection PCR; exome/genome sequencing); definition ≥ 2 fluid collections; NIHF ~90% of hydrops; causes cardiovascular, chromosomal, haematological commonest; cause found 85% (60% prenatally); aneuploidy poor prognosis; survival often < 50%; treatable causes (arrhythmia, parvovirus) better. Specific treatments, mirror syndrome, alpha-thalassaemia emphasis recalled, marked. Calculator: nihfcalc. */
registerPage({
id: "non-immune-hydrops",
title: "Non-immune hydrops fetalis",
subtitle: "Abnormal fluid in two or more fetal compartments (ascites, pleural or pericardial effusion, skin oedema over 5 mm) with no red cell alloimmunisation (via search summary). It now accounts for almost 90% of hydrops. Causes (via search summary): cardiovascular (structural disease, arrhythmias such as SVT or heart block), chromosomal (Turner, trisomies), haematological (alpha-thalassaemia major, parvovirus B19 anaemia, fetomaternal haemorrhage), structural anomalies (CPAM, chylothorax, sacrococcygeal teratoma), monochorionic twin complications (TTTS), infections (parvovirus, CMV, syphilis, toxoplasmosis), placental causes (chorioangioma), genetic syndromes (RASopathies, lysosomal storage disorders). A cause is found in about 85% (60% prenatally). Work-up (SMFM; Consult #75 2026 replaces Guideline #7; via search summary): Antibody screen to confirm non-immune; Detailed anatomy scan and fetal echocardiography with rhythm assessment; MCA Doppler for anaemia; Chromosomal microarray with or without karyotype; exome or genome sequencing; Infection PCR (parvovirus, CMV, toxoplasma) on amniotic fluid; Maternal Kleihauer test, haemoglobin electrophoresis (alpha-thalassaemia, important in Asia; recalled); Prognosis (via search summary): poor with aneuploidy; neonatal survival often under 50% even without aneuploidy. Better with treatable causes such as arrhythmia or parvovirus. Treatment (recalled): Fetal SVT: maternal digoxin, flecainide or sotalol; Parvovirus anaemia: intrauterine transfusion; Large pleural effusion: thoracoamniotic shunt; TTTS: laser; Watch for maternal mirror syndrome (pre-eclampsia-like), which needs delivery; Deliver at a tertiary centre with neonatal team;",
age: "Fetus and neonates", specs: ["obg","neo"],
keywords: ["non-immune hydrops fetalis","fetal ascites pleural effusion skin oedema","SMFM consult 75 hydrops","fetal SVT flecainide digoxin","parvovirus B19 fetal anaemia intrauterine transfusion","alpha thalassaemia major hydrops Bart's","chromosomal microarray exome sequencing hydrops","thoracoamniotic shunt","mirror syndrome pre-eclampsia","Turner syndrome cystic hygroma","twin-twin transfusion hydrops","neonatal survival hydrops"],
related: ["red-cell-alloimmunisation","stillbirth","amniotic-fluid-disorders","beta-thalassaemia","cytomegalovirus","chd-child","preeclampsia-preg","neonatal-anaemia","fetal-soft-markers","genetic-counselling"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Fluid in two or more fetal compartments without red cell antibodies is non-immune hydrops — urgently refer to fetal medicine for echocardiography and rhythm assessment, MCA Doppler for anaemia, microarray (± exome), infection PCR (parvovirus, CMV) and maternal haemoglobin studies (alpha-thalassaemia); treat reversible causes (fetal SVT, parvovirus anaemia, effusions, TTTS), watch the mother for mirror syndrome, and counsel that survival is often under 50%.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Definition</h4><p>≥ 2 compartments.</p></div>
<div><h4>Commonest</h4><p>Cardiac.</p></div>
<div><h4>Test</h4><p>Echo, MCA, CMA.</p></div>
<div><h4>Treatable</h4><p>SVT, parvovirus.</p></div>
<div><h4>Mother</h4><p>Mirror syndrome.</p></div>
<div><h4>Prognosis</h4><p>Often poor.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, alpha-thalassaemia and parvovirus are important causes to check; fetal medicine expertise is limited — refer early, and monitor maternal BP and proteinuria for mirror syndrome ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>~1 in 1,700–3,000 pregnancies (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Imbalance of interstitial fluid production and lymphatic return (heart failure, anaemia, obstruction, low oncotic pressure).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Extent of genetic testing.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Ultrasound diagnosis; polyhydramnios, placentomegaly; maternal mirror syndrome.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Immune hydrops, isolated ascites, isolated cystic hygroma.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Antibody screen, fetal echo, MCA Doppler, amniocentesis (CMA, PCR), maternal Kleihauer, Hb electrophoresis, TORCH serology.</li></ul>
` },

{ id: "staging", title: "NIHF work-up tool", html: `
<p>Tick findings: the tool lists causes to target.</p>
<div class="calc" data-calc="nihfcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Cause-directed fetal therapy; delivery planning.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("digoxin")}; flecainide; sotalol (fetal SVT, specialist).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Monochorionic twins: TTTS.</li><li>Asian ancestry: alpha-thalassaemia.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Hydrops + fetal HR 240", "SVT — maternal digoxin/flecainide"],["Hydrops + MCA-PSV 1.8 MoM", "Parvovirus PCR; IUT"],["Mother develops hypertension + oedema", "Mirror syndrome — deliver"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Fetal death, preterm birth, neonatal respiratory failure, mirror syndrome.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Genetic counselling for recurrence.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Hydrops on ultrasound", [F.s("Antibody screen"), F.a, F.d("Negative?"), F.b([["Yes", F.e("NIHF work-up: echo, MCA, CMA, PCR")], ["No", F.e("Alloimmunisation pathway")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Missing fetal arrhythmia", "Treatable death", "Rhythm assessment"],["No parvovirus test", "Missed IUT", "PCR + MCA"],["Ignoring maternal BP", "Mirror syndrome", "Monitor"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Definition?", "Fluid in ≥ 2 fetal compartments.")}
${qa("Intern/MO", "Commonest cause group?", "Cardiovascular.")}
${qa("Specialist", "Maternal complication?", "Mirror syndrome.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">SMFM Clinical Guideline #7 NIHF (2015) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/25557883/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">SMFM Consult Series #75 NIHF (via search summary). <a href="https://publications.smfm.org/publications/626-society-for-maternal-fetal-medicine-consult-series-75/" target="_blank" rel="noopener">SMFM</a></li>
<li id="ref-3">NIHF review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6699893/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Definition, causes, work-up, prognosis", "<span class='warn'>Search summary</span>", "SMFM"],["Specific therapies, mirror syndrome", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "nihfcalc"]], "qc")}
` }
]
});
