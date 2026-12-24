/* Malignant ascites — NEW (batch N-134, 16 Dec 2026). Related: palliative-care, ovarian-adult, cirrhosis-adult, sbp-adult, gastric-cancer-adult, pancreatic-cancer. Sources (search summaries): Ann Palliat Med 2024 narrative review (few guidelines, no high-quality evidence; diuretics and paracentesis first line; prognosis markers), NHS Scotland acute oncology guideline (SAAG > 11 g/L — cirrhosis, nephrotic, massive liver metastases — respond to salt restriction and diuretics), PMC reviews (low SAAG peritoneal disease), systematic review of indwelling peritoneal catheters (effective alternative to repeated paracentesis; infection risk), Japanese guideline (1–3 L simple drainage safe; catheter if frequent). Marked: diuretic doses, albumin, Bhutan context (expert/local). No image used. */
registerPage({
id: "malignant-ascites",
title: "Malignant ascites",
subtitle: "Fluid in the abdomen from ovarian, stomach, pancreatic or liver cancer causes tightness, breathlessness and early fullness. Drainage relieves it quickly; diuretics help only when the fluid comes from liver involvement or portal hypertension. Frequent drains can be replaced by an indwelling catheter.",
age: "Adults with advanced cancer", specs: ["pall","onc","gi"],
keywords: ["malignant ascites","paracentesis cancer","SAAG","indwelling peritoneal catheter","abdominal distension cancer"],
related: ["palliative-care","ovarian-adult","cirrhosis-adult","sbp-adult","gastric-cancer-adult","pancreatic-cancer"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Diuretics and paracentesis are first line, but evidence is limited (review).${r(1)} High SAAG (&gt; 11 g/L, liver metastases/portal hypertension) responds to diuretics; low SAAG (peritoneal carcinomatosis) needs drainage (NHS Scotland).${r(1)} Indwelling catheters suit frequent drainage (systematic review).${r(1)}</p>
<div class="glance">
<div><h4>Measure</h4><p>SAAG.</p></div>
<div><h4>High</h4><p>Diuretics.</p></div>
<div><h4>Low</h4><p>Drain.</p></div>
<div><h4>Drain</h4><p>1–3 L.</p></div>
<div><h4>Frequent</h4><p>Catheter.</p></div>
<div><h4>Fever</h4><p>Infection?</p></div>
</div>
${box("bt", "Bhutan note", `<p>Paracentesis can be done at district hospitals with ultrasound guidance ${LB.loc()}. Indwelling catheters are not routinely available ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Causes", html: `
<p>Ovarian, gastric, pancreatic, colorectal, breast cancers, lymphoma; liver metastases ${LB.exp()}.</p>
` },

{ id: "patho", title: "SAAG", html: `
<p>Low SAAG — peritoneal carcinomatosis; high — portal hypertension or massive liver metastases (reviews).</p>
` },

{ id: "conflicts", title: "Diuretics", html: `
<p>Benefit limited to high-SAAG ascites (summaries).</p>
` },

{ id: "presentation", title: "Symptoms", html: `
<ul><li>Distension, breathlessness, early satiety, pain, reflux ${LB.exp()}.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Cirrhosis", "High SAAG, stigmata"],["TB peritonitis", "Lymphocytes, ADA"],["Heart failure", "JVP"]])}<p>${LB.exp()}</p>
` },

{ id: "invest", title: "Investigations", html: `
<p>Ultrasound; ascitic albumin, cytology, cell count, culture ${LB.exp()}.</p>
` },

{ id: "staging", title: "Ascites tool", html: `
<p>Enter albumins and tick features: the tool calculates SAAG and advises (reviews).</p>
<div class="calc" data-calc="ascitesplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Paracentesis 1–3 L simple (Japanese guideline).</li><li>${dr("spironolactone")} ± ${dr("furosemide")} if SAAG high ${LB.exp()}.</li><li>Indwelling catheter for frequent drains (review).</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
${tbl(["Drug", "Note"], [[dr("spironolactone"), "High SAAG"],[dr("ceftriaxone"), "Infected ascites " + LB.exp()]])}
` },

{ id: "populations", title: "Ovarian cancer", html: `
<p>Chemotherapy may control ascites ${LB.exp()}.</p>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation","Approach"], [
["Ovarian cancer, tense ascites, SAAG 6", "Paracentesis"],
["Liver metastases, SAAG 14", "Diuretics"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Hypotension, infection, leak ${LB.exp()}.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Plan drainage frequency; discuss prognosis (review).</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Malignant ascites", [F.s("SAAG"), F.a, F.b([["≥ 11", F.e("Diuretics ± drain")], ["< 11", F.e("Paracentesis; catheter if frequent")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake","Why harmful","Prevention"], [
["Diuretics for all", "Hypotension, no benefit", "SAAG"],
["Draining dry in one go when unstable", "Collapse", "Smaller volumes"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "SAAG cut-off?", "11 g/L.")}
${qa("Intern/MO", "Low SAAG management?", "Drainage.")}
${qa("Specialist", "Frequent drains?", "Indwelling catheter (review).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Malignant ascites reviews: Ann Palliat Med 2024 narrative review; NHS Scotland acute oncology guideline; PMC4839130; PMC5997061; Japanese guideline — via search summaries.</li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check","Result","Note"], [
["Reviews", "<span class='warn'>Search summaries</span>", "Core"],
["Doses", "<span class='warn'>Expert</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "ascitesplan"]], "qc")}
` }
]
});
