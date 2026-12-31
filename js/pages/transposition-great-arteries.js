/* Transposition of the great arteries — NEW (batch N-375, 22 Dec 2026). Related: chd-child, cyanosis-approach, neoshock-child, septal-child, newborn-examination, achd-adult, neonatal-transport, pulmonary-hypertension, tetralogy-of-fallot, coarctation-of-aorta. Sources (search summaries): MSD Manual TGA (PGE1, septostomy, early repair); PubMed 1552089 (septostomy before early switch; non-restrictive PFO); PubMed 21273986 (limit septostomy; wean PGE1); 2008 rebound hypoxaemia study; Pediatr Cardiol 2021 (prematurity). Presentation, hyperoxia test, X-ray, screening, long-term recalled, marked. Calculator: tgacalc. */
registerPage({
id: "transposition-great-arteries",
title: "Transposition of the great arteries",
subtitle: "Neonates with TGA need PGE1 to keep the duct open, balloon atrial septostomy if the atrial communication is restrictive and they stay hypoxaemic, and arterial switch operation usually in the first week or two; most improve on PGE1 alone but those with restrictive foramen ovale do not; selected babies with non-restrictive PFO can go to early switch without septostomy; rebound hypoxaemia if PGE1 stopped too early after septostomy; prematurity raises surgical risk (MSD; cohort studies; via search summary). Recalled: commonest cyanotic lesion presenting in the first days; deep cyanosis not improving with oxygen (hyperoxia test), often no murmur, \"egg on a string\" X-ray; pulse oximetry screening detects many; good long-term outcome after switch — watch coronary and neo-aortic problems;",
age: "Newborns", specs: ["neo","cardio","paeds"],
keywords: ["transposition of great arteries","TGA","d-TGA","cyanotic newborn","blue baby no murmur","arterial switch","balloon atrial septostomy","egg on a string","hyperoxia test","duct dependent circulation"],
related: ["chd-child","cyanosis-approach","neoshock-child","septal-child","newborn-examination","achd-adult","neonatal-transport","pulmonary-hypertension","tetralogy-of-fallot","coarctation-of-aorta"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A newborn who becomes deeply blue in the first hours or days, often without a murmur or breathing difficulty, and whose saturations barely rise with oxygen may have transposition — the aorta and lung artery are swapped, so survival depends on mixing through the duct and foramen ovale; start a prostaglandin infusion, call the cardiac team for echo and balloon septostomy if still hypoxic, and arrange the arterial switch operation within the first one to two weeks.${r(1,2)}</p>
<div class="glance">
<div><h4>Sign</h4><p>Deep cyanosis.</p></div>
<div><h4>O₂</h4><p>Little rise.</p></div>
<div><h4>Murmur</h4><p>Often none.</p></div>
<div><h4>Start</h4><p>PGE1.</p></div>
<div><h4>Hypoxic</h4><p>Septostomy.</p></div>
<div><h4>Surgery</h4><p>Switch, week 1–2.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, neonatal cardiac surgery is not available locally; pre- and post-ductal pulse oximetry screening before discharge, early PGE1 at JDWNRH NICU and urgent transfer abroad save lives ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>About 5% of congenital heart disease; usually not associated with syndromes (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Parallel circulations; mixing via PFO/ASD, PDA or VSD determines oxygenation.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Routine versus selective septostomy; PGE1 duration.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Cyanosis within hours; tachypnoea mild; single loud S2; murmur only if VSD/PS.</li><li>Severe hypoxia and acidosis if restrictive atrial septum.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>PPHN, lung disease, other cyanotic CHD (TOF, pulmonary atresia, TAPVD), methaemoglobinaemia, sepsis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Pre/post-ductal saturations; hyperoxia test.</li><li>Echo (diagnostic); X-ray (narrow mediastinum); blood gas, lactate.</li></ul>
` },

{ id: "staging", title: "TGA tool", html: `
<p>Enter saturations and gas: the tool gives the plan.</p>
<div class="calc" data-calc="tgacalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>PGE1 infusion; watch for apnoea (ventilation ready).${r(1,2)}</li><li>Balloon atrial septostomy if hypoxaemic with restrictive septum.</li><li>Arterial switch operation within first 1–2 weeks.</li><li>Correct acidosis, glucose, temperature; avoid excessive oxygen only if lung-related cyanosis excluded.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Alprostadil (PGE1) infusion; ${dr("dextrose")} for glucose; inotropes as needed.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Preterm: higher surgical risk.</li><li>TGA with VSD: may present later with heart failure.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Day 1, SpO₂ 65% on oxygen, no murmur", "PGE1, echo, cardiac centre"],["Apnoea on PGE1", "Ventilate; continue PGE1"],["Still SpO₂ 50% on PGE1", "Urgent septostomy"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Hypoxic injury, acidosis, death; after switch — coronary stenosis, neo-aortic dilatation, pulmonary stenosis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Lifelong cardiology after switch.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Cyanotic newborn", [F.s("Pre/post-ductal SpO₂, hyperoxia test"), F.a, F.d("Cardiac cyanosis?"), F.b([["Yes", F.e("PGE1, echo, transfer")], ["No", F.e("Lung/PPHN care")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Waiting for echo to start PGE1", "Duct closes", "Start PGE1 early"],["Thinking 'no murmur = no heart disease'", "Missed TGA", "Oximetry"],["No airway plan on PGE1", "Apnoea", "Ventilation ready"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "X-ray sign?", "Egg on a string.")}
${qa("Intern/MO", "First drug?", "Prostaglandin E1.")}
${qa("Specialist", "Definitive operation?", "Arterial switch.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">MSD Manual — TGA (via search summary). <a href="https://www.msdmanuals.com/professional/pediatrics/congenital-cardiovascular-anomalies/transposition-of-the-great-arteries-tga" target="_blank" rel="noopener">MSD</a></li>
<li id="ref-2">Balloon atrial septostomy in TGA (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/21273986/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["PGE1, septostomy, early switch", "<span class='warn'>Search summary</span>", "MSD, cohorts"],["Presentation, tests", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "tgacalc"]], "qc")}
` }
]
});
