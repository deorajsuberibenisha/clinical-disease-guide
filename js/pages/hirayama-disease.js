/* Hirayama disease (monomelic amyotrophy) — NEW (batch N-411, 22 Dec 2026). Related: mnd-adult, multifocal-motor-neuropathy, cervical-spondylotic-myelopathy, radial-peroneal-nerve-palsy, ulnar-neuropathy-cubital, syringomyelia-chiari, brachial-plexopathy, neuropathy-adult, hand-pain-approach, spinal-muscular-atrophy. Sources (search summaries): PubMed 22032508 (Neuroimaging Clin N Am 2011 review); PMC3345586 (names, flexion MRI); PMC7549014 (benign, onset 10–20, collar halts progression); StatPearls (statpearls 41008); Can J Neurol Sci review (neutral MRI clues); PMC7310178 (collar); PMC6465745 (proximal variant); PMC5009108, PMC9544790, PMC3770029. Distribution, oblique amyotrophy, cold paresis, tremor, negative signs, EMG, epidemiology, differential, surgery recalled, marked. Calculator: hiracalc. */
registerPage({
id: "hirayama-disease",
title: "Hirayama disease (monomelic amyotrophy)",
subtitle: "Reviews and StatPearls (via search summary): benign, self-limiting motor neuron disease mostly in young men, onset 10–20 years; weakness stabilises within a few years; names — juvenile muscular atrophy of the distal upper extremity, monomelic amyotrophy, juvenile asymmetric segmental spinal muscular atrophy (Hirayama 1959, Japan); neutral MRI often normal/nonspecific — flexion MRI key, showing forward shift of posterior dura and enlarged posterior epidural space; asymmetric lower cervical cord atrophy or loss of lordosis on neutral MRI may raise suspicion; cervical collar limiting neck flexion usual and often only treatment — early use can halt progression but does not reverse weakness; proximal variant reported. Recalled: insidious unilateral (or asymmetric) weakness and wasting of hand and forearm (C7–T1) with \"oblique amyotrophy\" sparing brachioradialis; cold paresis (worse in cold), mini-polymyoclonus tremor of fingers; no sensory loss, no pyramidal/bulbar signs, legs spared; EMG — chronic denervation in C7–T1 myotomes, normal sensory conduction; more common in Asia (India, Japan); differential ALS (progressive, UMN signs), multifocal motor neuropathy (conduction block), syringomyelia (sensory loss), cervical radiculopathy, ulnar neuropathy; surgery (duraplasty/anterior fusion) for progressive cases despite collar; hand therapy.",
age: "Adolescent and young adult men (15–25 years)", specs: ["neuro","ortho","rehab"],
keywords: ["hirayama disease","monomelic amyotrophy","juvenile muscular atrophy distal upper extremity","hand wasting young man","one hand weakness teenager","forearm wasting","cervical flexion myelopathy","cold paresis hand","oblique amyotrophy"],
related: ["mnd-adult","multifocal-motor-neuropathy","cervical-spondylotic-myelopathy","radial-peroneal-nerve-palsy","ulnar-neuropathy-cubital","syringomyelia-chiari","brachial-plexopathy","neuropathy-adult","hand-pain-approach","spinal-muscular-atrophy"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A teenage boy or young man with slowly progressive weakness and wasting of one hand and forearm (sparing the brachioradialis), worse in cold, with no sensory loss and no leg or bulbar signs, probably has Hirayama disease; a neck-flexion MRI shows the dura moving forward and compressing the lower cervical cord; a cervical collar to avoid neck flexion halts progression — it is benign and self-limiting, unlike motor neuron disease.${r(1,2)}</p>
<div class="glance">
<div><h4>Who</h4><p>Young men.</p></div>
<div><h4>Signs</h4><p>One hand wasting.</p></div>
<div><h4>Sensory</h4><p>Normal.</p></div>
<div><h4>MRI</h4><p>Flexion view.</p></div>
<div><h4>Treat</h4><p>Collar.</p></div>
<div><h4>Course</h4><p>Self-limiting.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, a young man with hand wasting should have a flexion cervical MRI requested specifically at JDWNRH (neutral MRI may look normal); a soft cervical collar and hand physiotherapy can be started promptly ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Most reported from Asia; male-to-female about 5–10:1 (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Disproportionate growth between vertebral column and dural sac makes the posterior dura tight; neck flexion pushes the cord forward against vertebrae causing chronic anterior horn ischaemia at C7–T1.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Role of surgery for progressive cases is uncertain.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Insidious unilateral hand/forearm weakness and wasting.</li><li>Brachioradialis spared ("oblique amyotrophy").</li><li>Cold paresis, finger tremor.</li><li>No sensory, pyramidal or bulbar signs.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["ALS", "Progressive, UMN signs, spread"],["Multifocal motor neuropathy", "Conduction block, GM1 antibodies"],["Syringomyelia", "Dissociated sensory loss"],["Ulnar neuropathy", "Sensory loss little finger"],["Cervical radiculopathy", "Pain, dermatomal sensory loss"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Neutral and flexion cervical MRI.</li><li>EMG/NCS (C7–T1 denervation, normal sensory).</li></ul>
` },

{ id: "staging", title: "Hirayama tool", html: `
<p>Tick features: the tool suggests likelihood and management.</p>
<div class="calc" data-calc="hiracalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Cervical collar avoiding neck flexion (3–4 years or until stable).${r(1,2)}</li><li>Hand physiotherapy and occupational therapy.</li><li>Surgery for progression despite collar.</li><li>Reassure: benign, non-fatal.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No drug therapy proven.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Students: avoid prolonged neck flexion (reading, phone use).</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Normal neutral MRI", "Request flexion MRI"],["Fear of ALS", "Explain benign course, EMG"],["Progression after 5 years", "Re-evaluate diagnosis"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Permanent hand weakness; rarely bilateral involvement.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Every 6–12 months until stable.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Young man with one-hand wasting", [F.s("Exam: sensory, UMN signs; EMG"), F.a, F.d("Pure LMN C7–T1, no sensory loss?"), F.b([["Yes", F.e("Flexion MRI → collar")], ["No", F.e("Other causes (MNN, syrinx, ALS)")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Diagnosing ALS", "Distress", "Check for UMN signs, flexion MRI"],["Neutral MRI only", "Missed diagnosis", "Flexion views"],["No collar", "Progression", "Start early"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Typical patient?", "Young man, one hand wasting.")}
${qa("Intern/MO", "Key imaging?", "Flexion cervical MRI.")}
${qa("Specialist", "Treatment?", "Cervical collar to prevent neck flexion.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Hirayama disease review (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/22032508/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Hirayama disease: clinical and imaging (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7549014" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Demographics, MRI, collar, course", "<span class='warn'>Search summary</span>", "Reviews/StatPearls"],["Distribution, EMG, differential, surgery", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "hiracalc"]], "qc")}
` }
]
});
