/* Hiatus hernia — NEW (batch N-128, 16 Dec 2026).
   Related: gerd-adult, achalasia-dysphagia, anaemia-adult, ugib-adult, oesophageal-cancer-adult, obesity-adult.
   Sources read: Merck Manual Professional, Hiatus hernia (Feb 2026 — protrusion of stomach through diaphragmatic hiatus; acquired stretching;
   sliding (most common) vs paraoesophageal; up to 94% of GERD patients have some hernia, up to 67% of hernias have GERD, but sliding hernia is a
   common incidental finding; most sliding hernias asymptomatic; paraoesophageal may incarcerate/strangulate; occult or massive bleeding rare;
   diagnosis barium swallow, endoscopy, manometry; asymptomatic sliding — no therapy; PPI for GERD; surgical repair with fundoplication for
   sliding hernia with GERD; symptomatic paraoesophageal — repair; evidence lacking for asymptomatic paraoesophageal). Marked: lifestyle advice,
   volvulus management, Cameron ulcers (expert). No image used. */
registerPage({
id: "hiatus-hernia",
title: "Hiatus hernia",
subtitle: "A hiatus hernia is part of the stomach slipping up through the diaphragm. Small sliding hernias are common, often found by chance on endoscopy or CT, and need nothing unless they cause reflux. The rarer paraoesophageal type can twist and strangle the stomach — sudden severe chest pain with retching is an emergency.",
age: "Adults", specs: ["gi", "surg"],
keywords: ["hiatus hernia", "hiatal hernia", "sliding hiatus hernia", "paraoesophageal hernia", "gastric volvulus", "Cameron ulcer", "fundoplication"],
related: ["gerd-adult", "achalasia-dysphagia", "anaemia-adult", "ugib-adult", "oesophageal-cancer-adult", "obesity-adult"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Sliding hernias are common and usually asymptomatic; paraoesophageal hernias may <b>incarcerate and strangulate</b> (Merck).${r(1)} Asymptomatic sliding: no treatment; GERD: PPI; surgery for sliding hernia with GERD or any symptomatic paraoesophageal hernia (Merck).${r(1)}</p>
<div class="glance">
<div><h4>Sliding</h4><p>Common.</p></div>
<div><h4>Para</h4><p>Can strangle.</p></div>
<div><h4>No symptoms</h4><p>No treatment.</p></div>
<div><h4>Reflux</h4><p>PPI.</p></div>
<div><h4>Acute pain</h4><p>Surgeon.</p></div>
<div><h4>Anaemia</h4><p>Endoscopy.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Endoscopy reports often mention small hiatus hernias — reassure if asymptomatic ${LB.loc()}. ${dr("omeprazole")} is on the NEML ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Types (Merck)", html: `${tbl(["Type", "Feature"], [["Sliding", "GOJ above diaphragm; reflux"],["Paraoesophageal", "GOJ normal; stomach beside oesophagus; can strangulate"],["Mixed", "Both"]])}` },

{ id: "patho", title: "Cause", html: `<p>Stretching of the phreno-oesophageal attachments; obesity and age contribute (Merck; risk factors expert).</p>` },

{ id: "conflicts", title: "Note", html: `<p>Link of a small hernia to symptoms is unclear (Merck).</p>` },

{ id: "presentation", title: "Presentation", html: `<ul><li>Usually none; heartburn, regurgitation, chest pain; rarely bleeding or anaemia (Merck).</li></ul>` },

{ id: "ddx", title: "Differential", html: `${tbl(["Condition", "Clue"], [["Angina", "Exertional"],["Achalasia", "Dysphagia"],["Oesophageal cancer", "Weight loss"]])}` },

{ id: "invest", title: "Investigations (Merck)", html: `${tbl(["Test", "Note"], [["Barium swallow", "Diagnosis"],["Endoscopy", "Oesophagitis, ulcers"],["Manometry", "Before surgery"]])}` },

{ id: "staging", title: "Hiatus hernia tool", html: `
<p>Choose type and tick symptoms: the tool gives the plan (Merck).</p>
<div class="calc" data-calc="hiatusplan"></div>
` },

{ id: "manage", title: "Management (Merck)", html: `<ul><li>${dr("omeprazole")} for GERD.</li><li>Weight loss, bed-head elevation, avoid late meals ${LB.exp()}.</li><li>Surgery for symptomatic paraoesophageal hernia.</li></ul>` },

{ id: "drugs", title: "Drugs", html: `${tbl(["Drug", "Note"], [[dr("omeprazole"), "GERD"],[dr("famotidine"), "Night symptoms " + LB.exp()]])}` },

{ id: "populations", title: "Older adults", html: `<p>Large paraoesophageal hernias more common; Cameron ulcers cause anaemia ${LB.exp()}.</p>` },

{ id: "scenarios", title: "Hard situations", html: `${tbl(["Situation", "Approach"], [["Incidental small hernia", "Reassure"],["Retching without vomiting, severe pain", "Volvulus — surgeon"]])}` },

{ id: "complications", title: "Complications", html: `<p>Strangulation, bleeding, oesophagitis (Merck).</p>` },

{ id: "followup", title: "Follow-up", html: `<p>Symptom review on PPI; step down when controlled ${LB.exp()}.</p>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `${F.chart("Hiatus hernia", [F.s("Type and symptoms"), F.a, F.b([["None", F.e("Reassure")], ["GERD", F.e("PPI ± surgery")], ["Para, symptomatic", F.e("Repair")]])])}` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `${tbl(["Mistake", "Why harmful", "Prevention"], [["Lifelong PPI for incidental hernia", "Unnecessary", "Treat symptoms"],["Missing volvulus", "Necrosis", "Triad"]])}` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest type?", "Sliding (Merck).")}
${qa("Intern/MO", "Which can strangulate?", "Paraoesophageal (Merck).")}
${qa("Specialist", "Surgery for sliding?", "If GERD present — with fundoplication (Merck).")}
` },

{ id: "refs", title: "References", html: `<ol>
<li id="ref-1">Merck Manual Professional Version. Hiatus hernia. <a href="https://www.merckmanuals.com/professional/gastrointestinal-disorders/esophageal-and-swallowing-disorders/hiatus-hernia" target="_blank" rel="noopener">merckmanuals.com</a></li></ol>` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck", "<span class='pass'>Read directly</span>", "Core"],["Lifestyle, volvulus", "<span class='warn'>Expert</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "hiatusplan"]], "qc")}` }
]
});
