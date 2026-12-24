/* Proptosis (exophthalmos): approach — NEW (batch N-362, 22 Dec 2026). Related: thyroid-eye-disease, orbital-cellulitis, cavernous-sinus-thrombosis, idiopathic-orbital-inflammation, dural-arteriovenous-fistula, childhood-solid-tumours, diplopia-approach, thyroid-adult, eye-injury, contact-lens-complications. Sources (search summaries): MSD/Merck Manual Professional Proptosis (adults: Graves commonest unilateral and bilateral; children: orbital cellulitis; acute unilateral → infection or vascular — haemorrhage, fistula, cavernous sinus thrombosis; 2–3 weeks → inflammation/pseudotumour; slower → tumour; red flags pain, visual loss, diplopia, fever, pulsation, neonatal; exophthalmometry normal < 20 mm; CT/MRI; TFT; embolisation for CCF); PMC5534452, PMC7204542 (unilateral vs bilateral differentials); Moran CORE; Iowa EyeRounds TED workup. Paediatric tumours, optic neuropathy/exposure recalled, marked. Calculator: proptcalc. */
registerPage({
id: "proptosis-approach",
title: "Proptosis (exophthalmos): approach",
subtitle: "Commonest causes (via search summary): Adults: thyroid eye disease, for both unilateral and bilateral proptosis; Children: orbital cellulitis (unilateral); Acute unilateral: infection or vascular (haemorrhage, carotid-cavernous fistula, cavernous sinus thrombosis); Onset over 2–3 weeks: inflammation; slow onset: tumour; Red flags: pain, visual loss, diplopia, fever, pulsation, neonate. Assessment: Exophthalmometry: abnormal above about 20 mm, or asymmetry of 2 mm or more; CT or MRI of the orbits; TFT if thyroid disease is suspected; Recalled: neuroblastoma metastasis and rhabdomyosarcoma in children; check for optic neuropathy and exposure keratopathy.",
age: "All ages", specs: ["eye","endo","emerg"],
keywords: ["proptosis","exophthalmos","bulging eye","thyroid eye disease","orbital cellulitis","carotid cavernous fistula","pulsatile proptosis","exophthalmometry","orbital tumour","rhabdomyosarcoma","optic neuropathy","orbital CT MRI"],
related: ["thyroid-eye-disease","orbital-cellulitis","cavernous-sinus-thrombosis","idiopathic-orbital-inflammation","dural-arteriovenous-fistula","childhood-solid-tumours","diplopia-approach","thyroid-adult","eye-injury","contact-lens-complications"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A bulging eye in an adult is usually thyroid eye disease — even when one-sided — and in a child is usually orbital cellulitis, but sudden onset suggests infection, bleeding or a carotid-cavernous fistula (listen for a bruit, look for pulsation and red dilated vessels), while slow progression suggests a tumour: measure protrusion, check vision, colour vision, pupils and eye movements, request thyroid tests and orbital CT or MRI, and send the same day if vision is falling, there is fever, pain or pulsation, or the cornea is exposed.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Adult</h4><p>Thyroid eye disease.</p></div>
<div><h4>Child</h4><p>Orbital cellulitis.</p></div>
<div><h4>Sudden</h4><p>Infection, vascular.</p></div>
<div><h4>Slow</h4><p>Tumour.</p></div>
<div><h4>Measure</h4><p>&gt; 20 mm or 2 mm diff.</p></div>
<div><h4>Urgent</h4><p>Vision ↓, pulsation.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, CT orbits is available at JDWNRH and regional referral hospitals; thyroid function tests are widely available, and children with fever and proptosis need IV antibiotics and urgent referral ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Sign, not a diagnosis (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Increased orbital volume: muscle/fat swelling, mass, venous congestion.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>CT vs MRI first.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Lid retraction, chemosis, diplopia, pain, bruit, visual change.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Pseudoproptosis (high myopia, lid retraction, contralateral enophthalmos).</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Exophthalmometry, visual acuity, colour vision, RAPD; TFT, TRAb; CT/MRI orbits; CTA/DSA for fistula.</li></ul>
` },

{ id: "staging", title: "Proptosis tool", html: `
<p>Enter measurements: the tool gives likely cause and urgency.</p>
<div class="calc" data-calc="proptcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Treat cause; protect cornea and optic nerve.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("carbimazole")} for hyperthyroidism; ${dr("methylprednisolone")} IV for active TED with sight threat; ${dr("ceftriaxone")} for orbital cellulitis.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: rhabdomyosarcoma, neuroblastoma, cellulitis.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Pulsatile proptosis after head injury", "CCF — CTA, interventional radiology"],["TED with falling colour vision", "Optic neuropathy — IV steroids urgently"],["Child, rapid proptosis, no fever", "Image urgently — tumour"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Exposure keratopathy, optic neuropathy, diplopia.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Ophthalmology/orbit clinic.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Proptosis", [F.s("Measure; vision, pupils, movements"), F.a, F.d("Acute, painful, vision loss or pulsatile?"), F.b([["Yes", F.e("Same-day imaging + ophthalmology")], ["No", F.e("TFT, elective orbital imaging")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Unilateral = tumour assumed", "TED commonest", "TFT, TRAb"],["No colour vision test", "Missed optic neuropathy", "Test"],["Ignoring bruit", "Missed CCF", "Auscultate"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest adult cause?", "Thyroid eye disease.")}
${qa("Intern/MO", "Child + fever?", "Orbital cellulitis.")}
${qa("Specialist", "Pulsatile?", "Carotid-cavernous fistula.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">MSD Manual proptosis (via search summary). <a href="https://www.msdmanuals.com/professional/eye-disorders/symptoms-of-ophthalmic-disorders/proptosis" target="_blank" rel="noopener">MSD</a></li>
<li id="ref-2">Proptosis review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5534452/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">EyeRounds TED workup (via search summary). <a href="https://webeye.ophth.uiowa.edu/eyeforum/tutorials/thyroid-eye-disease/3-TED-workup-and-diagnosis.htm" target="_blank" rel="noopener">Iowa</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Causes, red flags, measurement", "<span class='warn'>Search summary</span>", "MSD"],["Paediatric tumours", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "proptcalc"]], "qc")}
` }
]
});
