/* CSF rhinorrhoea (cerebrospinal fluid leak from the nose) — NEW (batch N-336, 22 Dec 2026). Related: headinjury-adult, maxillofacial-fractures, meningitis-adult, idiopathic-intracranial-hypertension, spontaneous-intracranial-hypotension, pituitary-disorders, rhinosinusitis-adult, nonallergic-rhinitis, allergic-rhinitis, ct-head-interpretation. Sources (search summaries): CSF rhinorrhoea reviews (PMC4896656, PMC4154023 — beta-2 transferrin immunofixation gold standard; assay 3–5 days; surgical approach may give better long-term outcomes; spontaneous leaks lower closure success); case report PMC6420334 (test secretions then CT); Stellenbosch departmental CSF leak guideline (observe traumatic leaks ~10 days, then repair); institutional series (85% traumatic resolve in 7–10 days); untreated → ascending meningitis. Causes, features, imaging, conservative measures, antibiotics/vaccine, ICP recalled, marked. Calculator: csfleakcalc. */
registerPage({
id: "csf-rhinorrhoea",
title: "CSF rhinorrhoea (cerebrospinal fluid leak from the nose)",
subtitle: "Leakage of CSF through a skull-base defect into the nose (via search summary). Via search summary: Beta-2 transferrin is the gold-standard test; beta-trace protein confirms; About 85% of traumatic leaks close conservatively within 7–10 days; Spontaneous leaks need surgery more often (endoscopic repair); Untreated leaks risk ascending meningitis; Recalled: Causes: trauma (most), surgery (FESS, pituitary), spontaneous (obese women with raised ICP); Signs: unilateral clear watery drip, worse leaning forward, salty taste; Imaging: high-resolution CT, then MRI/CT cisternography; Conservative care: bed rest with head up, avoid nose-blowing and straining, lumbar drain; No routine prophylactic antibiotics; pneumococcal vaccination; Treat raised ICP (acetazolamide);",
age: "Adults (mostly); any age after trauma", specs: ["ent","nsurg"],
keywords: ["CSF rhinorrhoea","cerebrospinal fluid leak nose","clear watery nasal discharge unilateral","beta-2 transferrin","beta trace protein","skull base defect","traumatic CSF leak","spontaneous CSF leak obesity","endoscopic repair skull base","recurrent meningitis","halo sign","lumbar drain"],
related: ["headinjury-adult","maxillofacial-fractures","meningitis-adult","idiopathic-intracranial-hypertension","spontaneous-intracranial-hypotension","pituitary-disorders","rhinosinusitis-adult","nonallergic-rhinitis","allergic-rhinitis","ct-head-interpretation"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Persistent one-sided clear watery nasal drip after head injury, sinus or pituitary surgery — or spontaneously in an overweight woman with headaches — may be a CSF leak: collect fluid for beta-2 transferrin, image the skull base (high-resolution CT), keep the head up and avoid nose-blowing and straining, give pneumococcal vaccination, and refer to ENT/neurosurgery; most traumatic leaks close within 10 days, spontaneous ones usually need endoscopic repair and treatment of raised pressure.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Clue</h4><p>Clear unilateral drip.</p></div>
<div><h4>Test</h4><p>Beta-2 transferrin.</p></div>
<div><h4>Image</h4><p>HRCT skull base.</p></div>
<div><h4>Trauma</h4><p>Most close.</p></div>
<div><h4>Spontaneous</h4><p>Repair; ICP.</p></div>
<div><h4>Risk</h4><p>Meningitis.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, beta-2 transferrin is not available locally — send abroad or rely on clinical and imaging findings; neurosurgery and ENT at JDWNRH manage repairs ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Trauma causes ~80–90% (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Dural and bony defect (cribriform plate, ethmoid, sphenoid); raised ICP drives spontaneous leaks.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Antibiotic prophylaxis; timing of surgery.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Watery rhinorrhoea, postural, salty taste, headache, recurrent meningitis.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Allergic/vasomotor rhinitis, gustatory rhinitis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Beta-2 transferrin; HRCT; MRI cisternography; fundoscopy for papilloedema.</li></ul>
` },

{ id: "staging", title: "CSF leak tool", html: `
<p>Enter details: the tool suggests next steps.</p>
<div class="calc" data-calc="csfleakcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Conservative then repair.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("acetazolamide")} for raised ICP; stool softeners; pneumococcal vaccine; antibiotics only for meningitis.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children after trauma: same principles.</li><li>Post-surgery: early repair.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Leak day 12 after fracture", "Repair"],["Meningitis, recurrent", "Search for leak"],["Obese woman, spontaneous", "Repair + manage ICP"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Meningitis, pneumocephalus, brain abscess.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Watch for recurrence; weight loss if raised ICP.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Clear unilateral rhinorrhoea", [F.s("Beta-2 transferrin; HRCT"), F.a, F.d("Cause?"), F.b([["Trauma", F.e("Conservative 7–10 days")], ["Spontaneous/surgical", F.e("Endoscopic repair; ICP")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelled rhinitis", "Meningitis", "Unilateral = think CSF"],["Glucose test alone", "Unreliable", "Beta-2 transferrin"],["Ignoring raised ICP", "Repair fails", "Treat ICP"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Gold-standard test?", "Beta-2 transferrin.")}
${qa("Intern/MO", "Main risk?", "Meningitis.")}
${qa("Specialist", "Spontaneous leak link?", "Raised ICP, obesity.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">CSF rhinorrhoea review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4896656/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">CSF leak review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4154023/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Spontaneous recurrent CSF rhinorrhoea case (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC6420334/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Diagnosis, resolution", "<span class='warn'>Search summary</span>", "Reviews"],["Imaging, antibiotics", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "csfleakcalc"]], "qc")}
` }
]
});
