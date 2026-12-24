/* Pincer nail (transverse overcurvature) — NEW (batch N-341, 22 Dec 2026). Related: ingrown-toenail, nail-disorders, foot-pain-approach, diabeticfoot-adult, fungal-skin, nail-psoriasis, oa-adult, pad-adult, brittle-nail-syndrome, yellow-nail-syndrome. Sources (search summaries): Pincer nail reviews (PMC4366703 — hereditary/acquired: shoes, OA, onychomycosis, beta-blockers; grinding/brace/urea convenient but recurrent); Dermatology Times (psoriasis, beta-blockers, tumours/cysts; partial matrixectomy effective); Hindawi 2020 review (osteophytes likely result; nail bed shrinkage); PMC3229933 (grinding 35 patients improved; no standard treatment); Arch Plast Surg 2015 (20 great toes; consider circulation). Complications, X-ray, diabetes/PAD recalled, marked. Calculator: pincercalc. */
registerPage({
id: "pincer-nail",
title: "Pincer nail (transverse overcurvature)",
subtitle: "An excessive transverse curve of the nail, usually of the big toe, that pinches the nail bed (via search summary). Causes (via search summary): hereditary or acquired (tight shoes, osteoarthritis, onychomycosis, psoriasis, beta-blockers, tumours/cysts). Treatment (via search summary): Conservative: grinding, nail braces, urea; recurrence is common; Surgery (partial matrixectomy or nail-bed reconstruction) for persistent symptoms; check foot circulation first; Recalled: Pain, ingrowing and infection; Exclude subungual exostosis (X-ray); Diabetes or PAD needs podiatry and vascular check;",
age: "Older adults (acquired); any age (hereditary)", specs: ["derm","surg"],
keywords: ["pincer nail","trumpet nail","transverse overcurvature nail","painful curved toenail","nail brace","nail grinding","matrixectomy","ingrown toenail differential","subungual exostosis","beta blocker nails","onychomycosis curvature","podiatry"],
related: ["ingrown-toenail","nail-disorders","foot-pain-approach","diabeticfoot-adult","fungal-skin","nail-psoriasis","oa-adult","pad-adult","brittle-nail-syndrome","yellow-nail-syndrome"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A big toenail that curls in from both sides like a trumpet and pinches painfully is a pincer nail: treat any fungus, change to roomy shoes, consider stopping a culprit beta-blocker if possible, refer to podiatry for thinning, bracing or urea, and to surgery (partial matrixectomy) for persistent pain — check circulation and diabetes first.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Look</h4><p>Trumpet nail.</p></div>
<div><h4>Site</h4><p>Big toe.</p></div>
<div><h4>Causes</h4><p>Shoes, fungus, drugs.</p></div>
<div><h4>First</h4><p>Podiatry brace.</p></div>
<div><h4>Then</h4><p>Matrixectomy.</p></div>
<div><h4>Check</h4><p>Circulation.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, podiatry is limited; simple nail thinning and cotton-wisp packing by trained nurses help; refer diabetic feet early ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common in elderly (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Matrix widening proximally, narrowing distally → progressive curvature.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Role of osteophytes.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Pain, pressure, ingrowing edges, paronychia.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Ingrown toenail, subungual exostosis, onychogryphosis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>X-ray if lump under nail; fungal clipping; pulses/ABPI.</li></ul>
` },

{ id: "staging", title: "Pincer nail tool", html: `
<p>Enter details: the tool suggests a plan.</p>
<div class="calc" data-calc="pincercalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Conservative → surgery.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Urea 40% for softening; antifungal if onychomycosis; antibiotics for paronychia (${dr("cefalexin")}).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Diabetes/PAD: avoid surgery without vascular review.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Absent pulses", "Vascular review first"],["Hard lump under nail", "X-ray — exostosis"],["Recurrent infection", "Matrixectomy"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Infection, ulceration, recurrence.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Podiatry regularly.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Painful curved toenail", [F.s("Check pulses, fungus"), F.a, F.d("Conservative fails?"), F.b([["No", F.e("Podiatry brace/thinning")], ["Yes", F.e("Partial matrixectomy")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Surgery with PAD", "Non-healing", "Check ABPI"],["Ignoring fungus", "Recurrence", "Test"],["Tight shoes", "Worse", "Advise"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Toe usually?", "Hallux.")}
${qa("Intern/MO", "Drug cause?", "Beta-blockers.")}
${qa("Specialist", "Definitive surgery?", "Partial matrixectomy.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Pincer nail review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4366703/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Pincer nail grinding study (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3229933/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Pincer nail surgery series (via search summary). <a href="https://thieme-connect.com/products/ejournals/html/10.5999/aps.2015.42.2.207" target="_blank" rel="noopener">Arch Plast Surg</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Causes, treatment", "<span class='warn'>Search summary</span>", "Reviews"],["Vascular check", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "pincercalc"]], "qc")}
` }
]
});
