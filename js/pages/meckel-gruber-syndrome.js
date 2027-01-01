/* Meckel-Gruber syndrome — NEW (batch N-454, 22 Dec 2026). Related: neural-tube-defects, antenatal-care, stillbirth, genetic-counselling, ckd-child, joubert-syndrome, bardet-biedl-syndrome, nephronophthisis, recurrent-miscarriage, polycystic-liver-disease. Sources (search summaries): PMC4795048 and Scielo case review (autosomal recessive lethal ciliopathy with cystic renal dysplasia, occipital encephalocele and postaxial polydactyly; diagnosis on at least two of three stigmata; recurrence rate of 25% with genetic counselling recommended; mortality stated as 100%, flagged as a single-source figure); PubMed 27290837 and 9065174 (typical ultrasound findings allowing diagnosis before the 14th week; confident detection at the 11 to 14 week scan; fetal survival impossible because of pulmonary hypoplasia); EUROCAT-based population study (none of the anomalies obligatory for diagnosis, since early cases may not yet show kidney or liver changes; of pregnancies with known outcome, 145, 75.9%, terminations after prenatal diagnosis, 13, 6.8%, fetal deaths, 33, 17.3%, live births). The second-trimester sonographic combination of severe oligohydramnios with large bright kidneys, oligohydramnios as the mechanism of lethal pulmonary hypoplasia, the invariable ductal plate malformation, the shared genes with survivable ciliopathies, and the practical obligations around tissue for genetic confirmation, folic acid and early scanning recalled, marked. Calculator: mksyncalc. */
registerPage({
id: "meckel-gruber-syndrome",
title: "Meckel-Gruber syndrome",
subtitle: "Case reviews and a population study (via search summary): this is described as a rare autosomal recessive lethal ciliopathy with cystic renal dysplasia, occipital encephalocele and postaxial polydactyly, with diagnosis made by the presence of at least two of the three stigmata; typical ultrasound findings let clinicians diagnose most cases before the 14th week of gestation and a separate study reported that it can be confidently detected at the 11 to 14 week scan, while a European registry study notes that none of the anomalies should be considered obligatory for the diagnosis, since many cases are now found very early when kidney or liver changes may not yet be visible; the outcome is fatal, with one review stating that fetal survival is impossible because of pulmonary hypoplasia, and in the European population study, of the pregnancies with a known outcome 145, or 75.9%, were terminations of pregnancy after prenatal diagnosis, 13, or 6.8%, were fetal deaths and 33, or 17.3%, were live births; a case review cites a recurrence rate of 25% and recommends genetic counselling in subsequent pregnancies, and states that mortality is 100%, though this is a single-source figure. Recalled: what the sonographer actually sees in the second trimester, and what should raise the question early, is SEVERE OLIGOHYDRAMNIOS with large bright cystic kidneys filling the abdomen, and that combination is far more reliable than looking for the full triad, because the encephalocele may be small and the extra digits easily missed; the oligohydramnios is the mechanism of death, since without amniotic fluid the lungs cannot develop, which is why these babies die of pulmonary hypoplasia within minutes to hours of birth regardless of what is done, and this is the fact that must be explained to parents plainly and kindly; the liver is always abnormal with ductal plate malformation and fibrosis, though this is often only found at post-mortem; the condition is at the severe end of the same ciliopathy spectrum as Joubert and Bardet-Biedl syndromes, with the same genes including MKS1, TMEM67 and CEP290 causing a survivable phenotype in one family and a lethal one in another, which is why precise genetic diagnosis matters for counselling; the practical obligations are therefore to offer the family the choice with honest information, to take tissue or blood for genetic confirmation at delivery or termination because it is the only route to prenatal diagnosis next time, to arrange post-mortem examination with consent, to prescribe high-dose folic acid before the next pregnancy as for any neural tube defect, and to offer an 11 to 14 week scan with early genetic testing in each subsequent pregnancy.",
age: "Fetuses and newborns", specs: ["obg","neph","paeds"],
keywords: ["meckel-gruber syndrome","lethal ciliopathy","occipital encephalocele with cystic kidneys","postaxial polydactyly","severe oligohydramnios with large bright kidneys","pulmonary hypoplasia","first trimester diagnosis","25 per cent recurrence"],
related: ["neural-tube-defects","antenatal-care","stillbirth","genetic-counselling","ckd-child","joubert-syndrome","bardet-biedl-syndrome","nephronophthisis","recurrent-miscarriage","polycystic-liver-disease"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Severe oligohydramnios with large bright cystic kidneys filling the fetal abdomen should raise Meckel-Gruber syndrome before the full triad is sought — the encephalocele may be small and extra digits missed. The oligohydramnios causes lethal pulmonary hypoplasia, so the condition is uniformly fatal; take tissue for genetic confirmation, because it is the only route to prenatal diagnosis next time.${r(1,2)}</p>
<div class="glance">
<div><h4>Fluid</h4><p>Almost none.</p></div>
<div><h4>Kidneys</h4><p>Huge, bright.</p></div>
<div><h4>Head</h4><p>Encephalocele.</p></div>
<div><h4>Hands</h4><p>Extra digits.</p></div>
<div><h4>Outcome</h4><p>Fatal.</p></div>
<div><h4>Next time</h4><p>One in four.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, explain the outcome plainly and kindly: without amniotic fluid the lungs cannot develop, so the baby dies of pulmonary hypoplasia whatever is done. Take blood or tissue at delivery or termination for genetic confirmation — without it there is no prenatal test next pregnancy. Start high-dose ${dr("folic_acid")} before the next pregnancy and offer an 11 to 14 week scan ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>The lethal severe end of the ciliopathy spectrum ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Loss of transition-zone ciliary proteins disrupts neural tube closure, renal tubular development, ductal plate formation and limb patterning.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>No anomaly is obligatory, and the 100% mortality figure comes from a single source.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Cystic renal dysplasia with large echogenic kidneys and severe oligohydramnios; occipital encephalocele; postaxial polydactyly.</li><li>Ductal plate malformation with hepatic fibrosis, often found only at post-mortem.</li><li>Pulmonary hypoplasia causing death within minutes to hours of birth.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Autosomal recessive polycystic kidney disease", "No encephalocele or polydactyly"],["Trisomy 13", "Karyotype; different malformation pattern"],["Smith-Lemli-Opitz syndrome", "Low cholesterol, raised 7-dehydrocholesterol"],["Joubert syndrome", "Survivable; molar tooth sign"],["Isolated encephalocele", "Normal kidneys and amniotic fluid"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Ultrasound at 11 to 14 weeks and in the second trimester for kidneys, amniotic fluid, posterior fossa and digits.</li><li>Genetic testing on fetal or neonatal tissue covering MKS1, TMEM67, CEP290 and related genes.</li><li>Post-mortem examination with consent; placental and tissue storage for future testing.</li></ul>
` },

{ id: "staging", title: "Meckel-Gruber tool", html: `
<p>Note the findings present: the tool weighs the diagnosis and sets out what must be arranged.</p>
<div class="calc" data-calc="mksyncalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Honest counselling about the inevitable outcome, with the family's choice respected.${r(1,2)}</li><li>Palliative care at birth where the pregnancy continues; no intervention changes the outcome.</li><li>Take tissue or blood for genetic confirmation at delivery or termination — without it, prenatal diagnosis is impossible next time.</li><li>High-dose ${dr("folic_acid")} before the next pregnancy, with an 11 to 14 week scan and early genetic testing; recurrence is about one in four.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No treatment alters the outcome; care is palliative and counselling-centred.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Families with a previous affected pregnancy: arrange testing before conception.</li><li>Consanguineous families: counsel about recessive recurrence.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Only two features seen", "Two of three stigmata suffice"],["Very early scan", "Kidney and liver changes may not yet be visible"],["Family declines post-mortem", "Still take blood or tissue for genetics"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Fetal or neonatal death; grief and the risk of recurrence without counselling.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Bereavement support, genetic counselling, preconception planning and early scanning next pregnancy.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Fetus with large cystic kidneys and severe oligohydramnios", [F.s("Detailed ultrasound of posterior fossa and digits; genetic testing on fetal tissue"), F.a, F.d("Two or more of cystic kidneys, encephalocele and postaxial polydactyly?"), F.b([["Yes", F.e("Meckel-Gruber syndrome: honest counselling, genetic confirmation, preconception planning")], ["No", F.e("Polycystic kidney disease, aneuploidy or another syndrome")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Waiting for the full triad", "Diagnosis delayed", "Two of three stigmata suffice"],["No tissue taken", "No prenatal test next time", "Take blood or tissue always"],["Offering futile neonatal intervention", "Harm without benefit", "Explain pulmonary hypoplasia honestly"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Name the triad.", "Cystic renal dysplasia, occipital encephalocele, postaxial polydactyly.")}
${qa("Intern/MO", "Why is it lethal?", "Pulmonary hypoplasia from severe oligohydramnios.")}
${qa("Specialist", "What is the recurrence risk?", "About one in four.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Meckel-Gruber syndrome: prenatal diagnosis and review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4795048" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Population-based study of prevalence, prenatal diagnosis and outcome (via search summary). <a href="https://research.rug.nl/en/publications/meckel-gruber-syndrome-a-population-based-study-on-prevalence-pre/" target="_blank" rel="noopener">University of Groningen</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Triad and two-of-three rule, first-trimester detection, registry outcome proportions, recurrence rate and its single-source mortality figure", "<span class='warn'>Search summary</span>", "Registry/case reviews"],["Sonographic combination of oligohydramnios with large bright kidneys, mechanism of lethality, invariable liver malformation, shared genes, practical obligations", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "mksyncalc"]], "qc")}
` }
]
});
