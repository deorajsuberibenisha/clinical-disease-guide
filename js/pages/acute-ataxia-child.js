/* Acute ataxia in children — NEW (batch N-261, 22 Dec 2026). Related: vertigo-child, chickenpox-child, brain-tumours-child, gbs-adult, adem-mogad, poisoning-child, headinjury-child, neuroblastoma, hereditary-ataxias, stroke-child. Sources: no search run for this topic this batch — content recalled from standard paediatric neurology references (Ryan & Engle, acute ataxia in childhood; Swaiman), AAP/Pediatrics in Review acute ataxia reviews, and NICE NG127 suspected neurological conditions (red flags), marked. Calculator: ataxiacalc. */
registerPage({
id: "acute-ataxia-child",
title: "Acute ataxia in children",
subtitle: "Unsteady gait, falls or incoordination developing over hours to days in a previously well child. Usually benign, but must exclude dangerous causes. Commonest causes: Acute post-infectious cerebellar ataxia: ages 1–6, 1–3 weeks after varicella or another viral illness. Truncal ataxia, nystagmus; alert child, no fever, normal reflexes. Resolves over weeks; Drug or toxin ingestion: antiseizure drugs (phenytoin, carbamazepine), benzodiazepines, alcohol, antihistamines, cannabis. Drowsiness is common; Dangerous causes: Posterior fossa tumour (medulloblastoma, astrocytoma): headache, morning vomiting, papilloedema, progressive; Hydrocephalus; Cerebellar stroke or haemorrhage, vertebral artery dissection (after neck trauma); Head injury; CNS infection: cerebellitis, encephalitis, brain abscess, meningitis; ADEM (encephalopathy, multifocal signs); Guillain–Barré, Miller Fisher variant (ataxia, areflexia, ophthalmoplegia); Opsoclonus–myoclonus–ataxia (\"dancing eyes\"): paraneoplastic in neuroblastoma; Inborn errors of metabolism (intermittent ataxia with illness); Labyrinthitis or benign paroxysmal vertigo (vertigo, not true ataxia); Conversion disorder (older children); Red flags needing urgent imaging (MRI preferred, CT if unavailable or unstable): reduced consciousness, focal signs, headache with vomiting, papilloedema, progressive course, age under 1, neck trauma, absent prior illness with persistent ataxia over 2–3 weeks, signs of raised ICP. Investigations: glucose; toxicology screen (urine, drug levels); MRI brain; LP if infection or GBS (protein); urine catecholamines (VMA/HVA) and abdominal imaging if opsoclonus; ammonia, lactate, amino acids if recurrent.",
age: "Children (mainly 1–10 years)", specs: ["paeds","neuro"],
keywords: ["acute ataxia child","acute cerebellar ataxia post varicella","ataxic gait toddler","posterior fossa tumour ataxia","drug ingestion ataxia child","Miller Fisher syndrome","opsoclonus myoclonus neuroblastoma","ADEM ataxia","cerebellitis","vertebral artery dissection child","benign paroxysmal vertigo childhood","MRI brain ataxia red flags"],
related: ["chickenpox-child","brain-tumours-child","gbs-adult","adem-mogad","poisoning-child","headinjury-child","neuroblastoma","hereditary-ataxias","stroke-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Child suddenly unsteady: most have post-infectious cerebellar ataxia (1–3 weeks after varicella/viral illness, alert, afebrile) or drug ingestion; urgently image (MRI) if drowsy, focal signs, headache/vomiting, papilloedema, progressive, neck trauma or under 1 year; think Miller Fisher (areflexia, ophthalmoplegia) and opsoclonus–myoclonus (neuroblastoma).${r(1,2,3)}</p>
<div class="glance">
<div><h4>Common</h4><p>Post-viral.</p></div>
<div><h4>Next</h4><p>Ingestion.</p></div>
<div><h4>Danger</h4><p>Tumour, stroke.</p></div>
<div><h4>Image if</h4><p>Red flags.</p></div>
<div><h4>Areflexia</h4><p>Miller Fisher.</p></div>
<div><h4>Dancing eyes</h4><p>Neuroblastoma.</p></div>
</div>
${box("bt", "Bhutan note", `<p>MRI is available at JDWNRH (and CT in regional hospitals); ask about access to grandparents' medicines (antiseizure drugs, sedatives) and local alcohol (ara) at home ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Usually benign, but tumours and toxins must not be missed ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Cerebellar or sensory pathway dysfunction — immune, toxic, structural.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Need for imaging in typical post-varicella cases (not needed).${r(1)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Wide-based gait, truncal sway, nystagmus, dysarthria.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Weakness (GBS), vertigo, hip pain (limp), seizure (post-ictal).</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Glucose, tox screen; MRI if red flags; LP; VMA/HVA.</li></ul>
` },

{ id: "staging", title: "Acute ataxia tool", html: `
<p>Tick features: the tool estimates likely cause and urgency.</p>
<div class="calc" data-calc="ataxiacalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Treat cause; supportive for post-infectious.${r(2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("aciclovir")} (if encephalitis suspected); IVIG (GBS, specialist); antidotes per toxin.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Infants: ataxia hard to assess — low threshold for imaging.</li><li>Recurrent ataxia: metabolic or episodic ataxia.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["3-year-old, wobbly 2 weeks after chickenpox, alert", "Post-infectious — observe, no imaging"],["6-year-old, morning vomiting, worsening gait", "Posterior fossa tumour — urgent MRI"],["Drowsy toddler, ataxic, grandmother on carbamazepine", "Ingestion — levels, observe"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Herniation (tumour), respiratory failure (GBS), persistent deficits (OMA).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Until recovery; recheck if not improving by 2–3 weeks.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Acute ataxia", [F.s("Glucose, history (viral, drugs, trauma)"), F.a, F.d("Red flags?"), F.b([["Yes", F.e("Urgent MRI/CT")], ["No", F.e("Post-infectious or toxic — observe")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not asking about medicines at home", "Missed poisoning", "Ask every household"],["Labelling progressive ataxia post-viral", "Missed tumour", "Image if progressive"],["Missing dancing eyes", "Missed neuroblastoma", "Look at eyes"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest cause?", "Post-infectious cerebellar ataxia.")}
${qa("Intern/MO", "Miller Fisher triad?", "Ataxia, areflexia, ophthalmoplegia.")}
${qa("Specialist", "OMA association?", "Neuroblastoma.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Acute ataxia in childhood review (Pediatrics in Review) (recalled, not searched). <a href="https://publications.aap.org/pediatricsinreview" target="_blank" rel="noopener">AAP</a></li>
<li id="ref-2">NICE NG127. Suspected neurological conditions (recalled). <a href="https://www.nice.org.uk/guidance/ng127" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-3">Acute cerebellar ataxia review (recalled). <a href="https://www.ncbi.nlm.nih.gov/books/NBK562159/" target="_blank" rel="noopener">StatPearls</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Causes, red flags, work-up", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "ataxiacalc"]], "qc")}
` }
]
});
