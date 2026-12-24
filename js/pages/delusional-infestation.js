/* Delusional infestation (delusional parasitosis) — NEW (batch N-316, 22 Dec 2026). Related: scabies-adult, trichotillomania-excoriation, psychosis-adult, generalised-pruritus, schizophrenia, delirium-adult, dementia-adult, vitamin-b12-deficiency, thyroid-adult, lichen-simplex-chronicus. Sources (search summaries): Delusions of parasitosis review and clinical pathway (eScholarship qt1fh739nx — antipsychotics mainstay despite limited evidence; risperidone/olanzapine; drug history and examination; secondary causes substance use, medications, psychiatric, infections; no RCTs); systematic review (PMC10334903 — no single agent superior); atypical antipsychotics (PubMed 14971869); JMIR Dermatology 2022. Demographics, specimen sign, specific secondary causes, rapport approach recalled, marked. Calculator: dicalc. */
registerPage({
id: "delusional-infestation",
title: "Delusional infestation (delusional parasitosis)",
subtitle: "A fixed false belief of being infested by parasites, insects or inanimate material (\"fibres\", Morgellons) despite no evidence, usually in middle-aged or older women (recalled). Patients often bring \"specimens\" (skin, lint, debris) and present to dermatology rather than psychiatry. Types (via search summary): Primary: delusional disorder, somatic type; Secondary: substance use (cocaine, amphetamines), medications (dopaminergic drugs for Parkinson's, recalled), other psychiatric illness, infections; recalled also B12 deficiency, hypothyroidism, renal/liver disease, dementia; Management (via search summary): screen for secondary causes (drug and illicit substance history, examination). Antipsychotics are the mainstay despite limited evidence; no agent is clearly superior. Risperidone and olanzapine are most reported; pimozide is no longer clearly preferred. Recalled: Build rapport without confronting or colluding; Examine the specimens and skin; Treat secondary excoriations or infection; Present the antipsychotic as treating the \"crawling/itch\" symptoms; Joint dermatology–psychiatry clinics work best; Shared delusion (folie à deux) is possible;",
age: "Adults (often women 50+)", specs: ["derm","psych"],
keywords: ["delusional infestation","delusional parasitosis","belief of insects in skin","specimen sign matchbox","Morgellons fibres","excoriations formication","risperidone delusional parasitosis","olanzapine skin delusion","amphetamine cocaine formication","psychodermatology clinic","folie a deux infestation","rule out scabies"],
related: ["scabies-adult","trichotillomania-excoriation","psychosis-adult","generalised-pruritus","schizophrenia","delirium-adult","dementia-adult","vitamin-b12-deficiency","thyroid-adult","lichen-simplex-chronicus"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A patient convinced they are infested — bringing bags of "specimens", with excoriations but no parasites found — has delusional infestation: exclude real infestation (scabies, lice) and secondary causes (stimulants, dopaminergic drugs, B12, thyroid, dementia), build rapport without confrontation, treat skin damage, and offer a low-dose atypical antipsychotic (risperidone or olanzapine), ideally in a joint psychodermatology clinic.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Belief</h4><p>Fixed infestation.</p></div>
<div><h4>Clue</h4><p>Specimens.</p></div>
<div><h4>Exclude</h4><p>Scabies, drugs.</p></div>
<div><h4>Approach</h4><p>Rapport.</p></div>
<div><h4>Rx</h4><p>Atypical antipsychotic.</p></div>
<div><h4>Best</h4><p>Joint clinic.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, examine for scabies first (very common); psychiatry at JDWNRH can co-manage; risperidone and olanzapine are available ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Uncommon; patients rarely accept psychiatric referral ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Dopaminergic dysregulation; striatal dopamine transporter dysfunction (recalled).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Choice of antipsychotic.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Crawling/biting sensations, excoriations, ulcers, specimens, extreme cleaning measures.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Scabies, lice, bed bugs, formication from drugs/withdrawal, OCD, tactile hallucinosis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Skin exam, specimen microscopy, FBC, U&E, LFT, TFT, B12, glucose, urine drug screen, cognitive screen.</li></ul>
` },

{ id: "staging", title: "DI tool", html: `
<p>Enter findings: the tool guides approach.</p>
<div class="calc" data-calc="dicalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Rapport, exclude causes, antipsychotic.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("risperidone")}; ${dr("olanzapine")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Elderly: low doses; QT and falls.</li><li>Parkinson's: review dopaminergic drugs.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Patient angry at 'it's in your head'", "Acknowledge suffering; focus on symptoms"],["Family also believes", "Shared delusion — treat primary"],["Amphetamine use", "Substance treatment"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Skin ulcers, infection, self-harm with chemicals, social isolation.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Regular joint review; adherence.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Belief of skin infestation", [F.s("Exam + specimens; exclude scabies"), F.a, F.d("Secondary cause?"), F.b([["Yes", F.e("Treat cause (drugs, B12, thyroid)")], ["No", F.e("Primary: rapport + antipsychotic")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Dismissing patient", "Lost to care", "Rapport"],["Repeated antiparasitics", "Reinforces belief", "Confirm negative"],["Missing stimulant use", "Wrong diagnosis", "Drug screen"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classic sign?", "Specimen (matchbox) sign.")}
${qa("Intern/MO", "Exclude first?", "Real infestation (scabies).")}
${qa("Specialist", "Treatment?", "Atypical antipsychotic.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Delusions of parasitosis clinical pathway (via search summary). <a href="https://escholarship.org/uc/item/1fh739nx" target="_blank" rel="noopener">eScholarship</a></li>
<li id="ref-2">Antipsychotics in delusional infestation review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10334903/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Atypical antipsychotics in DP (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/14971869/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Antipsychotics, secondary causes", "<span class='warn'>Search summary</span>", "Reviews"],["Approach, demographics", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "dicalc"]], "qc")}
` }
]
});
