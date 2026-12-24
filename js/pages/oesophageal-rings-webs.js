/* Oesophageal rings and webs (Schatzki ring, Plummer-Vinson syndrome) — NEW (batch N-328, 22 Dec 2026). Related: swallowed-foreign-body, gerd-adult, hiatus-hernia, eosinophilic-oesophagitis, iron-deficiency-without-anaemia, anaemia-adult, oesophageal-cancer-adult, oropharyngeal-dysphagia, zenker-diverticulum, oesophageal-motility-disorders. Sources (search summaries): StatPearls oesophageal webs and rings (NBK539771 — Schatzki B ring at SCJ, most common, symptomatic); AMBOSS (Schatzki with GERD/hiatus hernia; PPI after dilation; PVS raises SCC risk); Patient.info (dysphagia < 12 mm; PVS triad; iron improves dysphagia; correction reverses risk, Northern Sweden); Medscape (steakhouse syndrome; ring is histologically a web); PubMed 30309070. Biopsy for EoE, iron deficiency workup recalled; 1-in-10 carcinoma figure unverified, not used. Calculator: ringcalc. */
registerPage({
id: "oesophageal-rings-webs",
title: "Oesophageal rings and webs (Schatzki ring, Plummer-Vinson syndrome)",
subtitle: "Thin mucosal folds that narrow the oesophagus (via search summary). Schatzki ring (via search summary): Lower oesophageal ring at the squamocolumnar junction, linked to GORD and hiatus hernia; the commonest ring; Intermittent solid dysphagia when the lumen is under ~12 mm; food bolus impaction (\"steakhouse syndrome\"); Dilation, then PPI to reduce recurrence; Plummer-Vinson syndrome (via search summary): Upper oesophageal web, dysphagia and iron deficiency anaemia, mostly in women; Koilonychia, glossitis; Iron improves dysphagia; dilation if persistent; Raised risk of pharyngeal and oesophageal squamous carcinoma, which iron correction may reduce; Recalled: endoscopy with biopsies (exclude EoE, a multiple-ring pattern); investigate the cause of iron deficiency.",
age: "Adults (Schatzki > 50; PVS women 40–70)", specs: ["gi","ent"],
keywords: ["Schatzki ring","oesophageal web","Plummer-Vinson syndrome","Paterson-Kelly","intermittent solid food dysphagia","food bolus impaction steakhouse","iron deficiency dysphagia","koilonychia glossitis","oesophageal dilation","post-cricoid carcinoma","PPI after dilation","eosinophilic oesophagitis rings"],
related: ["swallowed-foreign-body","gerd-adult","hiatus-hernia","eosinophilic-oesophagitis","iron-deficiency-without-anaemia","anaemia-adult","oesophageal-cancer-adult","oropharyngeal-dysphagia","zenker-diverticulum","oesophageal-motility-disorders"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Intermittent sticking of solid food, especially meat, in an adult over 50 suggests a Schatzki ring (dilate, then PPI); dysphagia with iron deficiency, koilonychia and glossitis in a middle-aged woman suggests a Plummer-Vinson web (correct iron, dilate if needed, find the cause of iron loss, and keep in mind the cancer risk) — biopsy at endoscopy to exclude eosinophilic oesophagitis.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Schatzki</h4><p>Lower ring.</p></div>
<div><h4>Event</h4><p>Food bolus.</p></div>
<div><h4>Treat</h4><p>Dilate + PPI.</p></div>
<div><h4>PVS</h4><p>Web + iron def.</p></div>
<div><h4>Treat</h4><p>Iron ± dilate.</p></div>
<div><h4>Risk</h4><p>SCC.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, iron deficiency is common in women — ask about swallowing; endoscopy and dilation at JDWNRH ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rings found in up to 10% of barium studies, mostly asymptomatic (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Reflux-related (Schatzki); iron deficiency-related epithelial changes (PVS).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Ring vs web terminology; cancer risk size.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Intermittent solid dysphagia, impaction; anaemia symptoms in PVS.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>EoE, peptic stricture, cancer, motility disorder.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>OGD with biopsies, barium swallow, FBC, ferritin, coeliac serology.</li></ul>
` },

{ id: "staging", title: "Ring/web tool", html: `
<p>Enter details: the tool suggests a plan.</p>
<div class="calc" data-calc="ringcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Dilation; iron; PPI.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("omeprazole")}; oral iron; ${dr("iron_sucrose")} if intolerant.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Food bolus: urgent endoscopy if total obstruction.</li><li>PVS: surveillance judgement.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Meat stuck, drooling", "Urgent endoscopy"],["Recurrent ring dysphagia", "Repeat dilation + PPI"],["Dysphagia + ferritin 4", "Iron; endoscopy; find blood loss"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Impaction, perforation with dilation, SCC (PVS).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Symptom review; ferritin.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Intermittent solid dysphagia", [F.s("OGD + biopsies"), F.a, F.d("Ring/web?"), F.b([["Yes", F.e("Dilate; PPI or iron")], ["No", F.e("Other causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["No biopsies", "Missed EoE", "Biopsy"],["Iron without cause", "Missed cancer", "Investigate loss"],["No PPI after dilation", "Recurrence", "Give PPI"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "PVS triad?", "Web, dysphagia, iron deficiency.")}
${qa("Intern/MO", "Schatzki complication?", "Food bolus.")}
${qa("Specialist", "Cancer link?", "SCC with PVS.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">StatPearls oesophageal webs and rings (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK539771/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">AMBOSS webs and rings (via search summary). <a href="https://www.amboss.com/us/knowledge/Esophageal_webs_and_rings" target="_blank" rel="noopener">AMBOSS</a></li>
<li id="ref-3">Patient.info strictures webs rings (via search summary). <a href="https://patient.info/doctor/gastroenterology/oesophageal-strictures-webs-and-rings" target="_blank" rel="noopener">Patient</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Features, treatment", "<span class='warn'>Search summary</span>", "StatPearls/AMBOSS"],["Workup", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "ringcalc"]], "qc")}
` }
]
});
