/* Childhood absence epilepsy (CAE) — NEW (batch N-201, 22 Dec 2026). Related: epilepsy-child, juvenile-myoclonic-epilepsy, febsz-child, adhd-autism-child, statusep-child, antiseizure-drug-toxicity, developmental-epileptic-encephalopathies, adolescent-health, syncope-child, epilepsy-pregnancy. Sources (search summaries): Glauser TA, et al. Ethosuximide, valproic acid, and lamotrigine in childhood absence epilepsy (NEJM 2010; PubMed 20200383; PMC2924476; AAFP Tips 2011): double-blind; ethosuximide and valproate more effective than lamotrigine at 16–20 weeks; ethosuximide fewer attentional adverse effects; class I ILAE evidence. 12-month outcomes (Epilepsia 2013; PubMed 23167925; PMC3538883): 37% free of treatment failure on first drug; ethosuximide optimal initial monotherapy. Cochrane review (PMC5224720; PMC6464603; PMC8095003; PMC6367681): ethosuximide/valproate more seizure freedom than lamotrigine; ethosuximide preferred (fewer adverse effects); valproate if GTCS coexist (ethosuximide inefficacious on GTCS). Typical absence features, generalised 3 Hz spike-wave. Onset age, hyperventilation provocation, drugs that aggravate absences, remission rates, valproate pregnancy restrictions (MHRA), JAE overlap recalled, marked. Calculator: caecheck. */
registerPage({
id: "childhood-absence-epilepsy",
title: "Childhood absence epilepsy (CAE)",
subtitle: "Childhood absence epilepsy is a genetic generalised epilepsy starting at 4–10 years. Children have many brief (5–15 s) absences a day, with abrupt staring, behavioural arrest, eyelid flutter or automatisms and immediate recovery, often mistaken for daydreaming or attention problems. EEG shows generalised 3 Hz spike-wave discharges, provoked by hyperventilation, which can be done in clinic for 3–5 minutes. The Glauser NEJM 2010 trial (class I evidence) found ethosuximide and valproate more effective than lamotrigine, and ethosuximide had fewer attention side effects, making it the preferred first-line drug. Use valproate (avoid in girls of childbearing potential where possible) if generalised tonic-clonic seizures coexist. Avoid carbamazepine, oxcarbazepine, phenytoin, gabapentin and vigabatrin, which worsen absences. Most remit by adolescence. Screen for learning and attention difficulties, and advise on safety (swimming, cycling).",
age: "4–10 years", specs: ["neuro","paeds"],
keywords: ["childhood absence epilepsy","absence seizures","petit mal","3 Hz spike and wave","hyperventilation absence","ethosuximide","valproate absence","lamotrigine absence","staring spells child","daydreaming vs absence","genetic generalised epilepsy","juvenile absence epilepsy"],
related: ["epilepsy-child","juvenile-myoclonic-epilepsy","febsz-child","adhd-autism-child","statusep-child","antiseizure-drug-toxicity","developmental-epileptic-encephalopathies","adolescent-health","syncope-child","epilepsy-pregnancy"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Ethosuximide and valproate beat lamotrigine; ethosuximide has fewer attention effects;${r(1)} only 37% free of treatment failure on first drug at 12 months;${r(2)} valproate if tonic-clonic seizures coexist.${r(3)}</p>
<div class="glance">
<div><h4>Age</h4><p>4–10 y.</p></div>
<div><h4>Seizure</h4><p>Brief stare.</p></div>
<div><h4>EEG</h4><p>3 Hz SW.</p></div>
<div><h4>Bedside</h4><p>Hyperventilate.</p></div>
<div><h4>First</h4><p>Ethosuximide.</p></div>
<div><h4>Avoid</h4><p>Carbamazepine.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Teachers may report a child as "inattentive"; a 3-minute hyperventilation test in clinic often triggers an absence ${LB.loc()}. Ethosuximide is often unavailable — valproate (boys) or lamotrigine are practical alternatives; EEG at JDWNRH ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>~10–15% of childhood epilepsies; girls more often ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Thalamocortical circuit oscillation via T-type calcium channels (ethosuximide target); polygenic inheritance.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Second-line choice; valproate in girls.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Dozens–hundreds of absences daily, 4–20 s, abrupt onset/offset, no post-ictal state; school decline.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Daydreaming (interruptible), focal impaired-awareness seizures (longer, post-ictal), ADHD, JAE, JME, eyelid myoclonia, DEEs.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Hyperventilation in clinic; EEG (awake with HV).</li><li>Imaging not needed if typical; glucose transporter (GLUT1) testing if onset &lt; 4 years or refractory.</li></ul>
` },

{ id: "staging", title: "CAE tool", html: `
<p>Tick features: the tool supports diagnosis and drug choice.</p>
<div class="calc" data-calc="caecheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Ethosuximide first-line.${r(1,2)}</li><li>Valproate if GTCS (avoid in girls/women of childbearing potential where possible); lamotrigine alternative.${r(3)}</li><li>Avoid carbamazepine, oxcarbazepine, phenytoin, gabapentin, vigabatrin.</li><li>School information, safety advice, attention assessment.</li><li>Consider withdrawal after 2 years seizure-free.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("valproate")}; ${dr("lamotrigine")}; ${dr("levetiracetam")}; ethosuximide (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Girls: discuss valproate teratogenicity early.</li><li>Onset &lt; 4 years: consider GLUT1 deficiency.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Absences worsen on carbamazepine", "Stop; switch to ethosuximide/valproate"],["Absences + GTCS at 12 years", "Consider JAE; valproate/lamotrigine"],["Teacher thinks ADHD", "EEG with hyperventilation"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Learning/attention difficulty, accidents, absence status, progression to JME in some.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>6-monthly review; repeat EEG to assess control.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Staring spells", [F.s("Hyperventilation test, EEG"), F.a, F.d("3 Hz spike-wave?"), F.b([["Yes, absences only", F.e("Ethosuximide")], ["With GTCS", F.e("Valproate/lamotrigine")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Carbamazepine", "Worsens absences", "Avoid"],["Labelling as daydreaming", "Delay", "Hyperventilation test"],["Ignoring school impact", "Poor outcome", "Educational support"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "EEG pattern?", "Generalised 3 Hz spike-wave.")}
${qa("Intern/MO", "Bedside provocation?", "Hyperventilation.")}
${qa("Specialist", "First-line drug (absences only)?", "Ethosuximide.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Glauser TA, et al. NEJM 2010 (PubMed 20200383) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/20200383/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Glauser TA, et al. 12-month outcomes (Epilepsia 2013) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/23167925/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">Cochrane review: ethosuximide, valproate, lamotrigine for absences (PMC5224720) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5224720" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Trial results, ethosuximide preference, valproate for GTCS, 3 Hz", "<span class='warn'>Search summary</span>", "Glauser/Cochrane"],["Aggravating drugs, remission", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "caecheck"]], "qc")}
` }
]
});
