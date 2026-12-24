/* Charcot neuro-osteoarthropathy (Charcot foot) — NEW (batch N-326, 22 Dec 2026). Related: diabeticfoot-adult, diabetic-neuropathy, dm-adult, gout-adult, vte-adult, foot-pain-approach, foot-fractures, neuropathy-adult, leprosy, syringomyelia-chiari. Sources (search summaries): Wukich DK et al. IWGDF 2023 Guidelines on the diagnosis and treatment of active Charcot neuro-osteoarthropathy in persons with diabetes (Diabetes Metab Res Rev 2024;e3646; IWGDF PDF — always consider in diabetes + neuropathy + intact skin; plain X-ray; scintigraphy/CT/SPECT-CT supportive; not oedema alone for remission; knee-high device with assistive aids; no bisphosphonates); IWGDF practical guidelines 2023 (new Charcot guideline). Temperature threshold, TCC, MRI role, mimics, natural history, surgery recalled, marked. Calculator: charcotcalc. */
registerPage({
id: "charcot-neuroarthropathy",
title: "Charcot neuro-osteoarthropathy (Charcot foot)",
subtitle: "A destructive inflammatory process of foot and ankle bones and joints in people with neuropathy, mostly diabetes (recalled). IWGDF 2023 (via search summary): Always consider active Charcot in a person with diabetes, neuropathy and intact skin; X-ray first; MRI, scintigraphy, CT or SPECT-CT if X-ray is normal; Do not judge remission on oedema alone; No bisphosphonates for active Charcot; Recalled: A red, hot, swollen foot (skin temperature over 2 °C warmer than the other foot) that is often painless, mistaken for cellulitis, gout or DVT; Immediate knee-high offloading, ideally a non-removable total contact cast, until remission (months); then custom footwear; Untreated, it progresses to rocker-bottom deformity, ulceration and amputation; surgery for unstable deformity;",
age: "Adults with diabetes (50s), long-standing neuropathy", specs: ["endo","ortho","surg"],
keywords: ["Charcot foot","Charcot neuro-osteoarthropathy","hot swollen foot diabetes","neuropathy intact skin red foot","temperature difference 2 degrees","total contact cast","knee-high offloading","MRI bone marrow oedema foot","rocker bottom deformity","misdiagnosed cellulitis gout DVT","IWGDF 2023 Charcot","custom footwear remission"],
related: ["diabeticfoot-adult","diabetic-neuropathy","dm-adult","gout-adult","vte-adult","foot-pain-approach","foot-fractures","neuropathy-adult","leprosy","syringomyelia-chiari"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A warm, red, swollen foot with intact skin in someone with diabetic neuropathy is active Charcot until proven otherwise — compare foot temperatures (&gt; 2 °C difference), X-ray then MRI, and immediately offload with a knee-high non-removable total contact cast until remission; do not label it cellulitis, gout or a sprain, and do not use bisphosphonates.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Who</h4><p>Neuropathy.</p></div>
<div><h4>Foot</h4><p>Hot, red, swollen.</p></div>
<div><h4>Temp</h4><p>&gt; 2 °C.</p></div>
<div><h4>Image</h4><p>X-ray → MRI.</p></div>
<div><h4>Treat</h4><p>TCC offload.</p></div>
<div><h4>Avoid</h4><p>Bisphosphonates.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, diabetic foot services at JDWNRH can apply casts; MRI is available at JDWNRH; teach patients to compare foot warmth and seek early help ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>~0.1–0.9% of people with diabetes (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Neuropathy + trauma → uncontrolled inflammation (RANKL) → osteolysis, fracture, dislocation.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Duration of casting; MRI criteria for remission.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Warmth, swelling, erythema, mild pain, deformity later.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Cellulitis, osteomyelitis, gout, DVT, sprain, fracture.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Infrared thermometry, X-ray (weight-bearing), MRI, CRP/WBC, Doppler.</li></ul>
` },

{ id: "staging", title: "Charcot tool", html: `
<p>Enter details: the tool suggests a plan.</p>
<div class="calc" data-calc="charcotcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Offload until remission; footwear.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No disease-modifying drug; optimise glucose.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Ulcer present: treat as diabetic foot ulcer ± osteomyelitis.</li><li>Leprosy/syringomyelia: same principles.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Red foot, CRP normal, no ulcer", "Charcot — cast"],["Ulcer + deformity + raised CRP", "Exclude osteomyelitis"],["Temperature equalised", "Transition to boot then footwear"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Rocker-bottom, ulcer, osteomyelitis, amputation, contralateral Charcot.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Every 1–2 weeks while casted; lifelong foot care.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Hot swollen foot, neuropathy", [F.s("Temperature, X-ray, MRI"), F.a, F.d("Ulcer/infection?"), F.b([["Yes", F.e("Diabetic foot infection pathway")], ["No", F.e("Active Charcot: TCC")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Antibiotics for 'cellulitis'", "Delay", "Think Charcot"],["Normal X-ray reassurance", "Early stage missed", "MRI"],["Stopping cast early", "Deformity", "Remission criteria"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Underlying condition?", "Neuropathy.")}
${qa("Intern/MO", "Temperature difference?", "> 2 °C.")}
${qa("Specialist", "Gold-standard offload?", "Total contact cast.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">IWGDF 2023 Charcot guideline (via search summary). <a href="https://iwgdfguidelines.org/wp-content/uploads/2023/07/IWGDF-2023-08-Charcot-Guideline.pdf" target="_blank" rel="noopener">IWGDF</a></li>
<li id="ref-2">IWGDF Charcot guideline record (via search summary). <a href="https://cris.maastrichtuniversity.nl/en/publications/guidelines-on-the-diagnosis-and-treatment-of-active-charcot-neuro" target="_blank" rel="noopener">Maastricht</a></li>
<li id="ref-3">IWGDF practical guidelines (via search summary). <a href="https://cris.maastrichtuniversity.nl/en/publications/practical-guidelines-on-the-prevention-and-management-of-diabetes/" target="_blank" rel="noopener">Maastricht</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Diagnosis, no bisphosphonate", "<span class='warn'>Search summary</span>", "IWGDF 2023"],["TCC, temperature", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "charcotcalc"]], "qc")}
` }
]
});
