/* Lumbar spine MRI report interpretation — NEW (batch N-358, 22 Dec 2026). Related: lbp-adult, sciatica-radiculopathy, lumbar-spinal-stenosis, cauda-equina-syndrome, spondylolisthesis, spondylodiscitis, cord-compression-adult, osteoporotic-vertebral-fracture, mri-safety, skeletal-xray-interpretation. Sources (search summaries): Brinjikji W et al. Systematic literature review of imaging features of spinal degeneration in asymptomatic populations (AJNR 2015;36:811 — 33 studies, 3110 people; disc bulge 30→84%, degeneration 37→96%, protrusion 29→43%, annular fissure 19→29% from age 20 to 80; interpret in clinical context); Brinjikji 2015 meta-analysis (AJNR 36:2394 — disc bulge more prevalent in symptomatic ≤ 50 y, OR 7.54); RACGP response to RANZCR report guideline consultation (reporting context). Imaging indications, significant findings, Modic, labelling recalled, marked. Calculator: lmricalc. */
registerPage({
id: "lumbar-mri-interpretation",
title: "Lumbar spine MRI report interpretation",
subtitle: "Degenerative findings are common in people without back pain (Brinjikji 2015, via search summary): Disc bulge: 30% at age 20, 84% at age 80; Disc degeneration: 37% at age 20, 96% at age 80; Protrusion: 29% to 43%; Annular fissure: 19% to 29%; Interpret findings only in the clinical context. Recalled: Image only for red flags, progressive deficit, or radiculopathy after 6 weeks in a surgical candidate; Findings that matter: nerve root compression matching symptoms; severe central stenosis; cauda equina compression; infection; tumour; fracture; Modic changes and facet arthropathy are of uncertain significance; Labelling can worsen outcomes; explain incidental findings;",
age: "Adults", specs: ["ortho","neuro","nsurg","rehab"],
keywords: ["lumbar MRI","MRI report back pain","disc bulge","disc protrusion","disc degeneration","annular fissure","nerve root compression","spinal stenosis MRI","Modic changes","incidental findings","imaging low back pain","red flags imaging"],
related: ["lbp-adult","sciatica-radiculopathy","lumbar-spinal-stenosis","cauda-equina-syndrome","spondylolisthesis","spondylodiscitis","cord-compression-adult","osteoporotic-vertebral-fracture","mri-safety","skeletal-xray-interpretation"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Most findings on a lumbar MRI report — disc degeneration, bulges, protrusions, annular fissures, facet arthropathy — are common in people of the same age without pain (a disc bulge in about a third of 20-year-olds and most 80-year-olds), so act only on findings that match the clinical picture: nerve root compression at the level and side of radicular symptoms, severe stenosis with claudication, cauda equina compression, infection, tumour or fracture; explain incidental findings carefully to avoid fear and over-treatment.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Common</h4><p>Bulges, degeneration.</p></div>
<div><h4>Age 20</h4><p>~30% bulge.</p></div>
<div><h4>Matters</h4><p>Matching root.</p></div>
<div><h4>Urgent</h4><p>Cauda equina.</p></div>
<div><h4>Serious</h4><p>Infection, tumour.</p></div>
<div><h4>Words</h4><p>Avoid alarm.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, MRI is available at JDWNRH with waiting lists; reserve it for red flags or surgical candidates, and reassure patients that "degeneration" is usually normal ageing ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Over-imaging increases surgery without better outcomes (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Age-related disc dehydration and annular change.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Significance of Modic changes.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Correlate dermatome, myotome, reflexes with level.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Hip pathology, peripheral neuropathy, vascular claudication.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>MRI with gadolinium for infection/tumour; CT if MRI contraindicated.</li></ul>
` },

{ id: "staging", title: "MRI report tool", html: `
<p>Enter findings and symptoms: the tool flags significance.</p>
<div class="calc" data-calc="lmricalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Treat the patient, not the image.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("paracetamol")}/${dr("ibuprofen")}; ${dr("gabapentin")} has limited evidence for sciatica.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Cancer history: metastases on MRI change management.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Saddle anaesthesia + compression", "Emergency surgery"],["Large disc, no matching symptoms", "Incidental — reassure"],["Endplate oedema + fever", "Discitis work-up"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Labelling, unnecessary surgery.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Clinical, not repeat MRI.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Lumbar MRI report", [F.s("Red flag findings?"), F.a, F.d("Matches symptoms?"), F.b([["Yes", F.e("Act: referral as indicated")], ["No", F.e("Incidental — reassure, rehab")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Reading report to patient verbatim", "Fear", "Explain normality"],["Imaging early non-specific pain", "Over-treatment", "Follow guidelines"],["Missing level mismatch", "Wrong surgery", "Correlate"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Disc bulge at 20?", "About 30%.")}
${qa("Intern/MO", "When significant?", "Matches symptoms.")}
${qa("Specialist", "Emergency finding?", "Cauda equina compression.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Brinjikji 2015 asymptomatic degeneration review (via search summary). <a href="https://www.ajnr.org/content/36/4/811" target="_blank" rel="noopener">AJNR</a></li>
<li id="ref-2">Brinjikji 2015 symptomatic vs asymptomatic (via search summary). <a href="https://www.ajnr.org/content/36/12/2394" target="_blank" rel="noopener">AJNR</a></li>
<li id="ref-3">PMC version (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4464797/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Prevalence data", "<span class='warn'>Search summary</span>", "Brinjikji"],["Significant findings", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "lmricalc"]], "qc")}
` }
]
});
