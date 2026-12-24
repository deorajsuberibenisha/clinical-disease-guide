/* Zenker diverticulum (pharyngeal pouch) — NEW (batch N-328, 22 Dec 2026). Related: oropharyngeal-dysphagia, aspiration-pneumonia, achalasia-dysphagia, oesophageal-motility-disorders, globus-sensation, neck-lump-adult, oesophageal-perforation, laryngopharyngeal-reflux, falls-older-adults, oesophageal-rings-webs. Sources (search summaries): Management strategies for Zenker's diverticulum: comprehensive review (J Clin Med 2025; PMC12429033 — endoscopic incl. Z-POEM comparable success with fewer complications; rigid stapling ~90% relief, anatomical limits; open surgery higher complications; narrative); flexible vs rigid repair (PubMed 28446979); Z-POEM video series table (PMC8646134 — complete myotomy, residual flap drawback); Clinics 2025 review; PMC4325313. Anatomy, presentation, barium, OGD caution, observation, carcinoma recalled, marked. Calculator: zenkercalc. */
registerPage({
id: "zenker-diverticulum",
title: "Zenker diverticulum (pharyngeal pouch)",
subtitle: "A pulsion diverticulum through Killian's dehiscence above the cricopharyngeus in older adults (recalled). Recalled presentation: oropharyngeal dysphagia, regurgitation of undigested food, halitosis, gurgling, cough, aspiration pneumonia and weight loss; diagnosed on barium swallow; OGD carries a perforation risk. Treatment (via search summary): Endoscopic methods are now preferred; Rigid stapling relieves symptoms in about 90% but is limited by anatomy; Flexible septotomy is effective but recurs if the myotomy is incomplete; Z-POEM gives complete myotomy under direct view, with high safety and efficacy; Open diverticulectomy with cricopharyngeal myotomy works but has more complications; Recalled: observe small asymptomatic pouches; nutrition and aspiration precautions; rare carcinoma in the pouch.",
age: "Older adults (70s); men", specs: ["ent","gi","surg"],
keywords: ["Zenker diverticulum","pharyngeal pouch","regurgitation undigested food","halitosis dysphagia elderly","Killian dehiscence","cricopharyngeal myotomy","Z-POEM","flexible endoscopic septotomy","rigid endoscopic stapling","barium swallow pouch","aspiration pneumonia elderly","gurgling neck"],
related: ["oropharyngeal-dysphagia","aspiration-pneumonia","achalasia-dysphagia","oesophageal-motility-disorders","globus-sensation","neck-lump-adult","oesophageal-perforation","laryngopharyngeal-reflux","falls-older-adults","oesophageal-rings-webs"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">An older person who regurgitates undigested food hours after eating, has bad breath, gurgling in the neck and coughs or aspirates may have a pharyngeal pouch — confirm with barium swallow (take care at endoscopy), and offer endoscopic treatment (Z-POEM, flexible septotomy or rigid stapling) for symptomatic pouches, with open surgery reserved for selected cases.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Who</h4><p>Older men.</p></div>
<div><h4>Clue</h4><p>Regurgitation, halitosis.</p></div>
<div><h4>Test</h4><p>Barium swallow.</p></div>
<div><h4>Risk</h4><p>Aspiration.</p></div>
<div><h4>Treat</h4><p>Endoscopic.</p></div>
<div><h4>Option</h4><p>Z-POEM.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, barium swallow is available at JDWNRH; endoscopic septotomy may need referral; manage nutrition and aspiration while waiting ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Prevalence ~0.01–0.1% (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Poor cricopharyngeal compliance raises hypopharyngeal pressure → herniation.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Best endoscopic technique; durability.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Dysphagia, regurgitation, halitosis, cough, weight loss, neck swelling.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Achalasia, cricopharyngeal bar, oesophageal cancer, Killian-Jamieson diverticulum.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Barium swallow, careful OGD, CXR for aspiration.</li></ul>
` },

{ id: "staging", title: "Pouch tool", html: `
<p>Enter details: the tool suggests a plan.</p>
<div class="calc" data-calc="zenkercalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Endoscopic first-line.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No curative drug; treat aspiration pneumonia.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Frail elderly: endoscopic approach less morbid.</li><li>Small asymptomatic: observe.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Recurrent aspiration pneumonia", "Barium swallow; treat pouch"],["Recurrence after septotomy", "Z-POEM/revision"],["Very small pouch, mild symptoms", "Observe"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Aspiration, malnutrition, perforation (iatrogenic), carcinoma (rare).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Symptom review after treatment.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Regurgitation, halitosis, elderly", [F.s("Barium swallow"), F.a, F.d("Symptomatic pouch?"), F.b([["Yes", F.e("Endoscopic myotomy")], ["No", F.e("Observe")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Blind OGD intubation", "Perforation", "Barium first"],["Labelled reflux", "Delay", "Ask about undigested food"],["Ignoring weight loss", "Malnutrition", "Dietitian"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Anatomical weak point?", "Killian's dehiscence.")}
${qa("Intern/MO", "First test?", "Barium swallow.")}
${qa("Specialist", "Key step in all treatments?", "Cricopharyngeal myotomy.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Zenker management review 2025 (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12429033/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Flexible vs rigid repair (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/28446979/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">Z-POEM techniques (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8646134/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Treatment options", "<span class='warn'>Search summary</span>", "Reviews"],["Presentation, diagnosis", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "zenkercalc"]], "qc")}
` }
]
});
