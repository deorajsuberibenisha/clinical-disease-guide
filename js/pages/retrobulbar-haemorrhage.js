/* Retrobulbar haemorrhage (orbital compartment syndrome) — NEW (batch N-378, 22 Dec 2026). Related: eye-injury, maxillofacial-fractures, orbital-cellulitis, trauma-adult, headinjury-adult, eye-pain-approach, chemical-eye-injury, glaucoma, ocular-motor-palsies, idiopathic-orbital-inflammation. Sources (search summaries): Lateral canthotomy and cantholysis reviews (PubMed 25524455, 17637149); visual outcomes after LCC (PubMed 31693632 — benefit beyond 3 h); Sydney Eye Hospital retrobulbar haemorrhage clinical practice guideline (indications, no imaging delay); AAO EyeWiki retrobulbar haemorrhage. Causes, time window, IOP threshold, adjunct drugs recalled, marked. Calculator: rbhcalc. */
registerPage({
id: "retrobulbar-haemorrhage",
title: "Retrobulbar haemorrhage (orbital compartment syndrome)",
subtitle: "Clinical guideline and reviews (via search summary): bleeding behind the eye raises orbital pressure and compresses the central retinal artery and optic nerve; painful proptosis with reduced vision and/or a relative afferent pupillary defect is an indication for immediate lateral canthotomy and cantholysis; diagnosis is clinical — imaging must not delay decompression; other signs — tense orbit, raised IOP, restricted eye movements, vomiting, globe tenting on CT; visual recovery possible even beyond the classic window, so decompress regardless of time since injury. Recalled: causes — facial/orbital trauma, orbital/sinus/eyelid surgery, retrobulbar/peribulbar injections, anticoagulation, spontaneous; irreversible optic nerve ischaemia may begin after about 90–120 minutes; IOP > 40 mmHg with signs supports decompression; adjuncts — IV acetazolamide, mannitol, steroids, head up, do not delay; ophthalmology/maxillofacial urgent; reverse anticoagulation;",
age: "Adults and children (trauma, after surgery)", specs: ["eye","emerg","surg"],
keywords: ["retrobulbar haemorrhage","orbital compartment syndrome","lateral canthotomy","cantholysis","proptosis after trauma","tense orbit","vision loss after facial injury","orbital haematoma","RAPD trauma","retrobulbar hemorrhage"],
related: ["eye-injury","maxillofacial-fractures","orbital-cellulitis","trauma-adult","headinjury-adult","eye-pain-approach","chemical-eye-injury","glaucoma","ocular-motor-palsies","idiopathic-orbital-inflammation"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">After a blow to the face, eye or sinus surgery or an eye injection, a painful bulging eye that is rock-hard with falling vision or a sluggish pupil is a retrobulbar haemorrhage threatening blindness — do not wait for a scan: release the pressure immediately with lateral canthotomy and cantholysis, give acetazolamide, sit the patient up, reverse anticoagulation and get urgent ophthalmology help; decompression can help even when delayed.${r(1,2)}</p>
<div class="glance">
<div><h4>Signs</h4><p>Proptosis, tense orbit.</p></div>
<div><h4>Danger</h4><p>Vision loss, RAPD.</p></div>
<div><h4>Diagnosis</h4><p>Clinical.</p></div>
<div><h4>Action</h4><p>Canthotomy now.</p></div>
<div><h4>Adjunct</h4><p>Acetazolamide.</p></div>
<div><h4>Never</h4><p>Wait for CT.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, emergency doctors at district hospitals may need to perform lateral canthotomy themselves before referral; keep a canthotomy kit and protocol in the emergency department ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare (under 1% of orbital trauma) but blinding if untreated (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>The orbit is a closed compartment limited by the septum and canthal tendons; blood raises pressure, causing ischaemia of the optic nerve and retina.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Time window for benefit; IOP threshold.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Severe pain, proptosis, tense eyelids, subconjunctival haemorrhage.</li><li>Reduced vision, RAPD, restricted movements, high IOP.</li><li>Nausea/vomiting.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Orbital cellulitis, carotid-cavernous fistula, orbital emphysema, globe rupture (do not press), simple periorbital haematoma.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Visual acuity, pupils, IOP (if globe intact), movements.</li><li>CT orbits after decompression.</li></ul>
` },

{ id: "staging", title: "Orbit tool", html: `
<p>Enter findings: the tool decides on decompression.</p>
<div class="calc" data-calc="rbhcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Immediate lateral canthotomy and inferior cantholysis (± superior).${r(1,2)}</li><li>Acetazolamide 500 mg IV, mannitol, dexamethasone as adjuncts.</li><li>Head up, analgesia, antiemetic.</li><li>Reverse anticoagulation; urgent ophthalmology/maxillofacial.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("acetazolamide")}; ${dr("mannitol")}; ${dr("dexamethasone")}; ${dr("ondansetron")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: hard to examine — low threshold.</li><li>Anticoagulated: high risk.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Proptosis and RAPD 4 h after injury", "Decompress anyway"],["Unconscious patient, tense proptosed eye", "IOP; decompress if high"],["Suspected globe rupture", "No pressure; shield, ophthalmology"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Permanent blindness, canthal malposition.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Ophthalmology review; canthal repair if needed.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Proptosis after trauma", [F.s("Vision, RAPD, IOP"), F.a, F.d("Vision threatened?"), F.b([["Yes", F.e("Canthotomy now")], ["No", F.e("Monitor, CT, ophthalmology")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Waiting for CT", "Blindness", "Clinical diagnosis"],["Canthotomy without cantholysis", "No decompression", "Cut the tendon"],["Missing in unconscious", "Late detection", "Check pupils/orbit"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Key signs?", "Proptosis, pain, reduced vision, RAPD.")}
${qa("Intern/MO", "Immediate treatment?", "Lateral canthotomy and cantholysis.")}
${qa("Specialist", "Role of CT?", "Not before decompression when vision threatened.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Lateral canthotomy and cantholysis (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/25524455/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Retrobulbar haemorrhage guideline, Sydney Eye Hospital (via search summary). <a href="https://eyeandear.org.au/wp-content/uploads/2021/11/Retrobulbar-Haemorrhage-Clinical-Practice-Guideline1.pdf" target="_blank" rel="noopener">Eye and Ear</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Indications, no imaging delay, timing", "<span class='warn'>Search summary</span>", "Guideline, reviews"],["IOP threshold, adjuncts", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "rbhcalc"]], "qc")}
` }
]
});
