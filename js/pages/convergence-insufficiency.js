/* Convergence insufficiency — NEW (batch N-305, 22 Dec 2026). Related: squint-amblyopia, refractive-error, headache-child, sports-concussion, learning-disorders, adhd, low-vision, visual-field-defects, headache-adult, cerebral-visual-impairment. Sources (search summaries): CITT Investigator Group. RCT of treatments for symptomatic CI in children (Arch Ophthalmol 2008, PubMed 18852411 — 221 children 9–17 y; office-based vergence/accommodative therapy effective; CISS primary outcome; NPC, PFV secondary); review (~75% success; only treatment better than placebo); base-in prism not better than placebo (PMC2782898); CITT-ART (324 children 9–14 y, 16 weeks). Prevalence, diagnostic thresholds, CISS cut-off, pencil push-ups, concussion link recalled, marked. Calculator: cicalc. */
registerPage({
id: "convergence-insufficiency",
title: "Convergence insufficiency",
subtitle: "A common binocular vision disorder (recalled about 2–8% of school-age children; also after concussion). Diagnosis (recalled): Receded near point of convergence (NPC beyond 6 cm); Exophoria greater at near than distance; Reduced positive fusional vergence at near; Symptoms: eye strain, headaches, blurred or double vision with reading, words moving, loss of concentration. Measured with the CISS questionnaire (score 16 or more in children is symptomatic; recalled). Treatment (via search summary; CITT trials): Office-based vergence and accommodative therapy with home reinforcement (12–16 weeks) is the effective treatment, with about 75% success. It was the only option to outperform placebo; Base-in prism reading glasses were no better than placebo; Home-based pencil push-ups are less effective (recalled); Recalled: correct refractive error; check accommodation; screen after concussion; exclude neurological causes if acquired with other signs.",
age: "School-age children, adolescents, adults", specs: ["eye","paeds"],
keywords: ["convergence insufficiency","near point of convergence receded","exophoria at near","eye strain reading headaches child","double vision reading","CITT trial vergence therapy","office-based vision therapy","base-in prism glasses placebo","pencil push-ups","CISS symptom survey","concussion convergence insufficiency","binocular vision disorder"],
related: ["squint-amblyopia","refractive-error","headache-child","sports-concussion","learning-disorders","adhd","low-vision","visual-field-defects","headache-adult","cerebral-visual-impairment"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A child or student with eye strain, headaches, blur or double vision when reading, and a near point of convergence beyond 6 cm has convergence insufficiency — correct any refractive error, then refer for office-based vergence/accommodative therapy (about 75% success in the CITT trials); base-in prism glasses work no better than placebo, and screen after concussion.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Common</h4><p>2–8% kids.</p></div>
<div><h4>Sign</h4><p>NPC &gt; 6 cm.</p></div>
<div><h4>Symptoms</h4><p>Reading strain.</p></div>
<div><h4>Best</h4><p>Office therapy.</p></div>
<div><h4>Prism</h4><p>= placebo.</p></div>
<div><h4>After</h4><p>Concussion.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, school eye screening can include near point of convergence; vision therapy is limited — optometrists at JDWNRH and regional hospitals can teach structured home exercises when office therapy is unavailable ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common, treatable ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Inadequate fusional convergence for near tasks.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Home vs office therapy.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Asthenopia, headache, diplopia, avoidance of reading.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Uncorrected refractive error, accommodative insufficiency, ADHD, dyslexia, CN III palsy, myasthenia.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>NPC, cover test, fusional vergence, refraction, accommodation, CISS.</li></ul>
` },

{ id: "staging", title: "CI tool", html: `
<p>Enter measurements: the tool assesses CI.</p>
<div class="calc" data-calc="cicalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Vergence therapy; correct refraction.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>None.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Post-concussion: common, may need therapy.</li><li>Adults: computer work symptoms.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Child avoids reading, NPC 12 cm", "Office-based therapy"],["Parent asks for prism glasses", "Explain no better than placebo"],["Sudden CI with ptosis", "Neurology — exclude CN III/myasthenia"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Reading avoidance, academic impact.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Reassess after 12–16 weeks.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Reading-related eye strain", [F.s("Refraction, NPC, cover test"), F.a, F.d("NPC > 6 cm + near exophoria?"), F.b([["Yes", F.e("Convergence insufficiency — therapy")], ["No", F.e("Other causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelling as ADHD/dyslexia only", "Missed CI", "Check NPC"],["Prism glasses", "Ineffective", "Therapy"],["Skipping refraction", "Missed cause", "Refract"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Key sign?", "Receded near point of convergence.")}
${qa("Intern/MO", "Effective treatment?", "Office-based vergence therapy.")}
${qa("Specialist", "Trial?", "CITT.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">CITT. RCT of treatments for symptomatic CI (2008) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/18852411/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Base-in prism trial (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC2782898/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">CITT-ART (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9798873/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Treatment evidence", "<span class='warn'>Search summary</span>", "CITT"],["Prevalence, thresholds", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "cicalc"]], "qc")}
` }
]
});
