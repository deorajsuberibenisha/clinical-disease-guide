/* Dissociative disorders (amnesia and identity disorder) — NEW (batch N-293, 22 Dec 2026). Related: depersonalisation-derealisation, functional-neurological-disorder, ptsd-adult, personality-disorders, transient-global-amnesia, factitious-disorder, epilepsy-adult, substance-use-adult, psychosis-adult, somatic-symptom-adult. Sources (search summaries): ISSTD Guidelines for treating DID in adults, third revision (2011); PMC10950423 2024 review (DID ~1% of adults; empirically supported therapies developing; phase-oriented three-stage model most cited); expert survey (36 experts, staged treatment); van der Hart (4–21% dissociative disorders in inpatients, DSM-IV). DSM-5 descriptions, exclusions and medications recalled, marked. Calculator: dissocalc. */
registerPage({
id: "dissociative-disorders",
title: "Dissociative disorders (amnesia and identity disorder)",
subtitle: "Disruption of the normal integration of consciousness, memory, identity, emotion, perception and behaviour, usually related to trauma. Dissociative amnesia: inability to recall important autobiographical information, usually traumatic, beyond ordinary forgetting. It may include dissociative fugue (purposeful travel or bewildered wandering); Dissociative identity disorder (DID): two or more distinct personality states, with recurrent gaps in memory. DID affects about 1% of adults (via search summary); Depersonalisation/derealisation disorder (separate chapter); Other specified and unspecified forms; dissociative (functional) seizures are classified with functional neurological disorder; Dissociative disorders are found in about 4–21% of psychiatric inpatients (older DSM-IV data, via search summary). Strong links with childhood abuse, PTSD, depression, self-harm and substance use (recalled). Exclude: Organic amnesia: transient global amnesia, epilepsy, head injury, alcohol blackouts, Wernicke–Korsakoff, delirium, dementia; Malingering or factitious disorder; Psychosis: voices in DID are often experienced as internal and the person keeps insight (recalled); Treatment: Phase-oriented psychotherapy, the standard of care (ISSTD 2011, via search summary): (1) safety, stabilisation and symptom reduction; (2) trauma memory processing; (3) integration and rehabilitation; Evidence is still developing; Medication only for comorbidity (SSRIs for depression or PTSD; prazosin for nightmares, recalled); Assess suicide risk and safeguarding; avoid iatrogenic suggestion;",
age: "Adolescents and adults", specs: ["psych"],
keywords: ["dissociative disorders","dissociative amnesia","dissociative fugue","dissociative identity disorder DID","trauma childhood abuse dissociation","phase-oriented treatment ISSTD","stabilisation trauma processing integration","memory gaps lost time","organic amnesia transient global amnesia exclusion","functional seizures dissociation","PTSD dissociative subtype","suicide self-harm dissociation"],
related: ["depersonalisation-derealisation","functional-neurological-disorder","ptsd-adult","personality-disorders","transient-global-amnesia","factitious-disorder","epilepsy-adult","substance-use-adult","psychosis-adult","somatic-symptom-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Memory gaps for personal information, lost time, finding oneself somewhere without knowing how, or distinct identity states after trauma suggest a dissociative disorder — first exclude organic amnesia (TGA, seizures, head injury, alcohol, Wernicke's), then assess safety and comorbid PTSD, depression and self-harm, and refer for phase-oriented trauma psychotherapy (stabilise, process, integrate).${r(1,2,3)}</p>
<div class="glance">
<div><h4>Core</h4><p>Memory/identity gaps.</p></div>
<div><h4>Cause</h4><p>Trauma.</p></div>
<div><h4>Exclude</h4><p>Organic amnesia.</p></div>
<div><h4>Risk</h4><p>Self-harm.</p></div>
<div><h4>Therapy</h4><p>Phase-oriented.</p></div>
<div><h4>Drugs</h4><p>Comorbidity only.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, dissociative states may be interpreted through spiritual frameworks — respect cultural explanations while assessing for trauma, organic causes and safety, and refer to the JDWNRH psychiatry service for psychotherapy ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Under-recognised, often misdiagnosed ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Trauma-related failure of integration as a defensive response.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>DID validity debates; evidence base limited.${r(2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Amnesia, lost time, identity alteration, depersonalisation, voices.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>TGA, epilepsy, head injury, substance blackouts, psychosis, bipolar, BPD, malingering.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Neurological exam; EEG/MRI if organic suspicion; drug/alcohol screen; DES screening questionnaire.</li></ul>
` },

{ id: "staging", title: "Dissociation screening tool", html: `
<p>Tick features: the tool suggests next steps.</p>
<div class="calc" data-calc="dissocalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Phase-oriented psychotherapy, safety.${r(1,2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("fluoxetine")} for comorbid depression/PTSD; prazosin for nightmares.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Adolescents: safeguarding.</li><li>Refugees, conflict survivors: trauma services.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Found wandering, no memory of identity", "Exclude organic causes; then dissociative fugue"],["Self-harm with amnesia for it", "Risk assessment; trauma-focused care"],["Hears voices inside head, insight kept", "Consider DID vs psychosis"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Suicide, self-harm, revictimisation, functional impairment.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Long-term psychotherapy.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Amnesia / lost time", [F.s("Organic screen"), F.a, F.d("Organic cause?"), F.b([["Yes", F.e("Treat cause")], ["No", F.e("Dissociative assessment, trauma therapy")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelling psychosis", "Wrong treatment", "Ask about internal voices, insight"],["Missing TGA/seizure", "Organic missed", "Screen"],["Premature trauma processing", "Destabilisation", "Stabilise first"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Core feature of DID?", "Distinct identity states with amnesia.")}
${qa("Intern/MO", "First step in amnesia?", "Exclude organic causes.")}
${qa("Specialist", "Treatment model?", "Phase-oriented (stabilise, process, integrate).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ISSTD. Guidelines for treating DID in adults (2011) (via search summary). <a href="https://www.isst-d.org/adult-treatment-guidelines/" target="_blank" rel="noopener">ISSTD</a></li>
<li id="ref-2">DID review (2024) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10950423/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Brand BL et al. Expert treatment survey (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3402145/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Prevalence, treatment model", "<span class='warn'>Search summary</span>", "ISSTD, reviews"],["DSM-5 detail, drugs", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "dissocalc"]], "qc")}
` }
]
});
