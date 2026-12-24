/* Scapular winging (long thoracic, spinal accessory and dorsal scapular nerve palsy) — NEW (batch N-297, 22 Dec 2026). Related: brachial-plexopathy, shoulder-adult, rotator-cuff-disorders, nerve-conduction-emg, neuromuscular-child, radial-peroneal-nerve-palsy, shoulder-dislocation, hnpp, multifocal-motor-neuropathy, neuropathic-pain. Sources: no search run this batch — recalled from orthopaedic and neurology reviews (Martin RM, Fish DE 2008 "Scapular winging: anatomical review, diagnosis, and treatments"; Meininger AK et al. 2011 JAAOS; Srikumaran U et al. JBJS 2014 on scapular winging), marked. Calculator: wingcalc. */
registerPage({
id: "winged-scapula",
title: "Scapular winging (long thoracic, spinal accessory and dorsal scapular nerve palsy)",
subtitle: "Abnormal prominence of the medial or lateral scapular border (recalled; orthopaedic and neurology reviews). Types: Medial winging: serratus anterior weakness from long thoracic nerve palsy (C5–C7). Causes: heavy backpacks, sport (throwing, weightlifting), surgery (mastectomy with axillary dissection, first rib resection, chest drains), trauma, neuralgic amyotrophy (Parsonage–Turner), and facioscapulohumeral dystrophy (often bilateral); Lateral winging: trapezius weakness from spinal accessory nerve injury (classically iatrogenic after posterior triangle lymph node biopsy or neck dissection), with shoulder drop and difficulty abducting above 90°. Rhomboid weakness from dorsal scapular nerve palsy is rarer; Examination: wall push-up (medial winging accentuated); resisted abduction or external rotation (lateral); trapezius shrug; look for wasting, other muscles and facial weakness (FSHD). Investigations: EMG/NCS (after 3–4 weeks); MRI or ultrasound when a mass or injury is suspected; CK and genetics if dystrophy is suspected. Management: Most long thoracic palsies recover in 6–24 months: activity modification, physiotherapy (scapular stabilisation), with or without a scapular brace; Spinal accessory injury: early exploration and repair (within 6 months) if iatrogenic transection is likely; Persistent winging after 12–24 months: tendon transfer (pectoralis major to the scapula for serratus palsy; Eden–Lange transfer for trapezius palsy) or nerve transfer; scapulothoracic fusion for FSHD;",
age: "Adolescents and adults", specs: ["ortho","neuro"],
keywords: ["winged scapula","scapular winging medial lateral","long thoracic nerve palsy serratus anterior","spinal accessory nerve injury neck biopsy","trapezius palsy shoulder drop","wall push-up test","Parsonage-Turner neuralgic amyotrophy","facioscapulohumeral dystrophy bilateral winging","Eden-Lange transfer","pectoralis major transfer serratus","backpack palsy","dorsal scapular nerve rhomboid"],
related: ["brachial-plexopathy","shoulder-adult","rotator-cuff-disorders","nerve-conduction-emg","neuromuscular-child","radial-peroneal-nerve-palsy","shoulder-dislocation","hnpp","multifocal-motor-neuropathy","neuropathic-pain"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A prominent scapula on wall push-up (medial winging) points to serratus anterior/long thoracic nerve palsy, while shoulder drop with lateral winging and weak shrug after a neck lymph node biopsy points to spinal accessory nerve injury — confirm with EMG, treat most long thoracic palsies conservatively (6–24 months), explore iatrogenic accessory injuries early, and consider tendon transfer for persistent winging; bilateral winging with facial weakness suggests FSHD.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Medial</h4><p>Serratus, LTN.</p></div>
<div><h4>Lateral</h4><p>Trapezius, CN XI.</p></div>
<div><h4>Test</h4><p>Wall push-up.</p></div>
<div><h4>Confirm</h4><p>EMG.</p></div>
<div><h4>Most</h4><p>Recover.</p></div>
<div><h4>Bilateral</h4><p>Think FSHD.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, carrying heavy loads on the back and shoulders (farm work, porters) can cause long thoracic nerve palsy; physiotherapy is available at regional hospitals, and suspected spinal accessory nerve injury after neck surgery should be referred to JDWNRH promptly ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Often missed cause of shoulder pain and weakness ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Loss of scapular stabilisers disrupts scapulohumeral rhythm.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Timing of surgery.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Shoulder ache, weakness overhead, visible winging, shoulder drop.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Rotator cuff disease, scapular dyskinesis, osteochondroma, FSHD.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>EMG/NCS, MRI/US, CK, FSHD genetics.</li></ul>
` },

{ id: "staging", title: "Scapular winging tool", html: `
<p>Tick features: the tool suggests the nerve and plan.</p>
<div class="calc" data-calc="wingcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Physiotherapy, bracing, nerve repair, tendon transfer.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("paracetamol")}; ${dr("ibuprofen")}; neuralgic amyotrophy: early ${dr("prednisolone")} sometimes.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Post-mastectomy: LTN injury.</li><li>Athletes: graded return.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Shoulder drop after neck node biopsy", "EMG; early nerve exploration"],["Severe shoulder pain then winging", "Neuralgic amyotrophy"],["Bilateral winging + facial weakness", "FSHD genetics"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Chronic pain, adhesive capsulitis, impingement.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>EMG at 3–6 months to track reinnervation.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Scapular winging", [F.s("Direction + wall push-up"), F.a, F.d("Medial?"), F.b([["Yes", F.e("LTN/serratus — EMG, physio")], ["No", F.e("CN XI/trapezius — EMG; repair if iatrogenic")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating as rotator cuff", "Missed nerve", "Look at scapula"],["Delaying CN XI repair", "Poor outcome", "Explore early"],["Missing FSHD", "Wrong counselling", "Check face"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Nerve to serratus anterior?", "Long thoracic (C5–C7).")}
${qa("Intern/MO", "Iatrogenic CN XI injury cause?", "Posterior triangle node biopsy.")}
${qa("Specialist", "Transfer for trapezius palsy?", "Eden–Lange.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Martin RM, Fish DE. Scapular winging (2008) (recalled, not searched). <a href="https://pubmed.ncbi.nlm.nih.gov/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Meininger AK et al. JAAOS 2011 (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">Srikumaran U et al. JBJS 2014 (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["All content", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "wingcalc"]], "qc")}
` }
]
});
