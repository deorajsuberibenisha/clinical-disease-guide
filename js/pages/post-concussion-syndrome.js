/* Persisting post-concussion symptoms — NEW (batch N-376, 22 Dec 2026). Related: sports-concussion, headinjury-adult, headinjury-child, medication-overuse-headache, vertigo-adult, insomnia-adult, depression-adult, ptsd-adult, whiplash-injury, tension-type-headache. Sources (search summaries): BC Guideline Concussion/mTBI 2024 (relative rest 24–48 h, gradual return); Ontario Neurotrauma Foundation guideline (vestibular rehab level A); JAMA Netw Open 2021 meta-analysis (weak recommendations, graded exercise); neurology review PubMed 34817719 (multimodal options); persistence 10–30% at 3 months. Symptom list, risk factors, red flags, return-to-school/sport recalled, marked. Calculator: pcscalc. */
registerPage({
id: "post-concussion-syndrome",
title: "Persisting post-concussion symptoms",
subtitle: "Relative rest for 24–48 hours then a gradual return to activity even with mild residual symptoms (BC guideline 2024); graded exertion after acute symptoms settle (consensus, largely expert opinion); vestibular rehabilitation for vestibular dysfunction after mild TBI (Ontario guideline, level A); multimodal care for persistent symptoms — education, sub-symptom-threshold aerobic exercise, cervical physiotherapy, vestibular and vision therapy, CBT, cognitive rehabilitation, medicines for specific symptoms; about 10–30% still symptomatic at 3 months (via search summary). Recalled: symptoms — headache, dizziness, fatigue, poor concentration, memory problems, irritability, sleep disturbance, light/noise sensitivity, low mood; risk — previous concussion, migraine, anxiety/depression, female, high early symptom load; exclude structural injury (red flags: worsening headache, vomiting, drowsiness, seizures, focal signs, anticoagulants); avoid prolonged complete rest; school/work graded return; no contact sport until symptom-free and cleared; treat headache (avoid analgesic overuse), sleep, mood;",
age: "Adolescents and adults (children too)", specs: ["neuro","rehab","emerg"],
keywords: ["post-concussion syndrome","persisting post-concussion symptoms","mild traumatic brain injury","mTBI","concussion symptoms months","post-traumatic headache","dizziness after head injury","return to school concussion","return to work concussion","graded exercise concussion"],
related: ["sports-concussion","headinjury-adult","headinjury-child","medication-overuse-headache","vertigo-adult","insomnia-adult","depression-adult","ptsd-adult","whiplash-injury","tension-type-headache"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Most people recover from concussion within days to weeks, but 10–30% still have headaches, dizziness, tiredness, poor concentration, irritability or sleep problems after a month or more; after excluding a structural injury, explain that symptoms usually settle, advise only 24–48 hours of relative rest then a gradual return to activity, school and work below the symptom threshold, treat headache, sleep and mood, and add vestibular, neck or psychological therapy for persisting problems.${r(1,2)}</p>
<div class="glance">
<div><h4>Rest</h4><p>24–48 h only.</p></div>
<div><h4>Then</h4><p>Graded activity.</p></div>
<div><h4>Persist</h4><p>10–30% at 3 months.</p></div>
<div><h4>Dizzy</h4><p>Vestibular rehab.</p></div>
<div><h4>Mood</h4><p>CBT.</p></div>
<div><h4>Sport</h4><p>Only when cleared.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, concussions from road accidents, falls and archery/football injuries are common; give written advice on graded return to school and work, and refer persisting dizziness to physiotherapy ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Mild TBI accounts for 80–90% of head injuries (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Functional neurometabolic disturbance plus contributions from neck injury, vestibular dysfunction, migraine and psychological factors.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Strength of evidence for exercise and vestibular therapy.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Headache, dizziness, nausea, fatigue, light/noise sensitivity.</li><li>Poor concentration, memory complaints, slowed thinking.</li><li>Irritability, anxiety, low mood, sleep disturbance.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Subdural haematoma, medication-overuse headache, depression/PTSD, BPPV, cervicogenic headache, sleep disorder.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>CT/MRI only with red flags or atypical course.</li><li>Symptom scale (e.g. Rivermead); vestibular and neck exam; mood screen.</li></ul>
` },

{ id: "staging", title: "Concussion tool", html: `
<p>Enter details: the tool flags risk and suggests a plan.</p>
<div class="calc" data-calc="pcscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Education and reassurance (strongly predicts recovery).${r(1,2)}</li><li>Sub-symptom-threshold aerobic exercise; graded return to school/work.</li><li>Vestibular rehab for dizziness; cervical physiotherapy for neck pain.</li><li>Headache: limit analgesics; amitriptyline if persistent.</li><li>Sleep hygiene; CBT for anxiety/depression.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("paracetamol")}/${dr("ibuprofen")} short term; ${dr("amitriptyline")} for persistent headache/sleep.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: return to learn before return to sport.</li><li>Older adults/anticoagulated: low threshold for CT.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["3 months of headache and poor focus", "Multimodal rehab, limit analgesics"],["Worsening headache, drowsy at 2 weeks", "CT — subdural"],["Athlete wants to play while symptomatic", "No return until symptom-free"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Chronic disability, school/work loss, depression, second impact risk.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review at 2–4 weeks and monthly until recovered; refer at 3 months if persisting.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Symptoms after concussion", [F.s("Red flags?"), F.a, F.d("> 4 weeks?"), F.b([["Yes", F.e("Multimodal rehab")], ["No", F.e("Education, graded activity")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Advising weeks in a dark room", "Slower recovery", "Rest 24–48 h only"],["Daily analgesics", "Medication-overuse headache", "Limit days"],["Ignoring mood", "Persisting symptoms", "Screen and treat"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Common symptoms?", "Headache, dizziness, poor concentration.")}
${qa("Intern/MO", "How long to rest?", "24–48 hours, then gradual return.")}
${qa("Specialist", "Therapy for vestibular symptoms?", "Vestibular rehabilitation.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">BC Guideline — Concussion/mTBI (via search summary). <a href="https://www2.gov.bc.ca/assets/gov/health/practitioner-pro/bc-guidelines/concussion-mbti-full-guideline.pdf" target="_blank" rel="noopener">BC Gov</a></li>
<li id="ref-2">Management of concussion and persistent post-concussive symptoms (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/34817719/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Rest, graded return, vestibular rehab", "<span class='warn'>Search summary</span>", "Guidelines"],["Symptoms, risk factors", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "pcscalc"]], "qc")}
` }
]
});
