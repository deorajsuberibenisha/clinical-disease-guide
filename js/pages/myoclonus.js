/* Myoclonus — NEW (batch N-376, 22 Dec 2026). Related: juvenile-myoclonic-epilepsy, epilepsy-adult, post-cardiac-arrest-care, hepatic-encephalopathy, ckd-adult, serotonin-syndrome, prion-disease, opioid-overdose, hyponatraemia-adult, tic-disorders. Sources (search summaries): MSD/Merck Manual Myoclonus (causes — hypoxia, drugs, metabolic; treat cause; valproate/levetiracetam/clonazepam; elderly dosing; tolerance); Caviness reviews PMC3036960, PMC5575623 (physiological classification guides treatment; Lance–Adams; botulinum toxin; limited RCTs). Drug and metabolic list, asterixis, epileptic and degenerative causes, post-arrest myoclonus recalled, marked. Calculator: myoccalc. */
registerPage({
id: "myoclonus",
title: "Myoclonus",
subtitle: "Classify by source (cortical, subcortical, spinal, peripheral) because it guides treatment; commonest pathological causes — hypoxia, medication toxicity, metabolic disturbance; drugs include opioids and levodopa; first correct the cause (stop drug, correct glucose, dialysis for renal failure); valproate and levetiracetam work best for cortical myoclonus; clonazepam helps all types but tolerance develops; lower doses in elderly; levetiracetam effective in post-hypoxic (Lance–Adams) myoclonus; botulinum toxin for focal/segmental (MSD/Merck, reviews PMC3036960, PMC5575623; via search summary). Recalled: sudden brief shock-like jerks (positive) or lapses (negative — asterixis); physiological — hypnic jerks, hiccups; other drug causes — gabapentin/pregabalin, SSRIs (serotonin syndrome), lithium, cephalosporins/carbapenems in renal failure, tramadol; metabolic — uraemia, liver failure, hyponatraemia, hypocalcaemia; epileptic (JME, progressive myoclonic epilepsies), neurodegenerative (CJD, Alzheimer), early post-hypoxic myoclonic status after cardiac arrest — poor prognostic sign but not alone;",
age: "All ages", specs: ["neuro","medicine"],
keywords: ["myoclonus","myoclonic jerks","asterixis","flapping tremor","Lance-Adams syndrome","post-hypoxic myoclonus","drug-induced myoclonus","opioid myoclonus","uraemic myoclonus","hypnic jerks","negative myoclonus"],
related: ["juvenile-myoclonic-epilepsy","epilepsy-adult","post-cardiac-arrest-care","hepatic-encephalopathy","ckd-adult","serotonin-syndrome","prion-disease","opioid-overdose","hyponatraemia-adult","tic-disorders"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Myoclonus is sudden, brief, shock-like jerking of a muscle group (or a sudden loss of tone, as in the "flap" of liver or kidney failure); in hospital it is usually caused by drugs (opioids, gabapentin, pregabalin, antibiotics in kidney failure, serotonergic drugs), metabolic upset (kidney or liver failure, low sodium or calcium) or brain lack of oxygen after cardiac arrest — find and correct the cause first, then use levetiracetam, valproate or clonazepam if the jerks are disabling.${r(1,2)}</p>
<div class="glance">
<div><h4>Jerks</h4><p>Brief, shock-like.</p></div>
<div><h4>Negative</h4><p>Asterixis.</p></div>
<div><h4>Causes</h4><p>Drugs, metabolic, hypoxia.</p></div>
<div><h4>First</h4><p>Correct cause.</p></div>
<div><h4>Drugs</h4><p>Levetiracetam, valproate.</p></div>
<div><h4>Also</h4><p>Clonazepam.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, check renal function and drug doses (opioids, gabapentin/pregabalin, cefepime) in any inpatient with new jerks; levetiracetam and valproate are available at referral hospitals ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common in hospital medicine; most cases are acquired and reversible (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Hyperexcitable cortex, brainstem or spinal circuits; negative myoclonus from brief inhibition of muscle tone.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Choice of first drug when cause cannot be corrected (limited trials).${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Brief jerks — focal, multifocal or generalised; at rest, with action or startle.</li><li>Asterixis with outstretched hands.</li><li>Associated confusion (metabolic/drug), seizures (epileptic), dementia (CJD).</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Tics, tremor, chorea, seizures, functional jerks, hiccups, hypnic jerks.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>U&amp;E, LFT, glucose, calcium, magnesium, sodium, ammonia; drug levels.</li><li>EEG; MRI; CSF if CJD/encephalitis suspected.</li></ul>
` },

{ id: "staging", title: "Myoclonus tool", html: `
<p>Enter details: the tool suggests causes and treatment.</p>
<div class="calc" data-calc="myoccalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Stop/reduce culprit drugs; correct metabolic problems; dialysis if uraemic.${r(1,2)}</li><li>Cortical myoclonus: levetiracetam or valproate.</li><li>Clonazepam (all types; tolerance).</li><li>Post-hypoxic: levetiracetam; prognosis after cardiac arrest uses multimodal assessment.</li><li>Focal: botulinum toxin.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("levetiracetam")}; ${dr("valproate")}; clonazepam (not on formulary list); avoid adding opioids.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Elderly: lower doses, sedation risk.</li><li>Pregnancy: avoid valproate.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Jerks on morphine with AKI", "Switch opioid/reduce; check renal function"],["Myoclonus 24 h after cardiac arrest", "EEG; multimodal prognosis"],["Flapping tremor, jaundice", "Hepatic encephalopathy — lactulose"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Falls, injury, disability; underlying disease complications.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review after cause corrected; taper drugs if resolved.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("New jerks", [F.s("Drugs, U&E, LFT, glucose, Ca, Na"), F.a, F.d("Cause found?"), F.b([["Yes", F.e("Correct; reassess")], ["No", F.e("EEG/MRI; levetiracetam")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Calling all jerks seizures", "Wrong drugs", "Check consciousness, EEG"],["Not adjusting drugs in AKI", "Toxic myoclonus", "Renal dosing"],["Prognosis from myoclonus alone after arrest", "Wrong withdrawal of care", "Multimodal"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Negative myoclonus example?", "Asterixis.")}
${qa("Intern/MO", "Three main acquired causes?", "Drugs, metabolic, hypoxia.")}
${qa("Specialist", "Name for chronic post-hypoxic action myoclonus?", "Lance–Adams syndrome.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">MSD Manual — Myoclonus (via search summary). <a href="https://www.msdmanuals.com/professional/neurologic-disorders/movement-and-cerebellar-disorders/myoclonus" target="_blank" rel="noopener">MSD</a></li>
<li id="ref-2">Myoclonus treatment review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5575623/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Classification, causes, drugs", "<span class='warn'>Search summary</span>", "MSD, reviews"],["Drug/metabolic lists, prognosis", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "myoccalc"]], "qc")}
` }
]
});
