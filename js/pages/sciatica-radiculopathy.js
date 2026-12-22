/* Sciatica (lumbar radiculopathy) — NEW (batch N-146, 22 Dec 2026). Related: lbp-adult, cauda-equina-syndrome, lumbar-spinal-stenosis, chronic-pain, neuropathy-adult, spinal-cord-tumours, potts-adult, hip-pain-adult-approach. Sources (search summaries): NICE NG59 Low back pain and sciatica in over 16s (2016; pharmacology 2020; updated July 2026 withdrawing psychological therapy recommendations): do not offer gabapentinoids, other antiepileptics, oral corticosteroids or benzodiazepines for sciatica; do not offer opioids for chronic sciatica; NSAIDs — limited benefit, harms; do not routinely image in non-specialist settings. Epidural injection and surgery referral criteria not retrieved — recalled from NG59, marked. Calculator: sciplan. */
registerPage({
id: "sciatica-radiculopathy",
title: "Sciatica (lumbar radiculopathy)",
subtitle: "Leg pain spreading below the knee in a nerve root pattern, usually from a disc prolapse, often with numbness or weakness. Most improve within weeks. Keep active, use simple analgesia cautiously, and avoid gabapentinoids, oral steroids and benzodiazepines. Refer urgently for cauda equina or progressive weakness, and for injection or surgery if severe pain persists.",
age: "Adults", specs: ["ortho","nsurg","rehab","medicine"],
keywords: ["sciatica","lumbar radiculopathy","slipped disc","disc prolapse","herniated disc","nerve root pain","leg pain from back","L5 S1 radiculopathy"],
related:["lbp-adult","cauda-equina-syndrome","lumbar-spinal-stenosis","chronic-pain","neuropathy-adult","potts-adult","hip-pain-adult-approach"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">NICE: do not offer gabapentinoids, other antiepileptics, oral steroids or benzodiazepines for sciatica; no opioids for chronic sciatica.${r(1)} Most improve over 6–12 weeks with staying active ${LB.exp()}.</p>
<div class="glance">
<div><h4>Leg &gt; back</h4><p>Below knee.</p></div>
<div><h4>Dermatome</h4><p>L5 / S1.</p></div>
<div><h4>Red flags</h4><p>Cauda equina.</p></div>
<div><h4>Stay active</h4><p>Exercise.</p></div>
<div><h4>No</h4><p>Gabapentinoids.</p></div>
<div><h4>Persistent</h4><p>Epidural/surgery.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Disc prolapse is common in farmers, porters and drivers. MRI and spinal surgery are at JDWNRH; traditional medicine (gTsho-wa) therapies are widely used — ask about them ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Definition", html: `
<p>Radicular leg pain from irritation of a lumbosacral nerve root, typically by disc herniation (L4–5, L5–S1), sometimes foraminal stenosis.</p>
` },

{ id: "patho", title: "Mechanism", html: `
<p>Mechanical compression plus inflammation from disc material; most herniations shrink over months.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>NICE advises against gabapentinoids;${r(1)} some other guidelines still allow a neuropathic-agent trial. Timing of surgery for persistent sciatica (6–12 weeks) varies ${LB.exp()}.</p>
` },

{ id: "presentation", title: "Presentation", html: `
<ul><li>Leg pain worse than back pain, below the knee, with numbness or pins and needles.</li><li>Positive straight leg raise (L5/S1); femoral stretch (L3/L4).</li></ul>
${tbl(["Root", "Pain/numbness", "Weakness", "Reflex"], [["L4", "Medial shin", "Knee extension, ankle dorsiflexion", "Knee"],["L5", "Lateral leg, dorsum of foot, big toe", "Big toe extension, foot dorsiflexion, hip abduction", "—"],["S1", "Sole, lateral foot, calf", "Plantarflexion (tiptoe)", "Ankle"]])}
<p>Root table ${LB.exp("STANDARD")}.</p>
` },

{ id: "ddx", title: "Red flags", html: `
${tbl(["Red flag", "Action"], [["Saddle numbness, new urinary retention/incontinence, bowel change, bilateral sciatica", "Cauda equina — emergency MRI"],["Progressive or severe weakness (foot drop)", "Urgent surgical review"],["Cancer history, weight loss, night pain", "Malignancy — urgent imaging"],["Fever, IV drug use, immunosuppression", "Infection (discitis, TB)"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>No routine imaging in primary care.${r(1)}</li><li>MRI if red flags, or if injection/surgery being considered after persistent severe symptoms.</li></ul>
` },

{ id: "staging", title: "Management plan tool", html: `
<p>Enter duration and findings: the tool gives the step (NICE NG59; referral timings recalled).</p>
<div class="calc" data-calc="sciplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Reassure, stay active, avoid bed rest; exercise programme.</li><li>Simple analgesia cautiously; NSAIDs short-term with gastro/renal caution.${r(1)}</li><li>Do not offer gabapentinoids, antiepileptics, oral steroids or benzodiazepines; no opioids for chronic sciatica.${r(1)}</li><li>Epidural steroid (local anaesthetic + steroid) for acute and severe sciatica ${LB.exp("NG59 RECALLED")}.</li><li>Spinal decompression (discectomy) if imaging matches and non-surgical care failed ${LB.exp()}.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("paracetamol")}; ${dr("ibuprofen")} short-term. NICE: no ${dr("gabapentin")}, no oral ${dr("prednisolone")}, no ${dr("diazepam")}; avoid long-term ${dr("tramadol")}/${dr("morphine")}.${r(1)}</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: common; physiotherapy, paracetamol.</li><li>Older adults: consider stenosis, malignancy, osteoporotic fracture.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["35 y, 2 weeks L5 sciatica, no deficit", "Reassure, stay active, analgesia, review 4–6 weeks"],["Foot drop developing over days", "Urgent MRI and spinal surgery"],["Severe pain 10 weeks, MRI L5–S1 disc matches", "Epidural or discectomy discussion"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Persistent pain, foot drop, cauda equina syndrome, chronic pain and disability.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review 4–6 weeks; refer if not improving or worsening; safety-net for cauda equina symptoms in writing.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Leg pain below knee", [F.s("Red flags / deficit?"), F.a, F.d("Cauda equina or progressive weakness?"), F.b([["Yes", F.e("Emergency MRI and surgery")], ["No", F.e("Stay active, analgesia → persistent severe: MRI, epidural or discectomy")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Prescribing pregabalin", "Harm, no benefit", "Follow NICE"],["Bed rest", "Slower recovery", "Stay active"],["No cauda equina safety-net", "Delayed surgery", "Written advice"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which root causes foot drop?", "L5.")}
${qa("Intern/MO", "Drugs NICE advises against?", "Gabapentinoids, antiepileptics, oral steroids, benzodiazepines; opioids for chronic sciatica.")}
${qa("Specialist", "Indication for discectomy?", "Persistent severe radicular pain with matching imaging despite non-surgical care, or progressive deficit.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NICE NG59. Low back pain and sciatica in over 16s: assessment and management (2016; updated 2020 and 2026) (via search summary). <a href="https://www.nice.org.uk/guidance/ng59/chapter/Recommendations" target="_blank" rel="noopener">NICE</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["NICE NG59 drugs/imaging", "<span class='warn'>Search summary</span>", "Do-not-offer list"],["Epidural/surgery criteria", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "sciplan"]], "qc")}
` }
]
});
