/* Nerve conduction studies and EMG: interpreting the report — NEW (batch N-171, 22 Dec 2026). Related: neuropathy-adult, gbs-adult, carpal-tunnel-adult, ulnar-neuropathy-cubital, sciatica-radiculopathy, mnd-adult, myasthenia-adult, myositis-adult, diabeticfoot-adult, leprosy. Sources (search summaries): GBS electrodiagnosis literature (PMC9542579, Arends et al. Eur J Neurol 2024 / Muscle Nerve 2026 IGOS): serial NCS recommended to differentiate axonal vs demyelinating GBS, not for early diagnosis; conduction block may reflect axonal nodal pathology (reversible conduction failure); entrapment sites mimic demyelination criteria; sural sparing most specific for demyelinating GBS; Hadden vs Rajabally criteria disagree; subtype shown in ~52–58% within 3 days. General axonal vs demyelinating rules (amplitude vs velocity &lt; 70–75% LLN), EMG patterns, repetitive stimulation decrement &gt; 10% in MG, carpal tunnel findings recalled, marked. Calculator: ncscheck. */
registerPage({
id: "nerve-conduction-emg",
title: "Nerve conduction studies and EMG: interpreting the report",
subtitle: "Nerve conduction studies (NCS) and electromyography (EMG) localise and characterise problems of nerve, root, junction and muscle. Low amplitudes suggest axonal loss. Slow velocities, prolonged latencies, conduction block and temporal dispersion suggest demyelination. EMG shows denervation or myopathy. Read the report with the clinical picture. In early Guillain–Barré syndrome the studies may be normal and need repeating.",
age: "Adults and children", specs: ["neuro","medicine","rehab"],
keywords: ["nerve conduction study","NCS","EMG","electromyography","electrodiagnostic","axonal neuropathy","demyelinating neuropathy","conduction velocity","distal latency","conduction block","CMAP","SNAP","fibrillation potentials","repetitive nerve stimulation"],
related: ["neuropathy-adult","gbs-adult","carpal-tunnel-adult","ulnar-neuropathy-cubital","sciatica-radiculopathy","mnd-adult","myasthenia-adult","myositis-adult","diabeticfoot-adult","leprosy"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Amplitude loss = axonal; slowing, conduction block, dispersion = demyelinating ${LB.exp()}; serial studies help subtype GBS;${r(1)} sural sparing is the most specific GBS demyelinating feature.${r(2)}</p>
<div class="glance">
<div><h4>Amplitude</h4><p>Axon number.</p></div>
<div><h4>Velocity</h4><p>Myelin.</p></div>
<div><h4>SNAP normal</h4><p>Root/anterior horn.</p></div>
<div><h4>Fibrillations</h4><p>Denervation.</p></div>
<div><h4>Small MUPs</h4><p>Myopathy.</p></div>
<div><h4>Decrement</h4><p>NMJ (MG).</p></div>
</div>
${box("bt", "Bhutan note", `<p>NCS/EMG is available at JDWNRH neurophysiology; refer with a specific question (e.g. "?carpal tunnel", "?GBS subtype") ${LB.loc()}. Leprosy neuropathy is an important local cause of focal and multifocal nerve findings ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Electrodiagnosis extends the neurological examination; studies may be normal in small-fibre neuropathy ${LB.exp()}.</p>
` },

{ id: "patho", title: "Basic measures", html: `
${tbl(["Measure", "Reflects"], [["CMAP/SNAP amplitude", "Number of functioning axons"],["Conduction velocity", "Myelin, large fibres"],["Distal latency", "Distal segment (entrapment)"],["F-waves", "Proximal segments/roots"],["Conduction block", "Focal demyelination (or nodal failure)"]])}
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>GBS subtype criteria (Hadden vs Rajabally) classify many studies differently.${r(2)}</p>
` },

{ id: "presentation", title: "Patterns", html: `
${tbl(["Pattern", "Findings", "Examples"], [["Axonal", "Low amplitudes, near-normal velocity", "Diabetes, alcohol, toxins, AMAN"],["Demyelinating", "Slow velocity, long latencies, block, dispersion", "AIDP, CIDP, CMT1"],["Entrapment", "Focal slowing at site", "Carpal tunnel, ulnar at elbow"],["Radiculopathy", "Normal SNAPs, EMG denervation in myotome", "Disc prolapse"],["Anterior horn", "Normal sensory, widespread denervation", "MND"],["NMJ", "Decrement on repetitive stimulation", "Myasthenia"],["Myopathy", "Small polyphasic MUPs, early recruitment", "Myositis"]])}
<p>${LB.exp()}</p>
` },

{ id: "ddx", title: "Differential of normal study", html: `
<p>Small-fibre neuropathy, early GBS, central causes, functional disorder.</p>
` },

{ id: "invest", title: "Pitfalls", html: `
<ul><li>Cold limbs slow conduction.</li><li>Entrapment sites meet demyelination criteria — exclude them in GBS assessment.${r(1)}</li><li>Early GBS: repeat at 3–6 weeks.${r(1)}</li></ul>
` },

{ id: "staging", title: "NCS pattern interpreter", html: `
<p>Tick report findings: the tool suggests the pattern.</p>
<div class="calc" data-calc="ncscheck"></div>
` },

{ id: "manage", title: "Indications", html: `
<p>Suspected entrapment before surgery, polyneuropathy characterisation, GBS/CIDP, MND, radiculopathy uncertainty, myasthenia, myopathy, nerve injury prognosis.</p>
` },

{ id: "drugs", title: "Drugs", html: `
<p>Results guide treatment, e.g. IVIG/plasma exchange for GBS, ${dr("prednisolone")} for CIDP, pyridostigmine for myasthenia.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: sedation sometimes needed; age-adjusted norms.</li><li>Anticoagulated: EMG needle caution.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["GBS day 2, normal NCS", "Repeat in 1–2 weeks; diagnosis is clinical"],["Hand numbness, normal NCS", "Consider C6/7 radiculopathy, small-fibre, central"],["Weak, normal sensory, fasciculations, widespread denervation", "Suspect MND"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Minor discomfort; bleeding/haematoma rare.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Repeat to monitor recovery or progression.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("NCS/EMG report", [F.s("Sensory involved?"), F.a, F.d("Low amplitude or slow conduction?"), F.b([["Low amplitude", F.e("Axonal")], ["Slow / block", F.e("Demyelinating — consider GBS/CIDP")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Normal early NCS excludes GBS", "Missed GBS", "Clinical diagnosis, repeat"],["Ignoring temperature", "False slowing", "Warm limbs"],["No clinical question on request", "Unfocused study", "State question"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Low CMAP amplitude indicates?", "Axonal loss.")}
${qa("Intern/MO", "Why SNAPs normal in radiculopathy?", "Lesion proximal to dorsal root ganglion.")}
${qa("Specialist", "Most specific GBS demyelinating feature?", "Sural sparing pattern.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Electrodiagnosis in Guillain–Barré syndrome (PMC9542579) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9542579" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Arends S, et al. Electrodiagnostic subtyping in GBS (IGOS). Eur J Neurol 2024 (via search summary). <a href="https://boa.unimib.it/retrieve/31d42e17-bb30-40ed-a3cf-c09b569da5c0/Arends-2024-European%20Journal%20of%20Neurology-VoR.pdf" target="_blank" rel="noopener">EJN</a></li>
<li id="ref-3">Nerve conduction studies review (PMC5063878) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5063878" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["GBS electrodiagnosis points", "<span class='warn'>Search summary</span>", "PMC/IGOS"],["General patterns, MG decrement", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "ncscheck"]], "qc")}
` }
]
});
