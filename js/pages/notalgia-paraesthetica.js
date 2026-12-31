/* Notalgia paraesthetica — NEW (batch N-403, 22 Dec 2026). Related: brachioradial-pruritus, generalised-pruritus, neuropathic-pain, small-fibre-neuropathy, neckpain-adult, amyloidosis, postherpetic-neuralgia, eczema, oa-adult, thyroid-cancer. Sources (search summaries): PMC11742002 and Am J Clin Dermatol 2024 (s40257-024-00898-5 — nerve impingement mechanism, topical and systemic treatments, off-label); PubMed 36826171 (NP review — T2–T6 posterior rami, spine changes); PMC9955802, PMC8896843, PMC10688763; Acta Derm Venereol 2018 (BRP vs NP, cold relief, capsaicin response). Location detail, hyperpigmentation, demographics, MEN2A link, physical therapies and botulinum toxin recalled, marked. Calculator: notcalc. */
registerPage({
id: "notalgia-paraesthetica",
title: "Notalgia paraesthetica",
subtitle: "Reviews (via search summary): neuropathic itch of the upper back thought to result from spinal nerve entrapment by degenerative spine changes or musculoskeletal compression, affecting posterior cutaneous branches of T2–T6; shares nerve impingement mechanism with brachioradial pruritus; paraesthesia/dysaesthesia and relief with cold; topical menthol, capsaicin, lidocaine for mild cases; gabapentin, pregabalin and antidepressants for moderate–severe (off-label); BRP and NP differ in response to topical capsaicin. Recalled: well-circumscribed patch between/below shoulder blades (usually medial to scapula, one side), itch, burning, tingling; secondary hyperpigmentation from rubbing (may look like macular amyloid); middle-aged women more; examine spine, X-ray if neurological signs; MEN2A association in familial early-onset cases; physiotherapy, posture, exercises, TENS, botulinum toxin, paravertebral block; reassurance.",
age: "Adults (middle-aged, women more often)", specs: ["derm","neuro"],
keywords: ["notalgia paraesthetica","notalgia paresthetica","itchy patch upper back","itch between shoulder blades","brown itchy patch back","neuropathic itch back","t2 t6 itch","scapular itch"],
related: ["brachioradial-pruritus","generalised-pruritus","neuropathic-pain","small-fibre-neuropathy","neckpain-adult","amyloidosis","postherpetic-neuralgia","eczema","oa-adult","thyroid-cancer"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A long-lasting itch, burning or tingling patch on one side of the upper back near the shoulder blade, often with a brown rubbed area, is notalgia paraesthetica — a nerve-related itch from pinched spinal nerve branches (T2–T6); reassure, try cooling, menthol, capsaicin or lidocaine creams, back exercises and physiotherapy, and gabapentin or pregabalin for severe cases; check the spine if there are neurological symptoms.${r(1,2)}</p>
<div class="glance">
<div><h4>Where</h4><p>Upper back, 1 side.</p></div>
<div><h4>Feel</h4><p>Itch, burning.</p></div>
<div><h4>Skin</h4><p>Brown patch.</p></div>
<div><h4>Cause</h4><p>Nerve entrapment.</p></div>
<div><h4>Topical</h4><p>Capsaicin, menthol.</p></div>
<div><h4>Severe</h4><p>Gabapentin.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, a chronic itchy brown patch on the back is often treated repeatedly with antifungal or steroid creams; recognising notalgia paraesthetica avoids unnecessary creams; physiotherapy and ${dr("gabapentin")} or ${dr("amitriptyline")} are available at district hospitals ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common but under-recognised; often long-standing (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Compression of the posterior rami of T2–T6 as they pass through the paraspinal muscles (or degenerative spinal change) causes sensory neuropathy and itch.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Treatment evidence is weak; no approved therapy.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Localised itch, burning, tingling or numbness medial to scapula.</li><li>Hyperpigmented patch from scratching; no primary rash.</li><li>Relief with cold, worse with stress or posture.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Macular amyloidosis", "Rippled pigmentation, biopsy amyloid"],["Tinea versicolor", "Scaly patches, KOH positive"],["Postherpetic neuralgia", "Prior shingles in dermatome"],["Contact dermatitis", "Eczema signs"],["Fixed drug eruption", "Recurs with drug"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical; spine X-ray/MRI only with neurological signs.</li><li>Biopsy if pigmentation unclear (amyloid).</li></ul>
` },

{ id: "staging", title: "Notalgia tool", html: `
<p>Tick the findings: the tool suggests diagnosis and treatment steps.</p>
<div class="calc" data-calc="notcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Reassurance; cooling, menthol creams; topical capsaicin or ${dr("lignocaine_gel")}.${r(1,2)}</li><li>Physiotherapy, posture, stretching; TENS.</li><li>Oral ${dr("gabapentin")}, pregabalin or ${dr("amitriptyline")} for severe symptoms.</li><li>Botulinum toxin or nerve block in refractory cases.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Gabapentin: start low (dizziness, sedation); capsaicin burns initially.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Young familial cases: consider MEN2A (check calcitonin if family history of thyroid cancer).</li><li>Older adults: spinal degenerative disease common.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Itchy back patch for years, many creams", "Diagnose NP, stop futile creams"],["Associated leg weakness", "Spinal imaging"],["Severe itch disturbing sleep", "Gabapentin at night"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Chronic itch, skin thickening, sleep disturbance.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review response at 4–8 weeks.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Chronic itchy upper-back patch", [F.s("No primary rash; neurological check"), F.a, F.d("Notalgia pattern?"), F.b([["Yes", F.e("Topicals, physio → gabapentin")], ["No", F.e("Biopsy/KOH for other causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Repeated steroid creams", "Atrophy, no benefit", "Recognise neuropathic itch"],["Missing spinal signs", "Missed myelopathy", "Neurological exam"],["Missing MEN2A in young familial cases", "Missed thyroid cancer", "Family history"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Nerves involved?", "Posterior rami of T2–T6.")}
${qa("Intern/MO", "Skin finding?", "Hyperpigmented patch medial to scapula.")}
${qa("Specialist", "Systemic options?", "Gabapentin, pregabalin, antidepressants.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Notalgia paresthetica review: presentation, pathophysiology and treatment (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/36826171/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Neuropathic itch from nerve impingement review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11742002" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Mechanism, nerves, treatments", "<span class='warn'>Search summary</span>", "Reviews"],["Location detail, MEN2A, physical therapies", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "notcalc"]], "qc")}
` }
]
});
