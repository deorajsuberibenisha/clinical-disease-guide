/* Cerebral (cortical) visual impairment in children — NEW (batch N-305, 22 Dec 2026). Related: cerebral-palsy, preterm-child, hydrocephalus-child, low-vision, squint-amblyopia, refractive-error, adhd-autism-child, learning-disorders, developmental-epileptic-encephalopathies, down-child. Sources (search summaries): NIH CVI Workshop working definition (Ophthalmology 2024;131:1359 — brain-based visual processing problem not explained by ocular disease); UK consensus guide (Eye 2022, s41433-022-02261-6 — no agreed thresholds; 2 of 3 elements; commonest cause in developed nations; 20–90% in neurodevelopmental conditions); Sakki et al. systematic review (BJO 2018 — no international consensus); misdiagnosis with autism/dyslexia. Clinical features, element details, management recalled, marked. Calculator: cvicalc. */
registerPage({
id: "cerebral-visual-impairment",
title: "Cerebral (cortical) visual impairment in children",
subtitle: "Visual dysfunction from brain-based processing problems that cannot be explained by eye disease (via search summary; NIH CVI Workshop working definition, Ophthalmology 2024). It is the commonest cause of childhood visual impairment in high-income countries. It affects 20–90% of children with prematurity, cerebral palsy, HIE, hydrocephalus, meningitis or Down syndrome (via search summary). Features (recalled): Variable vision: worse when tired or in busy surroundings; Difficulty with clutter (crowding) and seeing moving vs static objects; Lower visual field impairment (tripping on steps); poor recognition of faces; Light gazing; colour preference; looking away while reaching; Eyes may look normal; Diagnosis (via search summary): no agreed thresholds yet. The UK consensus considers CVI when 2 of 3 elements are positive. Elements recalled: brain injury or neurological risk, visual function testing, and structured history or questionnaires of higher visual function. It is often misdiagnosed as autism, dyslexia or behaviour problems. Management (recalled): early recognition; formal eye examination to treat co-existing refractive error and strabismus; vision habilitation and educational adaptations (decluttered presentation, high contrast, consistent layouts, extra time); multidisciplinary therapy.",
age: "Children", specs: ["paeds","eye","neuro"],
keywords: ["cerebral visual impairment","cortical visual impairment child","brain-based visual impairment","NIH CVI working definition 2024","prematurity periventricular leukomalacia vision","cerebral palsy visual problems","hypoxic ischaemic encephalopathy vision","crowding clutter visual processing","lower visual field impairment","face recognition difficulty child","habilitation educational adaptations","misdiagnosis autism CVI"],
related: ["cerebral-palsy","preterm-child","hydrocephalus-child","low-vision","squint-amblyopia","refractive-error","adhd-autism-child","learning-disorders","developmental-epileptic-encephalopathies","down-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A child with prematurity, cerebral palsy, HIE or hydrocephalus whose vision seems variable — worse in clutter, when tired or for moving targets, with trouble recognising faces or seeing steps — despite normal-looking eyes may have cerebral visual impairment, the leading cause of childhood visual impairment in high-income countries; get a full eye examination, structured CVI history and visual function testing, and adapt home and classroom early.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Cause</h4><p>Brain, not eyes.</p></div>
<div><h4>Risk</h4><p>Preterm, CP, HIE.</p></div>
<div><h4>Clue</h4><p>Clutter, faces.</p></div>
<div><h4>Diagnosis</h4><p>2 of 3 elements.</p></div>
<div><h4>Mimics</h4><p>Autism, dyslexia.</p></div>
<div><h4>Help</h4><p>Adapt environment.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, children with cerebral palsy or prematurity seen at JDWNRH and regional hospitals should have vision assessed; teachers and parents can apply simple adaptations (less clutter, high contrast, extra time) through inclusive education programmes ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rising with neonatal survival ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Injury to geniculostriate pathways and dorsal/ventral visual streams.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Definition and diagnostic thresholds.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>As above; nystagmus/strabismus may co-exist.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Ocular visual impairment, autism, ADHD, delayed visual maturation.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Eye exam, refraction, acuity/contrast tests, structured CVI questionnaire, MRI brain.</li></ul>
` },

{ id: "staging", title: "CVI screening tool", html: `
<p>Tick features: the tool rates suspicion.</p>
<div class="calc" data-calc="cvicalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Habilitation and adaptations; treat ocular co-morbidity.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>None specific.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Profound CP: often severe CVI.</li><li>School-age: reading and navigation difficulty.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Ex-preterm child labelled clumsy/inattentive", "Assess for CVI"],["Normal eyes but no visual response", "CVI vs delayed visual maturation"],["Child misses steps", "Lower field impairment"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Learning difficulties, falls, social challenges.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Developmental and educational review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Child with neurological risk + visual concerns", [F.s("Full eye exam"), F.a, F.d("Ocular cause explains it?"), F.b([["No", F.e("CVI assessment; adaptations")], ["Yes", F.e("Treat ocular cause")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Normal eyes = normal vision", "Missed CVI", "Ask about function"],["Label as behaviour problem", "Wrong support", "Consider CVI"],["No refraction", "Missed glasses", "Refract"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest cause of childhood VI in rich countries?", "CVI.")}
${qa("Intern/MO", "Risk groups?", "Preterm, CP, HIE, hydrocephalus.")}
${qa("Specialist", "Typical difficulty?", "Crowding/clutter.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NIH CVI working definition (Ophthalmology 2024) (via search summary). <a href="https://www.nei.nih.gov/about/news-and-events/news/nih-led-scientific-team-defines-elements-brain-based-visual-impairment-children" target="_blank" rel="noopener">NEI</a></li>
<li id="ref-2">UK CVI consensus (Eye 2022) (via search summary). <a href="https://www.nature.com/articles/s41433-022-02261-6" target="_blank" rel="noopener">Eye</a></li>
<li id="ref-3">Sakki et al. CVI definitions review (via search summary). <a href="https://bjo.bmj.com/content/102/4/424.long" target="_blank" rel="noopener">BJO</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Definition, prevalence, diagnosis", "<span class='warn'>Search summary</span>", "NIH/UK"],["Features, management", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "cvicalc"]], "qc")}
` }
]
});
