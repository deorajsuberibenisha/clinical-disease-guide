/* Stopping antidepressants: withdrawal (discontinuation) symptoms and tapering — NEW (batch N-262, 22 Dec 2026). Related: depression-adult, anxiety-adult, serotonin-syndrome, treatment-resistant-depression, polypharmacy-deprescribing, ppd-preg, ocd-adult, insomnia-adult, benzodiazepine-dependence, prescribing-pregnancy. Sources (search summaries): NICE news on NG222 (2022): stop antidepressants by reducing the dose in stages, speed and duration agreed with the patient, no one-size-fits-all; RCPsych statements (2019, 2023): withdrawal can be severe and long-lasting particularly after long-term use and rapid stopping; most do not need antidepressants beyond 6–12 months; taper at an individual pace. Symptom list, onset, distinguishing from relapse, hyperbolic tapering method and drug differences recalled (Horowitz & Taylor 2019; Maudsley Deprescribing Guidelines 2024), marked. Calculator: adtapercalc. */
registerPage({
id: "antidepressant-discontinuation",
title: "Stopping antidepressants: withdrawal (discontinuation) symptoms and tapering",
subtitle: "Withdrawal symptoms are common after stopping or reducing antidepressants, especially after more than a few weeks of use, with short half-life drugs (paroxetine, venlafaxine, duloxetine), and with abrupt stopping. They are usually mild and short (1–2 weeks), but can be severe and last months in some people. Symptoms (FINISH): Flu-like symptoms; Insomnia, vivid dreams; Nausea; Imbalance (dizziness, vertigo); Sensory disturbances (\"brain zaps\", paraesthesia); Hyperarousal (anxiety, irritability, agitation, low mood, crying); Onset is usually within 2–4 days (later with fluoxetine). Withdrawal versus relapse: withdrawal begins within days, has physical and sensory features, and resolves quickly if the dose is reinstated. Relapse starts weeks later, is gradual, and resembles the original illness. Stopping (NICE NG222, 2022): Decide together; continue at least 6 months after remission (longer, 2 years or more, if recurrent); Reduce the dose in stages; the speed is agreed with the patient and proportionate to the duration of treatment (weeks after short use, months after years). Smaller reductions towards the end (hyperbolic tapering: e.g. reduce by 25–50% of the current dose every 2–4 weeks, using liquid formulations or smaller tablets at low doses); Fluoxetine (long half-life) can often be stopped more quickly; switching to fluoxetine helps for hard-to-stop SSRIs (specialist approach); If symptoms are troublesome: return to the previous dose and taper more slowly; Monitor for relapse for several months; give a safety plan; MAOIs and TCAs also cause withdrawal (cholinergic rebound with TCAs). Neonatal adaptation syndrome occurs after third-trimester SSRI exposure.",
age: "Adults and adolescents", specs: ["psych","medicine"],
keywords: ["antidepressant discontinuation","antidepressant withdrawal symptoms","stopping SSRI","tapering antidepressants","hyperbolic tapering","brain zaps","FINISH mnemonic","paroxetine venlafaxine withdrawal","withdrawal vs relapse","NICE NG222 stopping antidepressants","fluoxetine switch taper","deprescribing antidepressants"],
related: ["depression-adult","anxiety-adult","treatment-resistant-depression","polypharmacy-deprescribing","ppd-preg","ocd-adult","insomnia-adult","benzodiazepine-dependence","prescribing-pregnancy"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Never stop antidepressants abruptly: taper in stages at a pace agreed with the patient, proportionate to treatment length, with smaller steps at low doses; withdrawal (days, physical/sensory "brain zaps", resolves with reinstatement) differs from relapse (weeks, original symptoms); paroxetine and venlafaxine are hardest, fluoxetine easiest.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Common</h4><p>Short half-life.</p></div>
<div><h4>Onset</h4><p>2–4 days.</p></div>
<div><h4>Key sign</h4><p>Brain zaps.</p></div>
<div><h4>Taper</h4><p>Hyperbolic.</p></div>
<div><h4>Hardest</h4><p>Paroxetine, venlafaxine.</p></div>
<div><h4>Easiest</h4><p>Fluoxetine.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Patients may stop antidepressants abruptly when supplies run out on remote postings — prescribe enough to cover travel, explain withdrawal symptoms, and use available tablet strengths (fluoxetine 20 mg, amitriptyline 10/25 mg) for gradual reduction ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Good tapering prevents distress and false "relapse" ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Neuroadaptation of serotonergic receptors; hyperbolic receptor occupancy curve.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Speed of taper; frequency of severe withdrawal.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>FINISH symptoms after dose reduction.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Relapse, serotonin syndrome (on increase), other illness.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical; none routine.</li></ul>
` },

{ id: "staging", title: "Antidepressant taper tool", html: `
<p>Enter drug and dose: the tool proposes a stepwise taper.</p>
<div class="calc" data-calc="adtapercalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Shared decision; staged reduction; reinstate if severe.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("fluoxetine")}; ${dr("venlafaxine")}; sertraline; citalopram; ${dr("amitriptyline")} (all tapered).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: avoid abrupt stopping; weigh relapse risk.</li><li>Older adults: slower tapers, falls risk from dizziness.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Brain zaps 3 days after stopping paroxetine", "Withdrawal — reinstate, slower taper"],["Low mood 8 weeks after stopping", "Probable relapse — review, restart"],["Unable to get below 37.5 mg venlafaxine", "Liquid/small steps or fluoxetine switch"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Severe prolonged withdrawal, misdiagnosed relapse, unnecessary long-term use.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review every 2–4 weeks during taper; relapse watch for months.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Wants to stop antidepressant", [F.s("Remission ≥ 6 months? Shared decision"), F.a, F.d("Symptoms on reduction?"), F.b([["Yes", F.e("Return to last dose, slower steps")], ["No", F.e("Continue taper, monitor relapse")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Stopping abruptly", "Withdrawal", "Taper"],["Equal-size steps", "Big final drops", "Hyperbolic steps"],["Calling withdrawal relapse", "Unneeded restart long-term", "Timing and features"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Mnemonic?", "FINISH.")}
${qa("Intern/MO", "Hardest SSRI to stop?", "Paroxetine.")}
${qa("Specialist", "Why hyperbolic taper?", "Receptor occupancy curve is hyperbolic.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NICE. Support for adults wanting to stop antidepressants (NG222, 2022) (via search summary). <a href="https://www.nice.org.uk/news/articles/adults-with-depression-who-want-to-quit-antidepressants-should-be-given-support" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-2">RCPsych comments on NICE antidepressant withdrawal guidance (2023) (via search summary). <a href="https://www.rcpsych.ac.uk/news-and-features/latest-news/detail/2023/01/17/rcpsych-comments-on-new-nice-guidance-regarding-patients-withdrawing-from-antidepressants" target="_blank" rel="noopener">RCPsych</a></li>
<li id="ref-3">Horowitz MA, Taylor D. Tapering of SSRI treatment (Lancet Psychiatry 2019) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/30850328/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Staged reduction, severity", "<span class='warn'>Search summary</span>", "NICE/RCPsych"],["Symptoms, taper method, drug differences", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "adtapercalc"]], "qc")}
` }
]
});
