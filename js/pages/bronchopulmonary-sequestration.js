/* Bronchopulmonary sequestration — NEW (batch N-410, 22 Dec 2026). Related: congenital-pulmonary-airway-malformation, pneumonia-child, haemoptysis-adult, non-immune-hydrops, cdh-child, lung-abscess-adult, bronchiectasis-adult, hf-child, antenatal-care. Sources (search summaries): StatPearls Pulmonary sequestration (NBK532314 / statpearls 28050 — subtypes, presentation, lobectomy); PubMed 33310586 (radiologist review — imaging key, embolisation); PubMed 442005 (540 published cases); PMC4717683, PMC4242150, PMC4723995 (72-case series 62.5% post-op diagnosis, biopsy risk, conservative management); EJCTS reports. Associated anomalies, heart failure, Doppler, adult haemoptysis, infradiaphragmatic artery, thoracoscopy and embolisation details recalled, marked. Calculator: bpscalc. */
registerPage({
id: "bronchopulmonary-sequestration",
title: "Bronchopulmonary sequestration",
subtitle: "StatPearls NBK532314 and reviews (via search summary): non-functioning lung tissue separated from the bronchial tree, supplied by an aberrant systemic artery; intralobar — shares visceral pleura, drains to pulmonary veins, usually posterior basal left lower lobe, commonest presentation recurrent pneumonia in the same segment (or incidental CT); extralobar — own pleural covering, drains to systemic veins, usually incidental, rarely infected; imaging central (CT angiography); conventional angiography/bronchography rarely diagnostic alone; 62.5% of 72 cases diagnosed only after surgery; biopsy controversial (bleeding); lobectomy treatment of choice for established intralobar; embolisation an option; asymptomatic older patients sometimes managed conservatively. Recalled: extralobar often in neonates with other anomalies (CDH, CPAM hybrid lesions, cardiac); can cause high-output heart failure, haemoptysis, hydrothorax/hydrops antenatally; Doppler ultrasound shows systemic feeding vessel from aorta; adults may present with haemoptysis; anomalous artery may arise below diaphragm (risk of massive bleeding if divided unknowingly); thoracoscopic resection; embolisation particularly for extralobar or high-flow lesions in infants.",
age: "Neonates (extralobar), children/young adults (intralobar)", specs: ["paeds","surg","resp"],
keywords: ["pulmonary sequestration","bronchopulmonary sequestration","intralobar sequestration","extralobar sequestration","systemic artery lung","recurrent pneumonia same lobe","left lower lobe mass child","aberrant artery lung"],
related: ["congenital-pulmonary-airway-malformation","pneumonia-child","haemoptysis-adult","non-immune-hydrops","cdh-child","lung-abscess-adult","bronchiectasis-adult","hf-child","antenatal-care"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A child or young adult with repeated pneumonia in the same lower lobe (usually left posterior base), or a newborn with a lung mass seen antenatally, may have a bronchopulmonary sequestration — non-functioning lung fed by a vessel from the aorta; CT angiography shows the systemic artery; intralobar lesions that have become infected need resection (lobectomy/segmentectomy), and extralobar ones may be observed or embolised — never biopsy blindly.${r(1,2)}</p>
<div class="glance">
<div><h4>Supply</h4><p>Systemic artery.</p></div>
<div><h4>Intralobar</h4><p>Recurrent pneumonia.</p></div>
<div><h4>Extralobar</h4><p>Neonates.</p></div>
<div><h4>Site</h4><p>Left lower lobe.</p></div>
<div><h4>Test</h4><p>CT angiogram.</p></div>
<div><h4>Treat</h4><p>Resect/embolise.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, children with recurrent pneumonia in the same lobe despite treatment need CT chest with contrast at JDWNRH; treat acute infection with ${dr("amoxicillin")} or ${dr("coamoxiclav")}; thoracic surgery or embolisation may require referral ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>0.15–6.4% of congenital lung malformations; intralobar ~75% (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>An accessory lung bud develops caudal to the normal bud, retaining embryonic systemic arterial supply and lacking normal bronchial communication.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Embolisation vs surgery and management of asymptomatic lesions vary.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Recurrent/persistent lower-lobe pneumonia, cough, haemoptysis.</li><li>Neonates: respiratory distress, hydrothorax, heart failure (shunt).</li><li>Often incidental imaging finding.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["CPAM", "Pulmonary arterial supply"],["Lung abscess", "Air-fluid level, no aberrant artery"],["Bronchiectasis", "Dilated airways, diffuse"],["Neuroblastoma (posterior mass)", "Calcification, catecholamines"],["Congenital diaphragmatic hernia", "Bowel in chest"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>CT angiography (artery origin, venous drainage).</li><li>Antenatal Doppler ultrasound; echocardiography if heart failure.</li></ul>
` },

{ id: "staging", title: "Sequestration tool", html: `
<p>Tick findings: the tool suggests type and management.</p>
<div class="calc" data-calc="bpscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Intralobar with infection: lobectomy/segmentectomy (thoracoscopic) with control of systemic artery.${r(1,2)}</li><li>Extralobar asymptomatic: observe or resect; embolisation for high-flow/heart failure.</li><li>Antibiotics for acute infection.</li><li>Antenatal hydrothorax: fetal shunt/therapy at specialist centre.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Antibiotics treat episodes but do not prevent recurrence.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Adults: haemoptysis — resection or embolisation.</li><li>Neonates with associated anomalies: full assessment.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Third left lower lobe pneumonia in a year", "CT angiography"],["Massive haemoptysis", "Embolisation then surgery"],["Planned surgery without vessel mapping", "Delay — map artery"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Recurrent infection, haemoptysis, heart failure, bleeding at surgery.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Post-operative review; imaging if observed.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Recurrent same-lobe pneumonia / lung mass", [F.s("CT angiography"), F.a, F.d("Systemic arterial supply?"), F.b([["Yes", F.e("Sequestration: resect (intralobar) / observe or embolise (extralobar)")], ["No", F.e("Other causes (CPAM, bronchiectasis)")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Repeated antibiotics only", "Ongoing infection", "Image the lobe"],["Biopsy of mass", "Bleeding", "CT angiography first"],["Missing infradiaphragmatic artery", "Haemorrhage", "Full vessel mapping"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Blood supply?", "Aberrant systemic artery (usually aorta).")}
${qa("Intern/MO", "Commonest site?", "Left lower lobe (posterior basal).")}
${qa("Specialist", "Venous drainage of extralobar type?", "Systemic veins.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">StatPearls. Pulmonary sequestration (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK532314/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">Pulmonary sequestration: what the radiologist should know (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/33310586/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Subtypes, supply, presentation, imaging, treatment", "<span class='warn'>Search summary</span>", "StatPearls/reviews"],["Associations, adult features, surgical details", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "bpscalc"]], "qc")}
` }
]
});
