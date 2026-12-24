/* Back pain in children and adolescents — NEW (batch N-355, 22 Dec 2026). Related: spondylolisthesis, spondylodiscitis, scoliosis, lbp-adult, jia-child, bonejoint-child, spinal-cord-tumours, acute-lymphoblastic-leukaemia, limping-child, acute-pain-child. Sources (search summaries): AAFP Back pain in children and adolescents (2020; p19 — urgent evaluation table; discitis refuses to walk; heel/toe walk; spondylolysis extension pain, single-leg hyperextension; Scheuermann rigid, end-of-day pain; radiographs first; MRI for refractory); AAFP Evaluation of back pain in children (2007; p1669 — further evaluation for abnormal findings, constant, night, radicular pain; night pain tumour/infection; minor cases conservative without imaging); PMC10693848 (2023 review — spondylolysis and Scheuermann common causes); PMC8870422 (red flags largely expert-derived); Cleveland Clinic (emergency red flags). Young age flag, bloods, leukaemia, conservative care recalled, marked. Calculator: bpchildcalc. */
registerPage({
id: "back-pain-child",
title: "Back pain in children and adolescents",
subtitle: "Common in adolescents and usually mechanical or muscular (via search summary). Specific causes: Spondylolysis or spondylolisthesis (pain on extension; single-leg hyperextension test); Scheuermann kyphosis (rigid, pain worse at the end of the day); Discitis (refuses to walk); Tumour or infection (night pain, fever, weight loss); Assess further for: Abnormal examination, constant pain, night pain, radicular pain; Emergency: leg weakness, bladder or bowel loss; Imaging: X-ray first; MRI for red flags. Recalled: Young age (under 4–5 years) is a red flag; Check FBC, ESR or CRP for systemic features; Leukaemia can present with bone or back pain; Manage mechanical pain with activity, physiotherapy and core strengthening;",
age: "Children and adolescents", specs: ["paeds","ortho"],
keywords: ["back pain child","adolescent back pain","spondylolysis","spondylolisthesis","Scheuermann kyphosis","discitis child","red flags back pain child","night pain","spinal tumour child","single-leg hyperextension test","leukaemia bone pain","physiotherapy core"],
related: ["spondylolisthesis","spondylodiscitis","scoliosis","lbp-adult","jia-child","bonejoint-child","spinal-cord-tumours","acute-lymphoblastic-leukaemia","limping-child","acute-pain-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Most back pain in teenagers is mechanical and settles with activity and physiotherapy, but investigate if the child is young (under about 5), has constant or night pain, fever or weight loss, radiating pain, neurological signs, bladder or bowel symptoms, or a stiff or deformed spine: start with X-rays and blood tests (FBC, CRP/ESR), go to MRI for red flags, and remember spondylolysis in athletes with pain on extension and Scheuermann kyphosis in a rigid rounded back.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Usual</h4><p>Mechanical.</p></div>
<div><h4>Red flags</h4><p>Night, fever.</p></div>
<div><h4>Young</h4><p>&lt;5 years.</p></div>
<div><h4>Athlete</h4><p>Spondylolysis.</p></div>
<div><h4>Rigid hump</h4><p>Scheuermann.</p></div>
<div><h4>Image</h4><p>X-ray → MRI.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, heavy school bags and carrying loads on the back are common contributors; spinal TB must be considered in a child with persistent back pain and constitutional symptoms ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Prevalence rises with age into adolescence (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Muscle strain, pars stress fracture, vertebral endplate disorder, infection, tumour.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Red flag lists largely expert-based.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Location, timing, relation to sport, neurological findings, deformity.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Mechanical, spondylolysis, Scheuermann, disc herniation, discitis, TB, tumour, leukaemia, JIA/ERA, psychosocial.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>X-ray; FBC, CRP/ESR; MRI if red flags; bone scan/SPECT selectively.</li></ul>
` },

{ id: "staging", title: "Back pain tool", html: `
<p>Enter details: the tool suggests urgency.</p>
<div class="calc" data-calc="bpchildcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Activity, physiotherapy; treat specific causes.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("paracetamol")} or ${dr("ibuprofen")} short term.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Gymnasts, cricket bowlers, dancers: spondylolysis.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Leg weakness, bladder change", "Emergency MRI"],["Night pain relieved by NSAID", "Osteoid osteoma"],["Fever, refuses to walk", "Discitis — MRI, bloods"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Chronic pain, missed serious pathology.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>4–6 weeks; earlier if worse.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Child with back pain", [F.s("History, exam, red flags"), F.a, F.d("Any red flag?"), F.b([["Yes", F.e("X-ray, bloods, MRI")], ["No", F.e("Physiotherapy, review 4–6 weeks")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Dismissing young child's pain", "Missed tumour/infection", "Investigate"],["No neuro exam", "Missed cord", "Examine"],["Missing leukaemia", "Delay", "FBC"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Night pain suggests?", "Tumour or infection.")}
${qa("Intern/MO", "Extension pain in athlete?", "Spondylolysis.")}
${qa("Specialist", "First imaging?", "Radiographs.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">AAFP back pain in children 2020 (via search summary). <a href="https://www.aafp.org/pubs/afp/issues/2020/0701/p19.html" target="_blank" rel="noopener">AAFP</a></li>
<li id="ref-2">AAFP evaluation of back pain in children 2007 (via search summary). <a href="https://www.aafp.org/pubs/afp/issues/2007/1201/p1669.html" target="_blank" rel="noopener">AAFP</a></li>
<li id="ref-3">Paediatric back pain review 2023 (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10693848/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Red flags, causes", "<span class='warn'>Search summary</span>", "AAFP"],["Age flag, bloods", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "bpchildcalc"]], "qc")}
` }
]
});
