/* Dyssynergic defecation (pelvic floor dyssynergia) — NEW (batch N-349, 22 Dec 2026). Related: constipation-adult, constipation-child, rectal-prolapse, solitary-rectal-ulcer, ibs-adult, faecal-incontinence, belching-disorders, haemorrhoids-adult, anal-fissure, child-abuse. Sources (search summaries): Dyssynergic defecation comprehensive review (PMC10152153 — anorectal manometry, BET, defecography; Rome IV 2 abnormal tests; biofeedback first-line); PMC10542660 (ACG-based BET upper limit 1 min, ~88% sensitivity/specificity); Wald A et al. ACG Clinical Guidelines: Management of Benign Anorectal Disorders (Am J Gastroenterol 2021; doi 10.14309/ajg.0000000000001507 — stool form first, testing, biofeedback, repeat, surgery only with structural abnormality); PMC4930297, PMC9691522, PubMed 36730549. Symptoms, DRE signs, adjuncts, abuse history recalled, marked. Calculator: ddcalc. */
registerPage({
id: "dyssynergic-defecation",
title: "Dyssynergic defecation (pelvic floor dyssynergia)",
subtitle: "Impaired coordination of abdominal and pelvic floor muscles during defecation that causes straining, incomplete evacuation and laxative-refractory constipation (via search summary). Via search summary: Diagnose with anorectal manometry plus balloon expulsion (normal under 1 minute) or defecography; Rome IV needs 2 abnormal tests; ACG 2021 pathway: normalise stool form, then test, then biofeedback (first line, effective and safe); surgery only for structural defects; Recalled: Clues: prolonged straining, digital evacuation or splinting, sense of blockage; Digital rectal exam: paradoxical anal contraction or poor descent on bearing down; Fibre, laxatives and toilet posture (footstool) as adjuncts; Commoner in women; history of abuse is relevant;",
age: "Adults (women > men); also children", specs: ["gi","surg"],
keywords: ["dyssynergic defecation","pelvic floor dyssynergia","anismus","obstructed defecation","anorectal manometry","balloon expulsion test","biofeedback therapy","digital evacuation","chronic constipation refractory","defecography","straining","ACG anorectal guideline"],
related: ["constipation-adult","constipation-child","rectal-prolapse","solitary-rectal-ulcer","ibs-adult","faecal-incontinence","belching-disorders","haemorrhoids-adult","anal-fissure","child-abuse"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Chronic constipation with heavy straining, a feeling of blockage, or needing fingers to help empty — despite laxatives — suggests dyssynergic defecation: do a digital rectal exam while the patient bears down (paradoxical squeeze, poor push), normalise stool consistency, then confirm with anorectal manometry and a balloon expulsion test, and refer for biofeedback therapy, which is the first-line and most effective treatment.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Clue</h4><p>Straining, blockage.</p></div>
<div><h4>Exam</h4><p>DRE bear-down.</p></div>
<div><h4>Test</h4><p>Manometry + BET.</p></div>
<div><h4>BET</h4><p>&lt;1 minute normal.</p></div>
<div><h4>Treat</h4><p>Biofeedback.</p></div>
<div><h4>Surgery</h4><p>Rarely.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, anorectal manometry is not widely available; a careful DRE with bear-down, footstool posture and physiotherapy-guided pelvic floor retraining are practical first steps ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Up to half of refractory constipation (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Paradoxical anal sphincter/puborectalis contraction or inadequate propulsion.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Which tests needed.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Straining, incomplete evacuation, digitation, hard or soft stools hard to pass.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Slow-transit constipation, rectocele, intussusception, IBS-C, hypothyroidism, medication.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>DRE; TSH, calcium; manometry, BET; defecography.</li></ul>
` },

{ id: "staging", title: "Dyssynergia tool", html: `
<p>Enter details: the tool suggests next step.</p>
<div class="calc" data-calc="ddcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Stool normalisation; biofeedback.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("lactulose")} or macrogol to soften stools; avoid long-term stimulant overuse.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: toilet training and behavioural programmes.</li><li>History of sexual abuse: trauma-informed care.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Large rectocele on defecography", "Surgical opinion"],["Biofeedback failed", "Repeat biofeedback"],["Alarm symptoms", "Colonoscopy"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Rectal prolapse, solitary rectal ulcer, haemorrhoids, fissure.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>After 4–6 biofeedback sessions.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Laxative-refractory constipation", [F.s("DRE bear-down; alarm features"), F.a, F.d("Dyssynergia suspected?"), F.b([["Yes", F.e("Manometry + BET → biofeedback")], ["No", F.e("Transit study")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Escalating laxatives only", "Failure", "Test for dyssynergia"],["No DRE", "Missed clues", "Always examine"],["Early surgery", "Poor results", "Biofeedback first"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Key exam?", "DRE with bear-down.")}
${qa("Intern/MO", "BET normal?", "Under 1 minute.")}
${qa("Specialist", "First-line treatment?", "Biofeedback.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Dyssynergic defecation review (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10152153/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Anorectal testing review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10542660/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">ACG benign anorectal disorders slides (via search summary). <a href="https://med.aws.emory.edu/departments/medicine/_documents/tran-acg-anorectal-disorders.pdf" target="_blank" rel="noopener">Emory</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Tests, biofeedback", "<span class='warn'>Search summary</span>", "ACG/reviews"],["DRE, adjuncts", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "ddcalc"]], "qc")}
` }
]
});
