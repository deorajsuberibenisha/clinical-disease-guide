/* Impulse control disorders (kleptomania, pyromania and drug-induced) — NEW (batch N-293, 22 Dec 2026). Related: intermittent-explosive-disorder, gambling-disorder, trichotillomania-excoriation, ocd-adult, adhd, personality-disorders, parkinsons-adult, substance-use-adult, bipolar-adult, frontotemporal-dementia. Sources: no search run this batch — recalled from DSM-5-TR (disruptive, impulse-control and conduct disorders), Grant JE et al. kleptomania naltrexone RCT (2009), Weintraub D et al. DOMINION study (2010; ICD 13.6% PD), Movement Disorder Society evidence review, marked. Calculator: icdcalc. */
registerPage({
id: "impulse-control-disorders",
title: "Impulse control disorders (kleptomania, pyromania and drug-induced)",
subtitle: "Recurrent failure to resist impulses, with rising tension before the act and relief or gratification afterwards (recalled; DSM-5 \"disruptive, impulse-control and conduct disorders\"; ICD-11). Kleptomania: stealing objects not needed for personal use or monetary value. It is rare (about 0.3–0.6%, recalled), more common in women, and associated with depression, anxiety, eating disorders and substance use. Shame is common; Pyromania: deliberate, purposeful fire-setting with fascination with fire, not for gain, revenge or as a political act. It is rare; most fire-setting is NOT pyromania (conduct disorder, antisocial personality, intellectual disability, psychosis, intoxication); Intermittent explosive disorder (separate chapter); Gambling and compulsive behaviours (separate chapter); Dopamine agonist–induced impulse control disorders (ICDs) occur in Parkinson's disease and restless legs, and also with prolactinoma treatment: pathological gambling, hypersexuality, compulsive shopping, binge eating and punding. They affect about 14% of people with PD on dopamine agonists (recalled; DOMINION study). Ask patients and partners routinely, and reduce or switch the agonist. Assessment: psychiatric comorbidity, substance use, suicide risk, legal issues, frontal lobe or neurological disease (FTD), medication review. Treatment (limited evidence, recalled): CBT (covert sensitisation, exposure and response prevention, relapse prevention); Naltrexone for kleptomania (small RCT); SSRIs for comorbidity; Fire safety education and multi-agency risk management for fire-setting (especially in youth); Treat comorbid ADHD, depression and substance use;",
age: "Adolescents and adults", specs: ["psych"],
keywords: ["impulse control disorders","kleptomania stealing urge","pyromania fire-setting","dopamine agonist impulse control disorder","Parkinson gambling hypersexuality shopping","punding","tension relief impulse","naltrexone kleptomania","CBT impulse control","juvenile fire-setting","frontotemporal dementia disinhibition","DSM-5 disruptive impulse-control"],
related: ["intermittent-explosive-disorder","gambling-disorder","trichotillomania-excoriation","ocd-adult","adhd","personality-disorders","parkinsons-adult","substance-use-adult","bipolar-adult","frontotemporal-dementia"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Irresistible urges to steal things not needed (kleptomania) or to set fires for fascination (pyromania) are rare impulse control disorders — rule out conduct, personality, psychotic, substance and frontal-lobe causes, always ask patients on dopamine agonists about gambling, shopping, sex and eating, and treat with CBT, naltrexone for kleptomania, agonist reduction for drug-induced ICDs and management of comorbidities.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Pattern</h4><p>Tension → relief.</p></div>
<div><h4>Kleptomania</h4><p>Unneeded items.</p></div>
<div><h4>Pyromania</h4><p>Fire fascination.</p></div>
<div><h4>PD drugs</h4><p>Ask partners.</p></div>
<div><h4>Therapy</h4><p>CBT.</p></div>
<div><h4>Drug</h4><p>Naltrexone.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, patients on pramipexole or ropinirole for Parkinson's disease should be asked about gambling (including archery betting and lotteries) and spending — dose reduction usually helps; stigma around stealing needs confidential, non-judgemental assessment ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare primary disorders; drug-induced forms are common ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Reward-system dysregulation (dopamine, opioid), reduced frontal inhibition.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Classification (OCD spectrum vs addiction).${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Urge, tension, act, relief, guilt.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Conduct disorder, ASPD, mania, psychosis, dementia, intoxication.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical; cognitive screen and imaging if new in older adult.</li></ul>
` },

{ id: "staging", title: "Impulse control screening tool", html: `
<p>Tick features: the tool suggests diagnosis and management.</p>
<div class="calc" data-calc="icdcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>CBT, naltrexone, agonist reduction, comorbidity care.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Naltrexone; ${dr("fluoxetine")}; reduce dopamine agonists (switch to levodopa).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children fire-setting: family, school, fire service programmes.</li><li>Older adults with new ICD: FTD, drugs.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["PD patient lost savings gambling", "Reduce agonist; financial safeguards"],["Repeated shoplifting with shame", "Kleptomania — CBT, naltrexone"],["Teen setting fires", "Risk assessment; conduct vs pyromania; fire education"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Legal problems, debt, relationship breakdown, injury.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Regular review; relapse prevention.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Impulsive harmful behaviour", [F.s("Medication review"), F.a, F.d("Dopamine agonist?"), F.b([["Yes", F.e("Reduce/switch agonist")], ["No", F.e("Psychiatric assessment, CBT")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not asking PD patients", "Ruin", "Ask partner"],["Labelling all fire-setting pyromania", "Missed conduct/psychosis", "Full assessment"],["Moral judgement", "Disengagement", "Non-judgemental"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Kleptomania key feature?", "Stealing unneeded items, tension-relief.")}
${qa("Intern/MO", "PD drug causing ICD?", "Dopamine agonists.")}
${qa("Specialist", "Drug evidence for kleptomania?", "Naltrexone.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">APA. DSM-5-TR (recalled, not searched). <a href="https://www.psychiatry.org/" target="_blank" rel="noopener">APA</a></li>
<li id="ref-2">Grant JE et al. Naltrexone for kleptomania (2009) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">Weintraub D et al. DOMINION study (2010) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/20457959/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["All content", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "icdcalc"]], "qc")}
` }
]
});
