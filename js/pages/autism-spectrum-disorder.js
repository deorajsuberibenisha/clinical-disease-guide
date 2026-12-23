/* Autism spectrum disorder — NEW (batch N-185, 22 Dec 2026). Related: adhd-autism-child, adhd, speech-language-delay, devdelay-child, learning-disorders, fragile-x-syndrome, epilepsy-child, sleep-problems-child, behaviour-problems-child, hearing-loss. Sources (search summaries): Hyman SL, et al. AAP clinical report: identification, evaluation and management of children with ASD (Pediatrics 2020;145:e20193447; UW PDF; AAFP summary 2020; URMC news): consolidated guidance; shared decision making; screening at 18 and 24 months in addition to surveillance (contrasting USPSTF insufficient evidence); M-CHAT for children up to 30 months; positive M-CHAT-R/F → 47% ASD risk, 95% any developmental disorder; early intervention even before formal diagnosis; caregiver strategies; ABA-based intervention improves cognition/language, more intense better. IACC strategic plan (M-CHAT less accurate in community; many missed &lt; 24 months); USC autism screening guide 2026. WHO prevalence ~1/100, WHO caregiver skills training, red flags (no babbling 12 mo, no words 16 mo, no 2-word phrases 24 mo, any regression), hearing test, genetic testing (CMA, fragile X), co-occurring conditions, risperidone/aripiprazole for irritability, melatonin for sleep, adults recalled, marked. Calculator: asdcheck. */
registerPage({
id: "autism-spectrum-disorder",
title: "Autism spectrum disorder",
subtitle: "Autism spectrum disorder is a lifelong neurodevelopmental condition with persistent differences in social communication and interaction, and restricted or repetitive behaviours, interests and sensory responses, starting in early childhood. It affects about 1 in 100 children worldwide. Signs often appear by 18–24 months: no pointing or showing, poor response to name, limited eye contact or shared attention, and language delay or regression. The AAP recommends surveillance plus M-CHAT-R/F screening at 18 and 24 months, and early intervention even before diagnosis. Evidence supports caregiver-mediated, developmental and behavioural approaches. Medicines treat associated problems only.",
age: "From 12–24 months; lifelong", specs: ["psych","paeds"],
keywords: ["autism spectrum disorder","ASD","autism","M-CHAT","social communication difficulties","repetitive behaviours","language regression","early intervention autism","applied behaviour analysis","caregiver skills training","sensory sensitivities","autism adults"],
related: ["adhd-autism-child","adhd","speech-language-delay","devdelay-child","learning-disorders","fragile-x-syndrome","epilepsy-child","sleep-problems-child","behaviour-problems-child","hearing-loss"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Screen with M-CHAT at 18 and 24 months (AAP);${r(1)} positive M-CHAT-R/F: 47% ASD, 95% any developmental disorder;${r(2)} start intervention before formal diagnosis.${r(3)}</p>
<div class="glance">
<div><h4>Social</h4><p>Pointing, name, eye contact.</p></div>
<div><h4>Behaviour</h4><p>Repetitive, sensory.</p></div>
<div><h4>Screen</h4><p>M-CHAT 18/24 mo.</p></div>
<div><h4>Check</h4><p>Hearing.</p></div>
<div><h4>Act</h4><p>Early intervention.</p></div>
<div><h4>Family</h4><p>Caregiver skills.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Ask about pointing, response to name and words at 18–24-month visits; refer concerns to JDWNRH paediatrics/child psychiatry and start home-based caregiver strategies without waiting ${LB.loc()}. Check hearing in every child with speech delay ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Global prevalence ~1%; male:female ~3–4:1; girls often diagnosed later ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Highly heritable, polygenic plus de novo variants; altered early brain connectivity; not caused by vaccines or parenting.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Universal screening (AAP) vs insufficient evidence (USPSTF); intervention models vary by resource.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Reduced joint attention, eye contact, gestures, social smiling; language delay/regression, echolalia; lining up toys, rigid routines, hand-flapping, intense interests; sensory over/under-sensitivity; feeding and sleep problems.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Hearing loss, global developmental delay/intellectual disability, language disorder, ADHD, anxiety, reactive attachment disorder, Rett syndrome (girls with regression), Landau–Kleffner.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>M-CHAT-R/F; developmental assessment; diagnosis by trained team (DSM-5/ICD-11).${r(1)}</li><li>Formal audiology; vision.</li><li>Genetic testing (chromosomal microarray, fragile X); EEG only if seizures/regression.</li></ul>
` },

{ id: "staging", title: "ASD screening tool", html: `
<p>Tick red flags: the tool suggests next steps.</p>
<div class="calc" data-calc="asdcheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Early intervention: caregiver-mediated naturalistic developmental behavioural interventions; speech and occupational therapy.${r(3)}</li><li>Education support; visual schedules; routine.</li><li>Treat co-occurring conditions: sleep (behavioural, melatonin), ADHD, anxiety, epilepsy, GI problems.</li><li>Severe irritability/aggression: risperidone or aripiprazole with monitoring.</li><li>Family support, respite, transition planning.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("risperidone")} (irritability only); melatonin (plain text) for sleep.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Girls/women: camouflaging, later diagnosis.</li><li>Adults: diagnosis can still help access support.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["2-year-old lost words he had", "Urgent assessment — hearing, ASD, neurological causes"],["Parent fears vaccines caused autism", "Explain evidence clearly and kindly"],["Severe head-banging", "Look for pain/medical cause; behavioural plan; consider medication"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Self-injury, epilepsy (~20–30%), anxiety, depression, social isolation, caregiver stress.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Developmental and school progress, co-occurring conditions, family wellbeing.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Concern at 18–24 months", [F.s("M-CHAT-R/F + hearing test"), F.a, F.d("Positive / red flags?"), F.b([["Yes", F.e("Start early intervention + refer for diagnostic assessment")], ["No", F.e("Continue surveillance")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["'Wait and see' with red flags", "Lost early window", "Refer + intervene"],["No hearing test", "Missed deafness", "Audiology"],["Regression ignored", "Missed neurological disease", "Urgent review"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Two core domains?", "Social communication; restricted/repetitive behaviours.")}
${qa("Intern/MO", "Screening tool and ages?", "M-CHAT-R/F at 18 and 24 months.")}
${qa("Specialist", "Drug for severe irritability?", "Risperidone or aripiprazole.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Hyman SL, et al. AAP clinical report on ASD 2020 (via search summary). <a href="https://depts.washington.edu/dbpeds/ID.Eval.Mgt.Children.ASD(AAP.2020).pdf" target="_blank" rel="noopener">AAP</a></li>
<li id="ref-2">AAFP. Autism spectrum disorder: updated AAP guidelines (via search summary). <a href="https://www.aafp.org/pubs/afp/issues/2020/1115/p629.html" target="_blank" rel="noopener">AAFP</a></li>
<li id="ref-3">URMC. New autism guidelines recommend early screening and treatment (via search summary). <a href="https://www.urmc.rochester.edu/news/story/new-autism-guidelines-recommend-early-screening-treatment-for-developmental-delays-before-official-diagnosis" target="_blank" rel="noopener">URMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Screening, M-CHAT predictive value, early intervention", "<span class='warn'>Search summary</span>", "AAP 2020"],["Red flags, genetics, medicines", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "asdcheck"]], "qc")}
` }
]
});
