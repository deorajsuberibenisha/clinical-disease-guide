/* Choanal atresia — NEW (batch N-275, 22 Dec 2026). Related: nasal-obstruction, rds-child, oesophageal-atresia-child, laryngomalacia, cchd-pulse-oximetry-screening, chd-child, microdeletion-syndromes, hearing-loss, neolocal-child, cleft-child. Sources: no search run for this topic this batch — content recalled from Kwong KM. Current updates on choanal atresia (Front Pediatr 2015), Ramsden JD, et al. Choanal atresia and choanal stenosis (Otolaryngol Clin North Am 2009), Blake KD, Prasad C. CHARGE syndrome (Orphanet J Rare Dis 2006), international pediatric otolaryngology consensus on choanal atresia (IPOG 2020), marked. Calculator: choanalcalc. */
registerPage({
id: "choanal-atresia",
title: "Choanal atresia",
subtitle: "Congenital blockage of the posterior nasal opening (choana) by bone (about 30%) or mixed bony–membranous tissue (about 70%). About 1 in 5000–8000 births. Unilateral is more common (about two-thirds, more often right-sided); bilateral is a neonatal airway emergency. Because newborns are obligate nasal breathers, bilateral atresia causes cyclical cyanosis: cyanosis and distress at rest that improve when the baby cries (mouth breathing), and worsen with feeding. Unilateral atresia often presents later (childhood or even adulthood) with persistent one-sided nasal discharge and obstruction. Associations (about half): CHARGE syndrome (Coloboma, Heart defects, Atresia choanae, Retarded growth and development, Genital and Ear anomalies; CHD7 gene), Treacher Collins, craniosynostosis, 22q11 deletion. Diagnosis: Inability to pass a size 6 Fr catheter through the nose more than about 3–3.5 cm; absent misting on a cold metal spatula held under the nostrils; no movement of a wisp of cotton wool; Flexible nasendoscopy after suctioning; CT of the nose and skull base (after decongestion and suction) confirms the diagnosis, type and thickness, and is needed for surgical planning; Look for CHARGE features: echo, eye exam, hearing, renal ultrasound, genetics; Emergency management of bilateral atresia: Establish an oral airway: oropharyngeal (Guedel) airway, or a McGovern nipple (a feeding teat with the end cut off, taped into the mouth); prone positioning; Intubation if this fails; oxygen; orogastric tube feeding; Urgent ENT referral; Definitive treatment: endoscopic transnasal repair (drilling or perforation of the atresia plate) in the neonatal period for bilateral; stents are used by some surgeons but are controversial. Unilateral repair is usually elective (often deferred until preschool age). Restenosis is common (10–50%); revisions and dilatations may be needed. Mitomycin C is sometimes applied.",
age: "Neonates (unilateral may present in childhood/adulthood)", specs: ["neo","ent","paeds"],
keywords: ["choanal atresia","bilateral choanal atresia neonatal airway emergency","cyclical cyanosis relieved by crying","obligate nasal breathing newborn","CHARGE syndrome CHD7","McGovern nipple oral airway","nasal catheter cannot pass newborn","CT choanae","endoscopic transnasal choanal atresia repair","unilateral nasal discharge child","choanal stenosis restenosis mitomycin","neonatal respiratory distress nasal obstruction"],
related: ["nasal-obstruction","rds-child","oesophageal-atresia-child","laryngomalacia","cchd-pulse-oximetry-screening","chd-child","microdeletion-syndromes","hearing-loss","neolocal-child","cleft-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A newborn with cyanosis and distress at rest that improve with crying (cyclical cyanosis) and worsen with feeding may have bilateral choanal atresia — confirm by failure to pass a 6 Fr catheter and CT; secure an oral airway (Guedel or McGovern nipple, intubate if needed), feed by orogastric tube, screen for CHARGE, and arrange early endoscopic repair; unilateral atresia presents later with one-sided nasal discharge.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Sign</h4><p>Cyclical cyanosis.</p></div>
<div><h4>Test</h4><p>6 Fr catheter.</p></div>
<div><h4>Confirm</h4><p>CT.</p></div>
<div><h4>Airway</h4><p>Oral airway.</p></div>
<div><h4>Associated</h4><p>CHARGE.</p></div>
<div><h4>Repair</h4><p>Endoscopic.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bilateral choanal atresia needs immediate oral airway support in the delivery room or NICU (JDWNRH/regional referral hospitals); neonatal ENT repair may need referral abroad — keep the baby on an oral airway and orogastric feeds while arranging transfer ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare but life-threatening when bilateral ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Persistence of the buccopharyngeal or bucconasal membrane / abnormal neural crest migration.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Stenting; timing of unilateral repair.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Bilateral: cyclical cyanosis, feeding difficulty; unilateral: one-sided rhinorrhoea, obstruction.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Nasal congestion (rhinitis), piriform aperture stenosis, nasal dermoid/encephalocele, laryngomalacia, cardiac cyanosis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Catheter test, nasendoscopy, CT; CHARGE work-up (echo, eyes, hearing, renal).</li></ul>
` },

{ id: "staging", title: "Choanal atresia helper", html: `
<p>Tick features: the tool suggests urgency and work-up.</p>
<div class="calc" data-calc="choanalcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Airway first; surgical repair.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Saline drops; mitomycin C (intraoperative, specialist).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>CHARGE: multidisciplinary care, airway and feeding issues.</li><li>Preterm infants: higher airway risk.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Newborn cyanotic at rest, pink when crying", "Pass catheters, oral airway, ENT"],["8-year-old with lifelong right nasal discharge", "Nasendoscopy/CT — unilateral atresia"],["Repaired atresia with recurrent obstruction", "Restenosis — ENT dilatation/revision"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Hypoxic injury, feeding failure, restenosis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>ENT review for restenosis; CHARGE surveillance.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Newborn cyanosis relieved by crying", [F.s("Pass 6 Fr catheters"), F.a, F.d("Blocked both sides?"), F.b([["Yes", F.e("Oral airway, OG feeds, CT, ENT repair")], ["No", F.e("Other causes of cyanosis")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Assuming cardiac cyanosis", "Delay", "Note improvement with crying"],["Oral feeding before airway secure", "Aspiration/hypoxia", "OG tube"],["Missing CHARGE", "Missed heart/eye defects", "Full work-up"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Why emergency?", "Newborns are obligate nasal breathers.")}
${qa("Intern/MO", "Bedside test?", "Inability to pass a 6 Fr catheter.")}
${qa("Specialist", "Commonest syndrome?", "CHARGE (CHD7).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Kwong KM. Current updates on choanal atresia (2015) (recalled, not searched). <a href="https://pubmed.ncbi.nlm.nih.gov/25866750/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Ramsden JD, et al. Choanal atresia and choanal stenosis (2009) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/19328896/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">Blake KD, Prasad C. CHARGE syndrome (2006) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/16959034/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Features, diagnosis, management", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "choanalcalc"]], "qc")}
` }
]
});
