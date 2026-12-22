/* Grief, bereavement and prolonged grief disorder (adults) — NEW (batch N-143, 22 Dec 2026). Related: childhood-grief, depression-adult, adjustment-disorder, suicide-self-harm, palliative-care, last-days-of-life, stillbirth, ptsd-adult. Sources (search summaries): Eisma MC. Prolonged grief disorder in ICD-11 and DSM-5-TR: challenges and controversies (PMC10291380, 2023): ICD-11 ≥ 6 months (longer in some cultures), typological; DSM-5-TR ≥ 12 months adults (6 months children), algorithm; moderate overlap; prevalence 5–15% at 1 year in community bereaved; ICD-11 vs DSM-5-TR validity (PMC11308347). Treatment (grief-focused CBT) — not found in search, marked expert. Calculator: griefcheck. */
registerPage({
id: "grief-bereavement-adult",
title: "Grief, bereavement and prolonged grief disorder (adults)",
subtitle: "Grief is normal and usually eases over months; most bereaved people need compassion, information and practical support, not treatment. Prolonged grief disorder is intense, impairing yearning or preoccupation lasting at least 6 months (ICD-11) or 12 months (DSM-5-TR).",
age: "Adults", specs: ["psych","pall","medicine"],
keywords: ["grief","bereavement","prolonged grief disorder","complicated grief","mourning","loss of loved one"],
related:["depression-adult","adjustment-disorder","suicide-self-harm","palliative-care","stillbirth","ptsd-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Prolonged grief disorder needs persistent, impairing grief beyond 6 months (ICD-11) or 12 months (DSM-5-TR) and beyond cultural norms.${r(1)} About 5–15% of bereaved people meet criteria at one year.${r(1)}</p>
<div class="glance">
<div><h4>Normal</h4><p>Waves, easing.</p></div>
<div><h4>Support</h4><p>Most need only this.</p></div>
<div><h4>6 / 12 mo</h4><p>PGD timing.</p></div>
<div><h4>Culture</h4><p>Respect rituals.</p></div>
<div><h4>Suicide</h4><p>Ask.</p></div>
<div><h4>Therapy</h4><p>Grief-focused.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Buddhist rituals — the 49-day period (bardo), prayers, lamps and community gatherings — give structure and support to Bhutanese families after a death ${LB.loc()}. Ask about these and work with them rather than against them ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Normal grief", html: `
<p>Sadness, yearning, waves of pain triggered by reminders, sleep and appetite change, sometimes hearing or sensing the deceased — all can be normal, and intensity usually lessens over months ${LB.exp()}.</p>
` },

{ id: "patho", title: "Mechanism", html: `
<p>Attachment loss; risk of prolonged grief rises with sudden/violent death, death of a child, dependent relationship, poor support and prior mental illness ${LB.exp()}.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>ICD-11 (≥ 6 months, typological) and DSM-5-TR (≥ 12 months, symptom count) overlap only moderately;${r(1)} distinguishing PGD from normal grief remains a validity gap.${r(1)}</p>
` },

{ id: "presentation", title: "Features of prolonged grief", html: `
<ul><li>Persistent yearning or preoccupation with the deceased.</li><li>Intense emotional pain, difficulty accepting the death, feeling part of oneself died, numbness, loss of meaning, avoidance.</li><li>Significant impairment.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Feature", "Think of"], [["Pervasive low mood, worthlessness beyond loss", "Depression"],["Trauma images of the death, hyperarousal", "PTSD"],["Heavy drinking", "Alcohol misuse"],["Hearing voices beyond brief sensing", "Psychosis"]])}
` },

{ id: "invest", title: "Assessment", html: `
<ul><li>Time since death, nature of death, relationship, support, rituals.</li><li>Function, sleep, alcohol, suicide risk.</li><li>PHQ-9 for depression; grief questionnaire if available.</li></ul>
` },

{ id: "staging", title: "Screening tool", html: `
<p>Enter time and features: the tool separates expected grief from possible PGD (ICD-11/DSM-5-TR timing).</p>
<div class="calc" data-calc="griefcheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Normal grief: compassionate listening, information about the death, practical help, rituals, peer support; no routine counselling for all ${LB.exp()}.</li><li>Prolonged grief: grief-focused CBT/complicated grief therapy ${LB.exp()}.</li><li>Treat co-existing depression; manage suicide risk.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>No drug treats grief; antidepressants (${dr("fluoxetine")}) for co-existing depression ${LB.exp()}; avoid regular benzodiazepines.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Parents after stillbirth/child death: high risk — see stillbirth, childhood-grief.</li><li>Health workers: repeated losses, burnout (see health-worker-burnout).</li><li>Suicide bereavement: higher risk — proactive support.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Widow 2 months after death, crying daily, functioning", "Normal grief — support"],["Mother 18 months after son's death, can't work, wants to join him", "Suicide assessment; PGD — refer for therapy"],["Man drinking heavily since wife's death", "Alcohol intervention, grief support"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Depression, suicide, substance misuse, physical illness, family breakdown.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Offer contact at key times (49 days, anniversaries) ${LB.loc()}.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Bereaved person", [F.s("Listen; check rituals, support, safety"), F.a, F.d("Impairing beyond 6–12 months / suicidal?"), F.b([["Yes", F.e("Specialist: PGD, depression, risk")], ["No", F.e("Normal grief — support, review")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Medicating normal grief", "Harm", "Support"],["Ignoring culture/rituals", "Alienation", "Ask and respect"],["Missing suicide risk", "Death", "Ask directly"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "ICD-11 PGD timing?", "≥ 6 months.")}
${qa("Intern/MO", "DSM-5-TR timing (adults)?", "≥ 12 months.")}
${qa("Specialist", "Prevalence at 1 year?", "About 5–15% of bereaved in community.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Eisma MC. Prolonged grief disorder in ICD-11 and DSM-5-TR: challenges and controversies. 2023 (PMC10291380) (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10291380/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">ICD-11 and DSM-5-TR prolonged grief symptoms and quality of life: criterion validity (PMC11308347) (via search summary).</li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["ICD-11/DSM-5-TR reviews", "<span class='warn'>Search summary</span>", "Criteria"],["Treatment", "<span class='warn'>Expert</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "griefcheck"]], "qc")}
` }
]
});
