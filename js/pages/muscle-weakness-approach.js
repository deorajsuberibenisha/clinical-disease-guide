/* Muscle weakness: a clinical approach — NEW (batch N-162, 22 Dec 2026). Related: gbs-adult, myasthenia-adult, myositis-adult, mnd-adult, neuropathy-adult, stroke-adult, cord-compression-adult, periodic-paralysis, neuromuscular-child, spinal-injury-adult. Sources (search summaries): MSD/Merck Manual weakness: UMN — spasticity, hyperreflexia, extensor plantar (specific for corticospinal); LMN — hyporeflexia, flaccidity, fasciculation, atrophy; NMJ (myasthenia) fluctuating fatigable weakness worse with activity; myopathy affects proximal large muscles; polyneuropathy distal, legs &gt; arms; ask about diplopia, dysarthria, dysphagia, respiratory compromise, functional tasks (brushing hair, rising from chair, stairs). AMBOSS weakness; OSU primary care lecture. CK interpretation, FVC/single-breath count thresholds, hypokalaemia, investigation sequence recalled, marked. Calculator: weakloc. */
registerPage({
id: "muscle-weakness-approach",
title: "Muscle weakness: a clinical approach",
subtitle: "True weakness (loss of power) must be separated from tiredness or pain. Then localise it: brain or spinal cord (upper motor neuron), nerve root or peripheral nerve (lower motor neuron), neuromuscular junction, or muscle. The pattern, speed of onset, reflexes and sensation point to the cause. Rapid weakness with breathing or swallowing problems is an emergency.",
age: "Adults and children", specs: ["neuro","medicine","emerg"],
keywords: ["muscle weakness","weakness approach","proximal weakness","distal weakness","upper motor neuron","lower motor neuron","myopathy","neuromuscular junction","flaccid paralysis","CK","acute weakness"],
related: ["gbs-adult","myasthenia-adult","myositis-adult","mnd-adult","neuropathy-adult","stroke-adult","cord-compression-adult","periodic-paralysis","neuromuscular-child","spinal-injury-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">UMN: spastic, brisk reflexes, extensor plantar; LMN: flaccid, reduced reflexes, wasting, fasciculation; NMJ: fatigable; muscle: proximal.${r(1)} Check bulbar and breathing function early.${r(1)}</p>
<div class="glance">
<div><h4>Real?</h4><p>Power vs fatigue.</p></div>
<div><h4>Where?</h4><p>UMN, LMN, NMJ, muscle.</p></div>
<div><h4>Pattern</h4><p>Proximal, distal, one side.</p></div>
<div><h4>Tempo</h4><p>Minutes → years.</p></div>
<div><h4>Danger</h4><p>Breathing, swallowing.</p></div>
<div><h4>Bloods</h4><p>K, CK, glucose.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Hypokalaemic periodic paralysis and Guillain-Barré syndrome are important acute causes seen in district hospitals; check potassium urgently ${LB.loc()}. Nerve conduction studies and MRI are available at JDWNRH ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Ask about tasks: combing hair, rising from a chair, climbing stairs, gripping, swallowing, speaking.${r(1)}</p>
` },

{ id: "patho", title: "Mechanism", html: `
<p>Weakness arises anywhere along the motor pathway: cortex → corticospinal tract → anterior horn → root → nerve → junction → muscle.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Thresholds for ventilation in neuromuscular weakness vary (FVC &lt; 20 mL/kg or 15–20 mL/kg) ${LB.exp()}.</p>
` },

{ id: "presentation", title: "Localisation", html: `
${tbl(["Site", "Pattern", "Tone/reflexes", "Other clues"], [["UMN (brain/cord)", "Pyramidal (arm extensors, leg flexors); hemiparesis/paraparesis", "Increased; extensor plantar", "Cortical signs, sensory level, sphincters"],["Anterior horn (MND)", "Asymmetric, mixed", "Mixed UMN+LMN", "Fasciculation, no sensory loss"],["Root/plexus", "Myotomal", "Reflex lost at level", "Dermatomal pain/sensory loss"],["Peripheral nerve", "Distal, legs first (polyneuropathy) or single nerve", "Reduced/absent", "Glove-stocking sensory loss"],["NMJ (myasthenia)", "Ocular, bulbar, proximal; fatigable", "Normal", "Diurnal variation, ptosis"],["Muscle", "Proximal, symmetric", "Normal until late", "Myalgia, high CK, rash (dermatomyositis)"]])}
<p>Patterns per MSD Manual.${r(1)}</p>
` },

{ id: "ddx", title: "Differential by speed", html: `
<ul><li>Minutes–hours: stroke, cord compression, hypokalaemia/periodic paralysis, botulism, organophosphate, snakebite (neurotoxic).</li><li>Days–weeks: GBS, myasthenic crisis, myositis, transverse myelitis, tick paralysis.</li><li>Months–years: MND, myopathies, chronic neuropathy, CIDP.</li></ul>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Bedside: FVC or single-breath count, swallow, glucose.</li><li>Bloods: K, Ca, Mg, phosphate, CK, TSH, FBC, U&amp;E, CRP, B12, HbA1c.</li><li>Targeted: MRI brain/spine, nerve conduction/EMG, LP (GBS), AChR antibodies, muscle biopsy.</li></ul>
` },

{ id: "staging", title: "Localisation tool", html: `
<p>Tick findings: the tool suggests the likely site and urgent actions.</p>
<div class="calc" data-calc="weakloc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Emergency: protect airway, monitor FVC 4–6 hourly in GBS/myasthenia; ICU if falling.</li><li>Treat cause: potassium replacement, IVIG/plasma exchange (GBS, myasthenic crisis), steroids (myositis), decompression (cord).</li><li>Rehabilitation and DVT prophylaxis in immobile patients.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("kcl")} for hypokalaemia; ${dr("ivig")}; ${dr("neostigmine")} (myasthenia); ${dr("prednisolone")} (myositis); ${dr("enoxaparin")} prophylaxis.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: floppy infant, Duchenne (Gowers sign, high CK) — see neuromuscular-child.</li><li>Elderly: drugs (statins, steroids), polymyalgia (pain not weakness), deconditioning.</li><li>ICU: critical illness polyneuropathy/myopathy.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Young man, sudden weakness after carbohydrate meal, K 2.1", "Periodic paralysis — oral/IV K carefully"],["Ascending weakness, absent reflexes, FVC 1.2 L", "GBS — ICU, IVIG"],["Statin user, proximal weakness, CK 8000", "Stop statin; check for necrotising myopathy"]])}
` },

{ id: "complications", title: "Red flags", html: `
<p>Breathing difficulty, weak cough, dysphagia, rapid progression, sphincter loss, sensory level, back pain with cancer history, very high CK (rhabdomyolysis).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Neurology/neuromuscular review for unexplained or progressive weakness; physiotherapy.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Weakness", [F.s("Breathing/swallowing? Glucose, K"), F.a, F.d("UMN signs?"), F.b([["Yes", F.e("Brain/cord: imaging urgently")], ["No", F.e("LMN/NMJ/muscle: pattern, CK, NCS/EMG, antibodies")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Using SpO₂ to monitor neuromuscular breathing", "Falls late", "Measure FVC/count"],["Missing potassium", "Treatable paralysis missed", "Check K urgently"],["Calling fatigue 'weakness'", "Wrong work-up", "Test power objectively"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Specific UMN sign?", "Extensor plantar (Babinski).")}
${qa("Intern/MO", "Pattern in myopathy?", "Proximal symmetric weakness.")}
${qa("Specialist", "Bedside test of respiratory reserve?", "FVC or single-breath count.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">MSD Manual Professional. Weakness (via search summary). <a href="https://www.msdmanuals.com/professional/neurologic-disorders/symptoms-of-neurologic-disorders/weakness" target="_blank" rel="noopener">MSD</a></li>
<li id="ref-2">AMBOSS. Weakness and paralysis (via search summary). <a href="https://www.amboss.com/us/knowledge/weakness-and-paralysis/" target="_blank" rel="noopener">AMBOSS</a></li>
<li id="ref-3">Ohio State CCME. Approach to muscle weakness in primary care (via search summary). <a href="https://ccme.osu.edu/storage/Webcasts-Files/1036/Approach%20to%20Muscle%20Weakness%20in%20Primary%20Care%20-%202.pdf" target="_blank" rel="noopener">OSU</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Localisation patterns", "<span class='warn'>Search summary</span>", "MSD"],["CK, FVC thresholds, investigations", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "weakloc"]], "qc")}
` }
]
});
