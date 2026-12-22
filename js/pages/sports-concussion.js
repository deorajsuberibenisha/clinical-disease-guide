/* Concussion in sport and daily life — NEW (batch N-143, 22 Dec 2026). Related: headinjury-adult, headinjury-child, headache-adult, vertigo-adult, depression-adult, chronic-subdural-adult. Sources (search summaries): Patricios JS et al. Consensus statement on concussion in sport: the 6th International Conference on Concussion in Sport, Amsterdam 2022 (Br J Sports Med 2023;57:695–711; PubMed 37316210): SCAT6/Child SCAT6/CRT6 in first 72 h–1 week; 24–48 h relative rest; early light activity, reduced screen time; return-to-sport steps 1–3 (rehab, mild symptoms ≤ 2/10 &lt; 1 h allowed) and 4–6 (sport); average return to sport ~20 days, return to learn ~8 days; symptoms &gt; 4 weeks need multimodal assessment. Paediatric Amsterdam summary (PubMed 38044802). Red-flag list and CT rules from head injury pages (marked). Calculator: rtpsteps. */
registerPage({
id: "sports-concussion",
title: "Concussion in sport and daily life",
subtitle: "A brain injury from a blow to the head or body causing headache, dizziness, confusion or memory problems, with normal imaging. Remove the player from play, screen for red flags needing CT, rest relatively for 24–48 hours, then return to learning and sport step by step.",
age: "Children and adults", specs: ["neuro","emerg","ortho","paeds"],
keywords: ["concussion","sport concussion","mild traumatic brain injury","SCAT6","return to play","return to learn","post-concussion symptoms"],
related:["headinjury-adult","headinjury-child","headache-adult","vertigo-adult","depression-adult","chronic-subdural-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">"If in doubt, sit them out." After 24–48 h of relative rest, early light activity helps recovery; return to sport follows six graded steps — average 20 days; return to learn about 8 days.${r(1)}</p>
<div class="glance">
<div><h4>Remove</h4><p>From play.</p></div>
<div><h4>Red flags</h4><p>CT.</p></div>
<div><h4>24–48 h</h4><p>Relative rest.</p></div>
<div><h4>Light activity</h4><p>Early.</p></div>
<div><h4>Learn first</h4><p>~8 days.</p></div>
<div><h4>Sport</h4><p>~20 days.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Concussion is common in archery-ground falls, football, school sports, road traffic and falls from height in Bhutan; CT is available at JDWNRH and regional referral hospitals ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Definition", html: `
<p>Traumatic brain injury from biomechanical force, causing rapid-onset short-lived neurological impairment, usually with normal structural imaging ${LB.exp()}.</p>
` },

{ id: "patho", title: "Mechanism", html: `
<p>Functional (metabolic) disturbance rather than structural damage; the recovering brain is vulnerable to a second impact.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Amsterdam 2022 replaced strict rest with early light activity;${r(1)} older advice of prolonged dark-room rest is outdated. Children may need longer and specific school plans.${r(2)}</p>
` },

{ id: "presentation", title: "Presentation", html: `
<ul><li>Headache, dizziness, nausea, blurred vision, light/noise sensitivity.</li><li>Confusion, amnesia, slowed responses, emotional change, sleep disturbance.</li><li>Loss of consciousness is not required.</li></ul>
` },

{ id: "ddx", title: "Red flags (need emergency assessment/CT)", html: `
${tbl(["Red flag", "Action"], [["Neck pain or tenderness", "Spinal precautions"],["Double vision, weakness/tingling in limbs", "Emergency"],["Severe or increasing headache, repeated vomiting", "CT"],["Seizure, deteriorating consciousness, GCS &lt; 15 at 2 h", "CT"],["Increasingly restless, agitated, combative", "CT"],["Anticoagulant, age ≥ 65, dangerous mechanism", "CT per head injury rules"]])}
<p>List as used in head injury rules and the concussion recognition tool ${LB.exp("COMPILED")}.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>CT only per head injury rules (see headinjury-adult/headinjury-child).</li><li>SCAT6 (≥ 13 y) or Child SCAT6 (8–12 y) by trained clinician within 72 h.${r(1)}</li></ul>
` },

{ id: "staging", title: "Return-to-sport steps", html: `
<p>Select the current step and symptoms: the tool gives the next step (Amsterdam 2022).</p>
<div class="calc" data-calc="rtpsteps"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Remove from play; no return the same day.</li><li>24–48 h relative rest, then light activity (walking) and reduced screen time.${r(1,2)}</li><li>Return to learn/work first, with adjustments.</li><li>Return to sport: steps 1–3 allow mild (≤ 2/10), brief (&lt; 1 h) symptom increase; steps 4–6 only when symptom-free and back at school/work; medical clearance before contact.${r(1)}</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("paracetamol")} for headache in first days; avoid sedatives and alcohol; NSAIDs only after intracranial bleed excluded ${LB.exp()}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children/adolescents: more conservative, school plan; Child SCAT6.${r(2)}</li><li>Older adults/anticoagulated: low threshold for CT; delayed subdural.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["School footballer dazed after header, wants to continue", "Remove; no same-day return"],["Teenager with headaches 6 weeks later", "Persistent symptoms — multimodal assessment"],["Archer fell, on warfarin, mild headache", "CT"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Persisting post-concussion symptoms (&gt; 4 weeks), second impact syndrome, missed bleed, mood disorder.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review at 1–2 weeks; symptoms &gt; 4 weeks need multimodal assessment (vestibular, cervical, mood, sleep).${r(1)}</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Suspected concussion", [F.s("Remove from play"), F.a, F.d("Red flags?"), F.b([["Yes", F.e("Emergency/CT")], ["No", F.e("24–48 h relative rest → light activity → learn → graded sport")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Same-day return", "Second impact risk", "Never"],["Prolonged strict rest", "Slower recovery", "Early light activity"],["Ignoring school", "Academic decline", "Return-to-learn plan"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Is loss of consciousness required?", "No.")}
${qa("Intern/MO", "Rest duration?", "24–48 h relative rest, then light activity.")}
${qa("Specialist", "Persistent symptoms threshold?", "&gt; 4 weeks — multimodal assessment.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Patricios JS et al. Consensus statement on concussion in sport: 6th International Conference, Amsterdam 2022. Br J Sports Med 2023;57:695–711 (PubMed 37316210) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/37316210/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Pediatric sport-related concussion: recommendations from the Amsterdam consensus statement 2023 (PubMed 38044802) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/38044802/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Amsterdam 2022", "<span class='warn'>Search summary</span>", "Steps, timing"],["Red flag list", "<span class='warn'>Compiled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "rtpsteps"]], "qc")}
` }
]
});
