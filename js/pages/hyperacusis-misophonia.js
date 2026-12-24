/* Hyperacusis and misophonia — NEW (batch N-292, 22 Dec 2026). Related: tinnitus, hearing-loss, noise-induced-hearing-loss, autism-spectrum-disorder, anxiety-adult, williams-syndrome, meniere-disease, bells-palsy-adult, ocd-adult, headinjury-adult. Sources: no search run this batch — recalled from British Society of Audiology Practice Guidance: Tinnitus and Hyperacusis in children and adults, Jager I et al. (Amsterdam misophonia criteria, CBT trial 2020), Aazh H reviews, Swedish Hyperacusis literature, marked. Calculator: soundtolcalc. */
registerPage({
id: "hyperacusis-misophonia",
title: "Hyperacusis and misophonia",
subtitle: "Decreased sound tolerance (recalled; British Society of Audiology practice guidance 2019–2021). Types: Hyperacusis: everyday sounds are perceived as uncomfortably or painfully loud. Pain hyperacusis can occur; Misophonia: strong negative emotion (anger, disgust) triggered by specific, often human-made, sounds (chewing, breathing, tapping), regardless of loudness; Phonophobia: fear of sounds; Associations: Hyperacusis: tinnitus (common), noise exposure, migraine, head injury, Bell's palsy (stapedius loss), Ménière's, Lyme disease, autism, Williams syndrome, anxiety and depression, PTSD, superior canal dehiscence; Misophonia: anxiety, OCD, autism, ADHD; Assessment: otoscopy and audiometry (often normal hearing); uncomfortable loudness levels (ULLs); questionnaires (Hyperacusis Questionnaire; Misophonia Questionnaire or Amsterdam scale); psychological screen; facial nerve and neurological exam. Refer to ENT if there are unilateral or red-flag features. Management: Education. Avoid over-protection with earplugs in everyday environments, which worsens sensitivity; use protection only in genuinely loud settings; Sound therapy (sound generators, enriched sound environment); CBT, which has the best evidence for both conditions; Tinnitus retraining therapy approaches; Treat associated conditions (anxiety, migraine, autism support); Misophonia: CBT, coping strategies, background noise or masking, and environmental adjustments at school or work;",
age: "All ages (children with autism; adults with tinnitus)", specs: ["ent","psych"],
keywords: ["hyperacusis sound sensitivity","misophonia trigger sounds chewing","decreased sound tolerance","phonophobia","uncomfortable loudness levels","tinnitus with hyperacusis","over-protection earplugs worsens","sound therapy generators","CBT misophonia hyperacusis","autism sound sensitivity","Bell's palsy stapedius hyperacusis","tinnitus retraining therapy"],
related: ["tinnitus","hearing-loss","noise-induced-hearing-loss","autism-spectrum-disorder","anxiety-adult","williams-syndrome","meniere-disease","bells-palsy-adult","ocd-adult","headinjury-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Everyday sounds that hurt or feel too loud (hyperacusis) or specific sounds like chewing that provoke rage or disgust (misophonia) are disorders of sound tolerance — examine and test hearing, screen for tinnitus, migraine, facial palsy, autism and anxiety, avoid habitual earplug use, and use sound therapy and CBT.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Hyperacusis</h4><p>Too loud.</p></div>
<div><h4>Misophonia</h4><p>Trigger sounds.</p></div>
<div><h4>Test</h4><p>Audiogram, ULLs.</p></div>
<div><h4>Avoid</h4><p>Constant earplugs.</p></div>
<div><h4>Treat</h4><p>Sound therapy, CBT.</p></div>
<div><h4>Links</h4><p>Tinnitus, autism.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Audiology services in Bhutan are available at JDWNRH and some regional hospitals — explain the condition, avoid over-use of ear protection, and use school-based adjustments for children with autism and sound sensitivity ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common but under-recognised ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Central auditory gain increase (hyperacusis); limbic/autonomic conditioned response (misophonia).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Misophonia as a distinct disorder.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Discomfort, pain, avoidance, emotional reactions, social withdrawal.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Recruitment in cochlear hearing loss, superior canal dehiscence, anxiety disorders.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Otoscopy, audiometry, ULLs, questionnaires.</li></ul>
` },

{ id: "staging", title: "Sound tolerance tool", html: `
<p>Tick features: the tool classifies and advises.</p>
<div class="calc" data-calc="soundtolcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Education, sound therapy, CBT.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No specific drugs; treat comorbid anxiety/migraine.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Autism: sensory plan, ear defenders only for specific situations.</li><li>Musicians: hearing conservation.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Wears earplugs all day", "Graded reduction, sound therapy"],["Rage at family chewing", "Misophonia CBT, coping strategies"],["New unilateral hyperacusis after facial palsy", "Stapedius involvement; reassure, review"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Isolation, depression, school/work avoidance.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Audiology review 3 months.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Sound intolerance", [F.s("Loudness or specific triggers?"), F.a, F.d("Loudness?"), F.b([["Yes", F.e("Hyperacusis — sound therapy, CBT")], ["No", F.e("Misophonia — CBT, coping")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Recommending constant earplugs", "Worsens", "Situational only"],["Dismissing misophonia", "Distress", "Validate"],["No hearing test", "Missed pathology", "Audiogram"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Define misophonia?", "Strong emotional reaction to specific sounds.")}
${qa("Intern/MO", "Why avoid earplugs?", "Increases auditory gain.")}
${qa("Specialist", "Best-evidence therapy?", "CBT.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">British Society of Audiology. Tinnitus and hyperacusis guidance (recalled, not searched). <a href="https://www.thebsa.org.uk/" target="_blank" rel="noopener">BSA</a></li>
<li id="ref-2">Jager I et al. Misophonia CBT trial (2020) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">Aazh H. Hyperacusis reviews (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["All content", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "soundtolcalc"]], "qc")}
` }
]
});
