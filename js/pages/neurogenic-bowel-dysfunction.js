/* Neurogenic bowel dysfunction (NBD) — NEW (batch N-323, 22 Dec 2026). Related: sci-rehab, spinal-injury-adult, constipation-adult, faecal-incontinence, ms-adult, neural-tube-defects, headache-adult, pressure-ulcer, stroke-rehab, urinary-incontinence-adult. Sources (search summaries): Consortium for Spinal Cord Medicine 2021 CPG Management of NBD in adults after SCI (summarised — programme, TAI, surgical options); NBD in SCI and MS review (J Clin Med 2023;12:6971; UCL — reflexive vs areflexive by conus level; simplified treatment pyramid); German-speaking SCI NBD guideline 2022 (Spinal Cord, s41393-022-00786-x); TAI review (PubMed 20142830); PMC8948006, PMC8152174. Programme specifics, stool consistency targets, autonomic dysreflexia, ACE/colostomy recalled, marked. Calculator: nbdcalc. */
registerPage({
id: "neurogenic-bowel-dysfunction",
title: "Neurogenic bowel dysfunction (NBD)",
subtitle: "Constipation and/or faecal incontinence from spinal cord injury, multiple sclerosis, spina bifida, stroke or cauda equina lesions (via search summary for SCI/MS). Pattern (via search summary): Reflexic (upper motor neuron, above the conus): tight sphincter, reflex emptying with stimulation; Areflexic (lower motor neuron, conus or cauda equina): flaccid sphincter, leakage; Management (via search summary; Consortium for Spinal Cord Medicine 2021, treatment pyramid): Structured bowel programme first; Transanal irrigation if insufficient; Surgery (e.g. antegrade continence enema, colostomy) for non-responders; Recalled: Reflexic: daily or alternate-day programme at the same time after a meal (gastrocolic reflex); suppository or digital rectal stimulation; aim for formed stool; Areflexic: daily or twice-daily manual evacuation; firmer stool; Fibre, fluids, oral laxatives as needed; Watch for autonomic dysreflexia during bowel care in injuries at T6 or above;",
age: "Adults and children with neurological disease", specs: ["rehab","gi","neuro"],
keywords: ["neurogenic bowel dysfunction","spinal cord injury bowel programme","reflexic areflexic bowel","digital rectal stimulation","manual evacuation","transanal irrigation","faecal incontinence spinal","multiple sclerosis constipation","spina bifida bowel management","autonomic dysreflexia bowel care","antegrade continence enema","colostomy spinal cord injury"],
related: ["sci-rehab","spinal-injury-adult","constipation-adult","faecal-incontinence","ms-adult","neural-tube-defects","headache-adult","pressure-ulcer","stroke-rehab","urinary-incontinence-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">People with spinal cord injury, MS or spina bifida need a planned bowel programme matched to their lesion — reflexic (above the conus): regular post-meal emptying with suppository or digital stimulation and soft-formed stool; areflexic (conus/cauda): daily manual evacuation with firmer stool — escalating to transanal irrigation and then surgery (ACE, colostomy), while watching for autonomic dysreflexia during bowel care.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Reflexic</h4><p>UMN, stimulate.</p></div>
<div><h4>Areflexic</h4><p>LMN, manual.</p></div>
<div><h4>Timing</h4><p>After meal.</p></div>
<div><h4>Escalate</h4><p>Irrigation.</p></div>
<div><h4>Surgery</h4><p>ACE/stoma.</p></div>
<div><h4>Danger</h4><p>Dysreflexia.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, bowel programmes can be taught at JDWNRH rehab and continued at home with family; irrigation systems may need sourcing abroad ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Major cause of reduced quality of life after SCI ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Loss of supraspinal control (UMN) or sacral reflex arc (LMN).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Order of escalation; MS-specific evidence.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Constipation, prolonged evacuation, incontinence, bloating.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Faecal impaction with overflow, drug-induced constipation, colorectal pathology.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Neurological level, rectal exam, abdominal X-ray if impaction, NBD score.</li></ul>
` },

{ id: "staging", title: "NBD tool", html: `
<p>Enter details: the tool suggests a programme.</p>
<div class="calc" data-calc="nbdcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Programme → TAI → surgery.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("senna")}; ${dr("lactulose")}; bisacodyl/glycerin suppository; macrogol.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children with spina bifida: early continence programme.</li><li>T6 or above: dysreflexia plan (sit up, stop stimulus, nifedipine/GTN).</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Headache, BP 190 during bowel care (T4 SCI)", "Autonomic dysreflexia — stop, sit up, treat"],["Bowel care > 60 min daily", "Transanal irrigation"],["Failed TAI", "ACE or colostomy"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Impaction, haemorrhoids, pressure ulcers, dysreflexia, social isolation.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Annual bowel review; NBD score.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Neurological bowel problem", [F.s("Determine lesion level"), F.a, F.d("Reflexic?"), F.b([["Yes", F.e("Stimulation programme")], ["No", F.e("Manual evacuation")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Random bowel timing", "Accidents", "Fixed routine"],["Loose stool in areflexic bowel", "Incontinence", "Firmer stool"],["Ignoring dysreflexia", "Stroke risk", "Educate"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "UMN bowel type?", "Reflexic.")}
${qa("Intern/MO", "LMN method?", "Manual evacuation.")}
${qa("Specialist", "Next step after programme fails?", "Transanal irrigation.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NBD in SCI and MS review (via search summary). <a href="https://www.mdpi.com/2077-0383/12/22/6971/htm" target="_blank" rel="noopener">J Clin Med</a></li>
<li id="ref-2">SCI NBD guideline (via search summary). <a href="https://nature.com/articles/s41393-022-00786-x.pdf" target="_blank" rel="noopener">Spinal Cord</a></li>
<li id="ref-3">Transanal irrigation review (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/20142830/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Classification, escalation", "<span class='warn'>Search summary</span>", "Guidelines"],["Programme details", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "nbdcalc"]], "qc")}
` }
]
});
