/* Adhesive arachnoiditis (chronic spinal arachnoiditis) — NEW (batch N-333, 22 Dec 2026). Related: chronic-pain, neuropathic-pain, lumbar-spinal-stenosis, sciatica-radiculopathy, cauda-equina-syndrome, lumbar-puncture, meningitis-adult, sah-adult, tb-meningitis, spasticity-management. Sources (search summaries): StatPearls arachnoiditis (NBK555973 — surgery commonest; infection, intrathecal steroids/anaesthetics, trauma, SAH, ionic contrast; 6–16% postoperative; prognosis variable; interprofessional care); Eisenberg et al review (PMC6357879); Ross et al AJNR 1987 (three MRI patterns: central clumping, empty sac, soft-tissue mass; MR 11/12); LESI case series (PMC9524710); Esses & Morley Can J Neurol Sci (treatment often fails). Symptoms, pain management, avoiding repeat surgery, TB relevance recalled, marked. Calculator: arachcalc. */
registerPage({
id: "adhesive-arachnoiditis",
title: "Adhesive arachnoiditis (chronic spinal arachnoiditis)",
subtitle: "Chronic inflammation and fibrosis of the arachnoid causing nerve roots to clump and adhere (via search summary). Causes (via search summary): Spinal surgery (commonest; persistent symptoms in 6–16% of post-operative patients); Infection (meningitis, TB), subarachnoid haemorrhage, trauma; Intrathecal agents: oil or ionic myelographic contrast, steroids, anaesthetics; epidural injections; Imaging (via search summary): MRI or CT myelography shows central clumping, peripheral adhesion (\"empty sac\") or a soft-tissue mass. Prognosis (via search summary): variable; treatment often fails to reverse it. Recalled: Burning back and leg pain, paraesthesia, cramps; sphincter and sexual dysfunction; Management is multidisciplinary pain care: neuropathic agents, physiotherapy, psychology, spinal cord stimulation; Repeat surgery is usually unhelpful; avoid further intrathecal procedures; TB arachnoiditis is relevant in endemic areas;",
age: "Adults (after spinal procedures)", specs: ["neuro","nsurg","rehab"],
keywords: ["adhesive arachnoiditis","clumped nerve roots MRI","empty thecal sac","failed back surgery syndrome","burning leg pain after spinal surgery","myelography contrast arachnoiditis","epidural injection complication","tuberculous arachnoiditis","neuropathic pain spine","spinal cord stimulation","chronic back pain multidisciplinary","intrathecal injection complication"],
related: ["chronic-pain","neuropathic-pain","lumbar-spinal-stenosis","sciatica-radiculopathy","cauda-equina-syndrome","lumbar-puncture","meningitis-adult","sah-adult","tb-meningitis","spasticity-management"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Constant burning back and leg pain, paraesthesia and bladder symptoms that develop after spinal surgery, epidural or intrathecal procedures, meningitis (including TB) or subarachnoid haemorrhage may be adhesive arachnoiditis: confirm on MRI (clumped roots or "empty sac"), avoid further spinal procedures, and manage with multidisciplinary neuropathic pain care.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Cause</h4><p>Spinal surgery.</p></div>
<div><h4>Pain</h4><p>Burning, legs.</p></div>
<div><h4>MRI</h4><p>Clumped roots.</p></div>
<div><h4>Sign</h4><p>Empty sac.</p></div>
<div><h4>Treat</h4><p>Pain programme.</p></div>
<div><h4>Avoid</h4><p>More surgery.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, TB meningitis is an important cause; MRI at JDWNRH; pain services and physiotherapy at referral hospitals ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Uncommon; underdiagnosed among failed back surgery cases (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Arachnoid inflammation → fibrin exudate → collagen scarring → root adhesion and ischaemia.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Role of epidural steroid injections.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Burning pain, paraesthesia, cramps, weakness, bladder/bowel/sexual dysfunction.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Recurrent disc, stenosis, cauda equina, tumour, CRPS.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>MRI lumbar spine with contrast; CT myelography if MRI contraindicated; nerve studies.</li></ul>
` },

{ id: "staging", title: "Arachnoiditis tool", html: `
<p>Enter details: the tool assesses likelihood.</p>
<div class="calc" data-calc="arachcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Multidisciplinary pain care.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("gabapentin")}; ${dr("amitriptyline")}; ${dr("baclofen")} for spasms; avoid escalating opioids.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Post-TB meningitis: complete ATT, rehabilitation.</li><li>New sphincter loss: urgent MRI (cauda equina).</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Burning pain after 3 spinal operations", "MRI; pain programme"],["Request for further surgery", "Surgery rarely helps"],["Acute urinary retention", "Cauda equina pathway"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Chronic pain, disability, depression, syringomyelia.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Pain clinic, physiotherapy, psychology.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Burning back/leg pain after spinal procedure", [F.s("MRI with contrast"), F.a, F.d("Clumped roots/empty sac?"), F.b([["Yes", F.e("Arachnoiditis: pain programme")], ["No", F.e("Other cause")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Repeat surgery", "Worsening", "MDT review"],["Opioid escalation", "Dependence", "Neuropathic agents"],["Ignoring sphincters", "Missed cauda equina", "Ask"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest cause?", "Spinal surgery.")}
${qa("Intern/MO", "MRI signs?", "Clumping, empty sac.")}
${qa("Specialist", "Main treatment approach?", "Multidisciplinary pain management.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">StatPearls arachnoiditis (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK555973/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">Arachnoiditis review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6357879/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">MRI of lumbar arachnoiditis (via search summary). <a href="https://www.ajnr.org/content/ajnr/8/5/885.full-text.pdf" target="_blank" rel="noopener">AJNR</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Causes, imaging", "<span class='warn'>Search summary</span>", "Reviews"],["Management", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "arachcalc"]], "qc")}
` }
]
});
