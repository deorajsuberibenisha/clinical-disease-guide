/* Rasmussen encephalitis — NEW (batch N-432, 22 Dec 2026). Related: epilepsy-child, epilepsy-adult, autoimmune-encephalitis, developmental-epileptic-encephalopathies, first-seizure-adult, cerebral-palsy, antiseizure-drug-toxicity, devdelay-child, stroke-child, neoseizure-child. Sources (search summaries): 2005 European consensus criteria and their 2013 revision, with a validation study reporting 81% sensitivity against pathology (PMC4005780, PMC1363375); International consensus recommendations for the diagnosis and treatment of Rasmussen syndrome, 2026 modified Delphi (Stredny et al.); Rasmussen's encephalitis: clinical features, pathobiology and treatment advances (PubMed 24457189); PubMed 15866428; PMC7705182. Age at onset and the three clinical stages, epilepsia partialis continua description, serial MRI atrophy, EEG and CSF findings, the immune mechanism, seizure freedom rates and deficits after hemispherotomy, and the balance of decision-making recalled, marked. Calculator: rasmcalc. */
registerPage({
id: "rasmussen-encephalitis",
title: "Rasmussen encephalitis",
subtitle: "Reviews and consensus (via search summary): clinical diagnosis mainly relies on the 2005 European consensus criteria, which have two parts with all three conditions in Part A or two in Part B required to be met; one study found a sensitivity of 81% against pathological examination as the gold standard, so most patients can be diagnosed without a biopsy; the criteria were revised in 2013, and a 2026 modified Delphi procedure produced an updated international expert consensus on diagnosis and treatment describing a spectrum of severity with two predominant phenotypes; cerebral hemispherotomy is the treatment most often recommended for seizures, although significant neurological dysfunction can still occur; the evidence suggests immunomodulatory treatments slow disease progression rather than halt it, without changing the eventual outcome, and in one case series patients started on rituximab early still proceeded to functional hemispherectomy; about half of patients have epilepsia partialis continua. Recalled: a rare progressive inflammatory disease of one cerebral hemisphere, usually beginning between ages 2 and 10 in a previously well child, with a minority of adolescent and adult onset; three stages — a prodromal phase with infrequent seizures and mild hemiparesis, an acute phase of months to a year with very frequent focal motor seizures, often epilepsia partialis continua (continuous twitching of one hand or face that persists in sleep), progressive hemiparesis, hemianopia, and cognitive and language decline (the latter when the dominant hemisphere is involved), then a residual phase with a fixed deficit and fewer seizures; MRI early may be normal or show cortical swelling, then progressive focal atrophy of one hemisphere with caudate atrophy and T2 hyperintensity — serial scans showing unilateral progressive atrophy are the single most useful investigation; EEG shows unilateral slowing and multifocal ictal onsets; CSF may show oligoclonal bands; the cause is thought to be a T-cell mediated attack on one hemisphere, not a recognised infection; treatment — antiseizure medicines control seizures poorly, steroids, intravenous immunoglobulin, tacrolimus and rituximab may slow progression and are mainly used to buy time or in adult and late-onset cases, and the definitive treatment for drug-resistant seizures is disconnection of the affected hemisphere (hemispherotomy), which stops seizures in about 80% but leaves a permanent hemiparesis with loss of fine hand function and a homonymous hemianopia; with an early operation on the non-dominant side, or in young children whose language transfers, the functional outcome can be very good, and decisions turn on weighing ongoing cognitive loss from continued seizures against the deficit surgery creates; rehabilitation and family counselling are central.",
age: "Children, adolescents and adults", specs: ["neuro","nsurg","paeds"],
keywords: ["rasmussen encephalitis","epilepsia partialis continua","one sided brain atrophy child","progressive hemiparesis with seizures","hemispherotomy","drug resistant focal epilepsy child","unilateral hemisphere inflammation"],
related: ["epilepsy-child","epilepsy-adult","autoimmune-encephalitis","developmental-epileptic-encephalopathies","first-seizure-adult","cerebral-palsy","antiseizure-drug-toxicity","devdelay-child","stroke-child","neoseizure-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A previously well child of two to ten who develops frequent focal motor seizures on one side — often continuous twitching of one hand that persists in sleep — with a slowly worsening hemiparesis and serial MRI scans showing progressive atrophy of one hemisphere has Rasmussen encephalitis; drugs and immunotherapy slow but do not stop it, and the definitive treatment for the seizures is disconnection of the affected hemisphere, which the family must weigh against the permanent weakness and visual field loss it causes.${r(1,2)}</p>
<div class="glance">
<div><h4>Age</h4><p>2–10 usually.</p></div>
<div><h4>Seizures</h4><p>One side, constant.</p></div>
<div><h4>Arm</h4><p>Progressive weakness.</p></div>
<div><h4>MRI</h4><p>One hemisphere shrinks.</p></div>
<div><h4>Drugs</h4><p>Poorly effective.</p></div>
<div><h4>Cure</h4><p>Hemispherotomy.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, the key step is serial MRI: repeat the scan after 4–6 months in a child with worsening one-sided seizures and weakness, because progressive unilateral atrophy makes the diagnosis without biopsy. Hemispherotomy requires referral abroad, so start the conversation early — waiting costs cognition. Immunotherapy may be used while referral is arranged ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare; usually childhood onset; three-stage course (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>A T-cell mediated inflammatory process confined to one hemisphere destroys neurons and glia; no infection has been shown to cause it.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Role and timing of immunotherapy versus early surgery.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Frequent focal motor seizures; epilepsia partialis continua in about half.</li><li>Progressive hemiparesis, hemianopia, cognitive and language decline.</li><li>Unilateral hemispheric atrophy on serial MRI.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Focal cortical dysplasia", "Static lesion, no progressive atrophy"],["Sturge–Weber syndrome", "Port-wine birthmark, leptomeningeal angioma"],["Autoimmune encephalitis (other)", "Bilateral features, specific antibodies"],["Mitochondrial disease", "Stroke-like episodes, lactate, bilateral"],["Hemiconvulsion–hemiplegia–epilepsy", "Abrupt onset after status, not progressive"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>MRI at presentation and repeated after months (progressive unilateral atrophy).</li><li>EEG with video; CSF including oligoclonal bands.</li><li>Brain biopsy only when criteria are not met.</li></ul>
` },

{ id: "staging", title: "Rasmussen encephalitis tool", html: `
<p>Enter age and months of symptoms, and note findings: the tool applies the criteria and frames treatment.</p>
<div class="calc" data-calc="rasmcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Antiseizure medicines, accepting limited benefit.${r(1,2)}</li><li>Steroids, immunoglobulin, tacrolimus or rituximab may slow progression.</li><li>Refer early for hemispherotomy assessment in drug-resistant disease.</li><li>Rehabilitation, education planning and family counselling throughout.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Immunotherapy buys time; it does not usually change the eventual outcome.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Dominant hemisphere involvement: language transfer is better in younger children.</li><li>Adult onset: slower course, immunotherapy used more often.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Epilepsia partialis continua", "Usually refractory to drugs — expedite surgical assessment"],["Family refuses surgery", "Support, continue immunotherapy, revisit as cognition declines"],["Diagnosis uncertain", "Repeat MRI; biopsy if criteria still unmet"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Drug-resistant epilepsy, hemiplegia, hemianopia, cognitive and language loss.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>3-monthly neurology with serial imaging and neuropsychology.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Progressive one-sided seizures and weakness in a child", [F.s("MRI now and repeated; EEG, CSF"), F.a, F.d("Progressive unilateral hemispheric atrophy?"), F.b([["Yes", F.e("Rasmussen encephalitis: immunotherapy and early surgical assessment")], ["No", F.e("Other focal epilepsy and encephalitis causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Single normal MRI excludes it", "Diagnosis delayed", "Repeat imaging after months"],["Endless drug trials", "Cognitive loss accumulates", "Refer for surgery early"],["Promising immunotherapy will cure", "False hope", "Explain it slows, not stops"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Characteristic seizure type?", "Epilepsia partialis continua.")}
${qa("Intern/MO", "Key imaging finding?", "Progressive atrophy of one hemisphere.")}
${qa("Specialist", "Definitive treatment?", "Hemispherotomy — disconnection of the affected hemisphere.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Rasmussen's encephalitis: clinical features, pathobiology and treatment advances (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/24457189/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">European consensus criteria for Rasmussen encephalitis (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC1363375" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Consensus criteria and sensitivity, hemispherotomy, immunotherapy limits, EPC frequency", "<span class='warn'>Search summary</span>", "Consensus/reviews"],["Stages, imaging evolution, mechanism, surgical outcomes and trade-offs", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "rasmcalc"]], "qc")}
` }
]
});
