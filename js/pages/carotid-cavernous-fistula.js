/* Carotid-cavernous fistula — NEW (batch N-416, 22 Dec 2026). Related: proptosis-approach, dural-arteriovenous-fistula, headinjury-adult, ocular-motor-palsies, glaucoma, redeye-adult, thyroid-eye-disease, orbital-cellulitis, cavernous-sinus-thrombosis, unruptured-intracranial-aneurysm. Sources (search summaries): PMC10370662 (direct CCF — coil techniques, presentation); PMC6350871; PubMed 19458580 (endovascular techniques), 17167622 (pathogenesis, routes); StatPearls NBK535409 (Barrow classification, direct vs indirect); Frontiers Neurol 2025 16-year series (PMC12417146 — gold standard, 87.3% type A, agents); PMC11623852 (complications); PMC1656855; Thieme. Demographics, causes, onset, clinical signs, danger signs, imaging, manual compression, IOP care, radiosurgery recalled, marked. Calculator: ccfcalc. */
registerPage({
id: "carotid-cavernous-fistula",
title: "Carotid-cavernous fistula",
subtitle: "Reviews and series (via search summary): Barrow classification — type A direct ICA–cavernous sinus; B dural ICA branches; C dural ECA branches; D both ICA and ECA meningeal branches (Tomsick D1 unilateral, D2 bilateral); direct (A) vs indirect/dural (B–D); presentation — visual impairment, proptosis, chemosis, scleral injection; endovascular embolisation gold standard (16-year series: 87.3% type A) — transarterial/transvenous, detachable coils, liquid embolics (cyanoacrylate), covered stents; goal occlude fistula preserving ICA; complications rare — ophthalmoplegia, central retinal vein occlusion, ophthalmic artery occlusion, stroke. Recalled: direct — young men after head trauma (or ruptured cavernous ICA aneurysm, Ehlers–Danlos), sudden severe symptoms; indirect — older women (hypertension, diabetes, pregnancy), insidious, may mimic chronic conjunctivitis/thyroid eye disease; signs — pulsatile proptosis, orbital bruit (patient hears whooshing), arterialised \"corkscrew\" episcleral vessels, chemosis, raised IOP, cranial nerve palsies (VI most), dilated superior ophthalmic vein on CT/MRI; danger signs — vision loss, cortical venous drainage (haemorrhage risk), rapidly progressive proptosis, epistaxis (sphenoid), raised ICP; DSA definitive; management — indirect low-flow may close spontaneously or with manual carotid–jugular compression (contralateral hand, minutes several times daily, avoid in atherosclerosis); IOP lowering drops; lubrication; radiosurgery for residual dural fistula.",
age: "Young adults (direct, trauma); older women (indirect)", specs: ["neuro","nsurg","eye","emerg"],
keywords: ["carotid cavernous fistula","ccf","pulsatile proptosis","orbital bruit","corkscrew episcleral vessels","chemosis after head injury","dural cavernous sinus fistula","red eye not responding to treatment","dilated superior ophthalmic vein"],
related: ["proptosis-approach","dural-arteriovenous-fistula","headinjury-adult","ocular-motor-palsies","glaucoma","redeye-adult","thyroid-eye-disease","orbital-cellulitis","cavernous-sinus-thrombosis","unruptured-intracranial-aneurysm"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A red, bulging eye with swollen conjunctiva, a whooshing noise in the head, double vision and corkscrew-shaped dilated surface vessels — suddenly after head injury (direct fistula) or gradually in an older woman (indirect/dural fistula) — suggests a carotid-cavernous fistula; CT/MR angiography shows a dilated superior ophthalmic vein and catheter angiography confirms; refer urgently for endovascular closure if vision is falling, pressure is high, or there is cortical venous drainage.${r(1,2)}</p>
<div class="glance">
<div><h4>Eye</h4><p>Pulsatile proptosis.</p></div>
<div><h4>Sound</h4><p>Bruit.</p></div>
<div><h4>Vessels</h4><p>Corkscrew.</p></div>
<div><h4>Direct</h4><p>Trauma.</p></div>
<div><h4>Image</h4><p>Dilated SOV.</p></div>
<div><h4>Treat</h4><p>Embolisation.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, post-traumatic red proptosed eye with bruit needs CT angiography at JDWNRH and urgent referral abroad for endovascular treatment; meanwhile lower eye pressure (${dr("timolol")}, ${dr("acetazolamide")}) and lubricate the eye ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Direct fistulas follow ~0.2% of craniofacial trauma (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Arterial blood enters the cavernous sinus, reversing flow into orbital veins (venous congestion, raised IOP, ischaemia) and sometimes cortical veins (haemorrhage risk).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Choice of transarterial vs transvenous route and embolic agent.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Proptosis (pulsatile), chemosis, injection, bruit.</li><li>Diplopia (VI, III, IV palsies), raised IOP, visual loss.</li><li>Headache, retro-orbital pain.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Thyroid eye disease", "Lid retraction, enlarged muscles, no bruit"],["Orbital cellulitis", "Fever, pain on movement"],["Cavernous sinus thrombosis", "Septic, bilateral, cranial nerve palsies"],["Chronic conjunctivitis", "No proptosis/vessel arterialisation"],["Orbital tumour", "Gradual, mass on imaging"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>CT/CTA or MRI/MRA (dilated SOV, enlarged muscles).</li><li>Digital subtraction angiography (definitive).</li><li>IOP, acuity, fields, ocular motility.</li></ul>
` },

{ id: "staging", title: "CCF tool", html: `
<p>Enter IOP and acuity with findings: the tool assesses urgency.</p>
<div class="calc" data-calc="ccfcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Urgent endovascular closure for vision loss, high IOP, cortical venous drainage, haemorrhage.${r(1,2)}</li><li>Direct fistulas: coils/covered stent, preserve ICA.</li><li>Low-risk indirect: observation, manual compression, IOP-lowering drops.</li><li>Lubricants, eye protection; radiosurgery for residual.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>IOP-lowering: ${dr("timolol")}, ${dr("acetazolamide")}; avoid prostaglandin analogues (may worsen congestion — recalled).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: indirect fistulas may appear/worsen.</li><li>Ehlers–Danlos: spontaneous direct fistulas, fragile vessels.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Rapid vision loss", "Emergency embolisation"],["Massive epistaxis after head injury", "Possible ICA injury — angiography"],["Mild indirect fistula", "Observe, compression, review"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Vision loss, glaucoma, CRVO, cranial nerve palsy, intracranial haemorrhage, stroke.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Ophthalmology weekly initially; angiography after treatment.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Red proptosed eye + bruit", [F.s("CTA/MRA; IOP, acuity"), F.a, F.d("High-risk features?"), F.b([["Yes", F.e("Urgent endovascular closure")], ["No", F.e("Observe/compression, IOP control")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating as conjunctivitis", "Missed fistula", "Listen for bruit, look for corkscrew vessels"],["Ignoring cortical drainage", "Haemorrhage", "Angiography"],["Compression in carotid disease", "Stroke", "Check carotids"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classic triad?", "Pulsatile proptosis, chemosis, orbital bruit.")}
${qa("Intern/MO", "Imaging sign?", "Dilated superior ophthalmic vein.")}
${qa("Specialist", "Barrow type A?", "Direct ICA–cavernous sinus fistula.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">StatPearls. Carotid-cavernous fistula (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK535409" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">Endovascular management of CCF: 16-year analysis (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12417146/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Barrow classification, endovascular treatment, complications", "<span class='warn'>Search summary</span>", "Reviews/series"],["Demographics, signs, danger features, compression", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "ccfcalc"]], "qc")}
` }
]
});
