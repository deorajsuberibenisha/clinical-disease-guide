/* Congenital pulmonary airway malformation (CPAM) — NEW (batch N-410, 22 Dec 2026). Related: bronchopulmonary-sequestration, non-immune-hydrops, antenatal-care, pneumothorax-child, pneumonia-child, fetal-soft-markers, cdh-child, rds-child, bronchiectasis-adult, newborn-examination. Sources (search summaries): Connecticut Children's fetal care (CVR thresholds, hydrops risk, steroid survival); Cass et al. J Pediatr Surg 2011 (BAPS PDF — CVR > 1.6, malignancy note); PMC9948104 integrative review (prenatal corticosteroids); Downard 2017 systematic review (no level I/II evidence); RBGO/SciELO; Springer Medicine; PMC4792474; Lurie Children's. Stocker types, CVR formula, regression, delivery planning, CT timing, surgical timing, PPB/DICER1 recalled, marked. Calculator: cpamcalc. */
registerPage({
id: "congenital-pulmonary-airway-malformation",
title: "Congenital pulmonary airway malformation (CPAM)",
subtitle: "Fetal centre guidance, Cass et al. and reviews (via search summary): CPAM volume ratio (CVR) < 1.6 at presentation — favourable, ~2% hydrops risk; CVR > 1.6 — ~80% risk of progressing to hydrops (Cass: 3–4-fold higher rate of hydrops, fetal intervention, death); maternal corticosteroids first-line for hydropic or at-risk (CVR > 1.6) fetuses — 100% survival without hydrops vs ~40% with hydrops in one centre; fetal surgery for steroid-unresponsive lesions; Downard 2017 systematic review — no level I/II evidence on resection vs observation of asymptomatic lesions, usually resected early in life if at all; fetal lung mass almost always benign but pleuropulmonary blastoma rare exception; malignant transformation (bronchioloalveolar carcinoma, rhabdomyosarcoma, cystic PPB) usually over decades. Recalled: formerly CCAM; Stocker types 0–4 (type 1 large cysts > 2 cm commonest); CVR = lesion length × height × width × 0.52 / head circumference (cm); lesions often regress in third trimester; deliver at a centre with paediatric surgery; postnatal CT chest at 1–6 months even if X-ray normal; symptomatic newborn (respiratory distress, mediastinal shift) — urgent resection; asymptomatic — elective lobectomy 3–12 months (thoracoscopic) or surveillance; complications — infection, pneumothorax; type 4 vs cystic PPB distinguish (DICER1 testing).",
age: "Fetus, newborns, infants (sometimes found in adults)", specs: ["neo","paeds","surg","resp"],
keywords: ["cpam","ccam","congenital pulmonary airway malformation","congenital cystic adenomatoid malformation","fetal lung lesion","cvr","lung cyst newborn","pleuropulmonary blastoma","cystic lung lesion antenatal"],
related: ["bronchopulmonary-sequestration","non-immune-hydrops","antenatal-care","pneumothorax-child","pneumonia-child","fetal-soft-markers","cdh-child","rds-child","bronchiectasis-adult","newborn-examination"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A cystic or solid lung mass seen on antenatal ultrasound is usually a CPAM; calculate the CPAM volume ratio (CVR) — above 1.6 means high hydrops risk and the need for maternal steroids and fetal-medicine care; plan delivery where paediatric surgery is available; after birth, symptomatic babies need urgent surgery, while asymptomatic ones need a CT chest in the first months and either elective lobectomy or surveillance (rare malignancy such as pleuropulmonary blastoma is the reason many surgeons resect).${r(1,2)}</p>
<div class="glance">
<div><h4>Found</h4><p>Antenatal scan.</p></div>
<div><h4>Measure</h4><p>CVR.</p></div>
<div><h4>&gt; 1.6</h4><p>Hydrops risk.</p></div>
<div><h4>Fetal Rx</h4><p>Steroids.</p></div>
<div><h4>After birth</h4><p>CT chest.</p></div>
<div><h4>Surgery</h4><p>Lobectomy.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, an antenatal lung lesion should be reviewed by fetal medicine/obstetrics at JDWNRH; mothers with CVR > 1.6 or hydrops need maternal steroids (${dr("dexamethasone")}) and delivery planning; postnatal CT and thoracic surgery may need referral abroad ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>About 1 in 8,000–35,000 pregnancies; most common congenital lung lesion (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Abnormal branching of the developing airway produces hamartomatous cystic/adenomatoid lung tissue that communicates with the airway and has pulmonary blood supply.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Resection vs observation of asymptomatic lesions is debated.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Antenatal: cystic/echogenic mass, mediastinal shift, polyhydramnios, hydrops.</li><li>Newborn: respiratory distress (minority).</li><li>Later: recurrent pneumonia, pneumothorax; incidental finding.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Bronchopulmonary sequestration", "Systemic arterial supply on Doppler/CT"],["Congenital diaphragmatic hernia", "Bowel/stomach in chest"],["Congenital lobar emphysema", "Hyperinflated lobe"],["Bronchogenic cyst", "Mediastinal, single cyst"],["Pleuropulmonary blastoma", "DICER1, solid components"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Fetal ultrasound with CVR; fetal MRI.</li><li>Newborn chest X-ray; CT angiography chest at 1–6 months.</li><li>DICER1 testing if atypical cysts/family history.</li></ul>
` },

{ id: "staging", title: "CPAM tool", html: `
<p>Enter lesion dimensions: the tool calculates CVR and risk.</p>
<div class="calc" data-calc="cpamcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>CVR > 1.6/hydrops: maternal betamethasone/${dr("dexamethasone")}; fetal intervention if unresponsive.${r(1,2)}</li><li>Delivery at centre with paediatric surgery/NICU.</li><li>Symptomatic newborn: resuscitation, urgent resection.</li><li>Asymptomatic: CT then elective thoracoscopic lobectomy (3–12 months) or surveillance; treat infections (${dr("amoxicillin")}).</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Antenatal steroid courses may be repeated in fetal-medicine protocols.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Adults with incidental CPAM: resect if symptomatic/infected.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["CVR 2.0 at 22 weeks", "Steroids, weekly scans"],["Lesion 'disappeared' on late scan", "Still do postnatal CT"],["Infant with recurrent pneumonia in same lobe", "CT for CPAM/sequestration"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Hydrops, fetal death, pulmonary hypoplasia, infection, pneumothorax, malignancy.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Post-resection lung growth normal; surveillance imaging if not resected.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Antenatal lung lesion", [F.s("CVR, Doppler"), F.a, F.d("CVR > 1.6 or hydrops?"), F.b([["Yes", F.e("Maternal steroids, fetal centre")], ["No", F.e("Surveillance, postnatal CT")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["No postnatal imaging after regression", "Missed lesion", "CT anyway"],["Ignoring systemic artery", "Bleeding at surgery", "CT angiography"],["Missing DICER1 PPB", "Cancer", "Genetics if atypical"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Key prenatal measure?", "CPAM volume ratio (CVR).")}
${qa("Intern/MO", "CVR threshold for hydrops risk?", "Above 1.6.")}
${qa("Specialist", "First-line fetal therapy?", "Maternal corticosteroids.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Cass et al. Prenatal diagnosis and outcome of fetal lung masses (via search summary). <a href="https://www.baps.org.uk/content/uploads/2020/07/PIIS0022346810009917-CASS.pdf" target="_blank" rel="noopener">BAPS</a></li>
<li id="ref-2">Corticosteroids in prenatal treatment of CPAM (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9948104/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["CVR thresholds, steroids, surgery evidence, malignancy", "<span class='warn'>Search summary</span>", "Reviews/fetal centres"],["Types, formula, timing of CT/surgery", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "cpamcalc"]], "qc")}
` }
]
});
