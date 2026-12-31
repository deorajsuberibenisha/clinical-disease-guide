/* Brachioradial pruritus — NEW (batch N-403, 22 Dec 2026). Related: notalgia-paraesthetica, generalised-pruritus, cervical-spondylotic-myelopathy, neckpain-adult, photodermatoses, neuropathic-pain, small-fibre-neuropathy, sciatica-radiculopathy, eczema, thoracic-outlet-syndrome. Sources (search summaries): PMC11742002 (nerve impingement mechanism; topical and systemic treatment, off-label); Am J Clin Dermatol 2024 (s40257-024-00898-5); Acta Derm Venereol 2018 (10.2340/00015555-2789 — BRP vs NP comparison, cold relief, capsaicin response); MDedge Cutis case (ice-pack sign nearly pathognomonic, gabapentin higher doses); PMC9955802, PMC8896843. Site detail, sun cofactor, demographics, imaging findings, tumour caveat, sun protection and physical/surgical options recalled, marked. Calculator: brpcalc. */
registerPage({
id: "brachioradial-pruritus",
title: "Brachioradial pruritus",
subtitle: "Reviews (via search summary): neuropathic itch of the forearm thought to involve cervical spinal cord or spinal ganglia compression at C5–C6, sometimes with sun exposure as cofactor; part of nerve-impingement itch group with notalgia paraesthetica; paraesthesia and dysaesthesia; ice-pack sign (relief with cold) nearly pathognomonic though sensation returns after removal; topical menthol, capsaicin, lidocaine for mild; gabapentin (most effective at higher doses), pregabalin, antidepressants for moderate–severe (off-label); differs from NP in clinical presentation and capsaicin response. Recalled: itch, burning or stinging of dorsolateral forearms (over brachioradialis), often bilateral, sometimes upper arms/shoulders; worse in summer/after sun; no primary rash, excoriations; middle-aged fair-skinned people in sunny climates; cervical spine imaging — degenerative disc disease/foraminal stenosis common; rarely cervical tumour; sun protection; physiotherapy, cervical traction; amitriptyline; surgery rarely for cord compression.",
age: "Middle-aged adults", specs: ["derm","neuro"],
keywords: ["brachioradial pruritus","itchy forearms","forearm itch sun","ice pack sign itch","c5 c6 itch","neuropathic itch arm","burning itchy arms summer","cervical spine itch"],
related: ["notalgia-paraesthetica","generalised-pruritus","cervical-spondylotic-myelopathy","neckpain-adult","photodermatoses","neuropathic-pain","small-fibre-neuropathy","sciatica-radiculopathy","eczema","thoracic-outlet-syndrome"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Intense itching, burning or stinging on the outer forearms (often both), worse after sun exposure and strikingly relieved by an ice pack, with no rash other than scratch marks, is brachioradial pruritus — a nerve itch linked to C5–C6 neck nerve compression; protect from sun, use cooling, menthol, capsaicin or lidocaine, treat neck problems with physiotherapy, and use gabapentin, pregabalin or amitriptyline for severe itch; image the cervical spine if there are neurological signs or atypical features.${r(1,2)}</p>
<div class="glance">
<div><h4>Where</h4><p>Outer forearms.</p></div>
<div><h4>Trigger</h4><p>Sun.</p></div>
<div><h4>Sign</h4><p>Ice-pack relief.</p></div>
<div><h4>Cause</h4><p>C5–C6.</p></div>
<div><h4>Topical</h4><p>Menthol, capsaicin.</p></div>
<div><h4>Oral</h4><p>Gabapentin.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, high-altitude sun exposure may worsen forearm itch in farmers and outdoor workers; advise sleeves and sunscreen, physiotherapy for neck problems, and ${dr("gabapentin")} or ${dr("amitriptyline")} for severe cases; image the neck at a referral hospital if weakness or numbness ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common in sunny climates; often misdiagnosed as eczema or photodermatitis (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Cervical nerve root impingement (C5–C6) causes sensory neuropathy; UV exposure may further damage cutaneous nerves and trigger itch.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Relative roles of spine disease and sun damage are debated.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Itch, burning, tingling of dorsolateral forearms, sometimes upper arms/shoulders.</li><li>Bilateral or unilateral; worse in summer/evenings.</li><li>Ice-pack sign; excoriations only.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Photodermatitis/polymorphic light eruption", "Visible rash after sun"],["Eczema", "Eczematous plaques"],["Cervical radiculopathy", "Pain, weakness, reflex changes"],["Generalised pruritus (systemic)", "Widespread itch, abnormal bloods"],["Scabies", "Burrows, others affected"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical; neurological examination.</li><li>Cervical spine X-ray/MRI if neurological signs, unilateral severe or refractory symptoms.</li><li>Bloods if itch generalised (FBC, renal, liver, thyroid, glucose).</li></ul>
` },

{ id: "staging", title: "BRP tool", html: `
<p>Tick the findings: the tool suggests diagnosis and next steps.</p>
<div class="calc" data-calc="brpcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Sun protection (sleeves, sunscreen); ice packs, menthol creams.${r(1,2)}</li><li>Topical capsaicin or ${dr("lignocaine_gel")}.</li><li>Physiotherapy, posture, cervical exercises.</li><li>${dr("gabapentin")} (higher doses often needed), pregabalin, ${dr("amitriptyline")}.</li><li>Surgery only for significant cervical compression.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Antihistamines and topical steroids are usually ineffective.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Outdoor workers: sun protection crucial.</li><li>Older adults: cervical spondylosis common — look for myelopathy.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["'Eczema' on forearms not responding to steroid", "Ask about ice-pack relief — BRP"],["Unilateral BRP with hand weakness", "MRI cervical spine"],["Severe nightly itch", "Gabapentin at night"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Chronic excoriations, sleep disturbance, rarely missed cervical tumour.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review after 4–8 weeks of treatment.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Forearm itch without rash", [F.s("Ice-pack sign? Neuro exam"), F.a, F.d("Neurological signs?"), F.b([["Yes", F.e("Cervical MRI")], ["No", F.e("Sun protection, topicals, gabapentin")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating as eczema", "No benefit", "Look for neuropathic features"],["Ignoring neck symptoms", "Missed compression", "Neuro exam"],["Low-dose gabapentin abandoned", "Undertreatment", "Titrate"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classic bedside sign?", "Ice-pack sign.")}
${qa("Intern/MO", "Nerve roots implicated?", "C5–C6.")}
${qa("Specialist", "Most effective oral drug reported?", "Gabapentin.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Neuropathic itch from nerve impingement review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11742002" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Brachioradial pruritus vs notalgia paraesthetica, Acta Derm Venereol 2018 (via search summary). <a href="https://www.medicaljournals.se/acta/content/html/10.2340/00015555-2789" target="_blank" rel="noopener">Acta DV</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Mechanism, ice-pack sign, treatments", "<span class='warn'>Search summary</span>", "Reviews/case reports"],["Site, sun cofactor, imaging", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "brpcalc"]], "qc")}
` }
]
});
