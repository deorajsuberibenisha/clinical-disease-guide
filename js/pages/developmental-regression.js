/* Developmental regression in children: approach — NEW (batch N-354, 22 Dec 2026). Related: devdelay-child, autism-spectrum-disorder, developmental-epileptic-encephalopathies, lysosomal-storage-disorders, autoimmune-encephalitis, sspe, hearing-loss, thyroid-child, down-child, floppy-infant. Sources (search summaries): 2025 systematic review and meta-analysis of investigations in developmental regression (J Autism Dev Disord; d-nb.info — yields 68% with neurological symptoms, neurophysiology 13%, neuroimaging 6%; 15 studies, 596 children); Raising Children Network (Australia) developmental regression guides (definition vs delay; causes autism, childhood dementias/MPS, DEE/LKS, Down syndrome, Phelan-McDermid, Rett; tests EEG, MRI, blood, urine, saliva; specialist referral); Cambridge BJPsych Open case series late-onset regression (autoimmune encephalitis, neurometabolic, neurodegenerative; some unexplained). Extra differentials, sleep EEG, urgent referral triggers recalled, marked. Calculator: regresscalc. */
registerPage({
id: "developmental-regression",
title: "Developmental regression in children: approach",
subtitle: "Loss of previously acquired skills, as distinct from delay (via search summary). Causes (via search summary): Autism (regression typically at 15–24 months); Developmental and epileptic encephalopathies (Landau-Kleffner); Rett syndrome; Neurometabolic and neurodegenerative \"childhood dementias\" (MPS, leukodystrophies); Autoimmune encephalitis; Down syndrome regression; Work-up yield is highest with neurological signs: EEG, MRI, metabolic and genetic tests. Recalled: Also consider hearing loss, hypothyroidism, lead, B12 deficiency (infant of a vegan mother), SSPE, HIV encephalopathy, and psychosocial trauma; Sleep EEG for language regression; Urgent referral if there is motor regression, seizures or loss of vision;",
age: "Infants, children and adolescents", specs: ["paeds","neuro","psych"],
keywords: ["developmental regression","loss of skills","autism regression","Rett syndrome","Landau-Kleffner","epileptic encephalopathy","neurometabolic disorder","leukodystrophy","childhood dementia","autoimmune encephalitis child","sleep EEG","SSPE"],
related: ["devdelay-child","autism-spectrum-disorder","developmental-epileptic-encephalopathies","lysosomal-storage-disorders","autoimmune-encephalitis","sspe","hearing-loss","thyroid-child","down-child","floppy-infant"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Any loss of skills a child once had needs prompt assessment — unlike delay, regression points to an active process: check hearing and vision, thyroid, B12 and lead, ask about seizures and trauma, and refer urgently to paediatric neurology for EEG (including sleep EEG for language loss), MRI and metabolic/genetic tests, especially with motor loss, seizures, visual loss or abnormal examination; isolated language and social loss at 15–24 months most often reflects autism.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Regression</h4><p>Lost skills.</p></div>
<div><h4>Commonest</h4><p>Autism 15–24 mo.</p></div>
<div><h4>Check</h4><p>Hearing, TFT, B12.</p></div>
<div><h4>Urgent</h4><p>Motor, seizures.</p></div>
<div><h4>Tests</h4><p>EEG, MRI, metabolic.</p></div>
<div><h4>Later onset</h4><p>Encephalitis.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, EEG and MRI are available at JDWNRH; measles-related SSPE and nutritional B12 deficiency should be considered in regression ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Yield highest with neurological signs (via search summary) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Synaptic, epileptic, metabolic or immune disruption of developing brain.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Routine vs targeted testing.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Loss of words, social skills, hand use (Rett), walking; behaviour change.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Autism, DEE/LKS, Rett, metabolic/neurodegenerative, encephalitis, SSPE, deprivation/trauma.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Hearing, vision, TFT, B12, lead, ferritin; EEG (sleep); MRI; metabolic, genetic (microarray, panels).</li></ul>
` },

{ id: "staging", title: "Regression tool", html: `
<p>Enter details: the tool suggests urgency and pathway.</p>
<div class="calc" data-calc="regresscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Treat cause; therapies; family support.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Cause-specific (antiseizure drugs, immunotherapy, B12).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Adolescents: psychiatric illness, substance use, encephalitis.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Girl, hand-wringing, loss of hand use", "Rett — MECP2"],["Language loss + abnormal sleep EEG", "LKS/ESES"],["Subacute regression + psychiatric symptoms", "Autoimmune encephalitis"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Permanent disability if treatable cause missed.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Regular neurodevelopmental review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Loss of skills", [F.s("Hearing, vision, history"), F.a, F.d("Neuro signs/motor loss/seizures?"), F.b([["Yes", F.e("Urgent neurology — EEG, MRI, metabolic")], ["No", F.e("Autism pathway + EEG if language")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelling as delay", "Missed process", "Ask about lost skills"],["No hearing test", "Missed deafness", "Audiology"],["Waiting", "Lost treatment window", "Refer promptly"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Regression vs delay?", "Loss vs not gained.")}
${qa("Intern/MO", "Language loss test?", "Sleep EEG.")}
${qa("Specialist", "Highest-yield group?", "Neurological signs.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Investigation of developmental regression meta-analysis (via search summary). <a href="https://d-nb.info/1365109488/34" target="_blank" rel="noopener">JADD</a></li>
<li id="ref-2">Raising Children developmental regression (via search summary). <a href="https://raisingchildren.net.au/guides/a-z-health-reference/developmental-regression" target="_blank" rel="noopener">RCN</a></li>
<li id="ref-3">Late-onset regression case series (via search summary). <a href="https://www.cambridge.org/core/product/83F11D867B07F6CD857D8F1E2E0FF3C8/core-reader" target="_blank" rel="noopener">Cambridge</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Causes, yield", "<span class='warn'>Search summary</span>", "Meta-analysis"],["Extra differentials", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "regresscalc"]], "qc")}
` }
]
});
