/* Persistent postural-perceptual dizziness (PPPD) — NEW (batch N-214, 22 Dec 2026). Related: vertigo-adult, vestibular-neuritis, functional-neurological-disorder, anxiety-adult, headache-adult, sports-concussion, depression-adult, older-people-health, hearing-loss, syncope-adult. Sources (search summaries): PPPD reviews and Bárány consensus (PMC9249299; Staab JP, et al. J Vestib Res VES-170622 (2017) consensus document; StatPearls NBK578198 and point-of-care 131323; PMC8487433 table; PubMed 29036855; BMJ Pract Neurol 18/1/5; Wikipedia; PMC9107510 table; CORE): five criteria, symptoms most days ≥ 3 months, exacerbated by upright posture, movement and complex visual stimuli; precipitated by vestibular or other events; may coexist with other conditions; imaging usually normal; inclusive criteria not exclusion; multimodal treatment — CBT, vestibular rehabilitation, serotonergic medication; medication partial relief; explanation with written information important. Prevalence, mechanism, avoiding sedatives, SSRI dosing approach recalled, marked. Calculator: pppdcalc. */
registerPage({
id: "pppd",
title: "Persistent postural-perceptual dizziness (PPPD)",
subtitle: "PPPD is the commonest cause of chronic dizziness in middle age and is a functional vestibular disorder defined by the Bárány Society (2017). It requires one or more of dizziness, unsteadiness or non-spinning vertigo on most days for at least 3 months. Symptoms are worse with upright posture, active or passive movement, and complex or moving visual stimuli (supermarkets, scrolling screens, traffic). It is usually triggered by an event that disrupted balance: vestibular neuritis, BPPV, vestibular migraine, concussion, a panic attack or a medical illness. Symptoms cause distress or impairment and are not better explained by another disorder, though PPPD often coexists with other vestibular disease or anxiety. Mechanism: maladaptive persistence of high-threat postural control strategies and a shift to visual dependence. Diagnosis is positive and clinical (the criteria are inclusive, not by exclusion). Examination and investigations are usually normal or show only the resolved trigger. Treat any active coexisting conditions (BPPV, migraine). Management: a clear explanation that the symptoms are real and the cause is a \"software, not hardware\" problem, with written information. Customised vestibular rehabilitation (habituation, gradual visual desensitisation), CBT, and serotonergic medication (SSRI or SNRI, started low because these patients are sensitive to side effects) given for months. Avoid long-term vestibular sedatives (prochlorperazine, cinnarizine, betahistine), which hinder compensation.",
age: "Adults", specs: ["neuro","ent","psych"],
keywords: ["PPPD","persistent postural perceptual dizziness","chronic dizziness","functional dizziness","phobic postural vertigo","chronic subjective dizziness","visual vertigo","Barany criteria PPPD","vestibular rehabilitation","dizziness anxiety","supermarket dizziness","space motion discomfort"],
related: ["vertigo-adult","vestibular-neuritis","anxiety-adult","headache-adult","sports-concussion","depression-adult","older-people-health","hearing-loss","syncope-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Bárány criteria: dizziness/unsteadiness most days ≥ 3 months, worse upright, with movement and visual motion; positive diagnosis; explanation + vestibular rehab + CBT ± SSRI/SNRI.${r(1,2)}</p>
<div class="glance">
<div><h4>Duration</h4><p>≥ 3 months.</p></div>
<div><h4>Worse</h4><p>Upright, visual motion.</p></div>
<div><h4>Trigger</h4><p>Neuritis, BPPV, panic.</p></div>
<div><h4>Exam</h4><p>Normal.</p></div>
<div><h4>Treat</h4><p>Rehab, CBT, SSRI.</p></div>
<div><h4>Avoid</h4><p>Sedatives.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Physiotherapists at district hospitals can deliver home-based vestibular habituation exercises; avoid long courses of prochlorperazine or betahistine for chronic dizziness ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>PPPD is common in specialist dizziness clinics ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Persisting stiffened posture, hypervigilance and visual dependence after an acute vestibular event.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Medication evidence modest.${r(2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Rocking/swaying sensation, worse in shops, crowds, screens; better lying down or distracted.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Vestibular migraine, bilateral vestibulopathy, BPPV, Ménière's, cerebellar disease, orthostatic hypotension, medication effects.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Full neuro-otological exam, Dix–Hallpike, head impulse, orthostatic BP.</li><li>Imaging only if red flags.</li></ul>
` },

{ id: "staging", title: "PPPD tool", html: `
<p>Tick features: the tool checks Bárány criteria.</p>
<div class="calc" data-calc="pppdcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Explain diagnosis positively, written information.${r(2)}</li><li>Vestibular rehabilitation with habituation.</li><li>CBT; SSRI/SNRI low and slow.</li><li>Treat coexisting BPPV/migraine/anxiety.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("venlafaxine")}; ${dr("amitriptyline")}; sertraline, citalopram (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Older adults: falls risk — balance training.</li><li>Post-concussion: graded return.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Normal MRI, still dizzy 1 year", "PPPD criteria — rehab"],["Positive Dix–Hallpike plus PPPD", "Treat BPPV first"],["Intolerant of SSRI", "Lower dose, liquid, CBT"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Avoidance, disability, anxiety/depression, falls fear.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review 8–12 weeks; continue medication 6–12 months if effective.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Chronic dizziness ≥ 3 months", [F.s("Exam, exclude active disease"), F.a, F.d("Bárány PPPD criteria?"), F.b([["Yes", F.e("Explain, rehab, CBT, SSRI")], ["No", F.e("Other vestibular diagnosis")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Diagnosis of exclusion only", "Endless tests", "Positive criteria"],["Long-term betahistine/prochlorperazine", "Impairs compensation", "Stop"],["Saying it's all anxiety", "Disengagement", "Explain mechanism"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Minimum duration?", "3 months.")}
${qa("Intern/MO", "Typical provokers?", "Upright posture, movement, busy visual scenes.")}
${qa("Specialist", "Core treatments?", "Vestibular rehab, CBT, SSRI/SNRI.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Staab JP, et al. Diagnostic criteria for PPPD: Bárány Society consensus (J Vestib Res 2017) (via search summary). <a href="https://journals.sagepub.com/doi/10.3233/VES-170622" target="_blank" rel="noopener">J Vestib Res</a></li>
<li id="ref-2">PPPD review (BMJ Practical Neurology) (via search summary). <a href="https://pn.bmj.com/content/18/1/5.full" target="_blank" rel="noopener">BMJ</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Criteria, inclusive diagnosis, multimodal treatment", "<span class='warn'>Search summary</span>", "Bárány/reviews"],["Mechanism, sedatives, dosing", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "pppdcalc"]], "qc")}
` }
]
});
