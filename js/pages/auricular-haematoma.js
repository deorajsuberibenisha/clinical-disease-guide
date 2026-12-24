/* Auricular (pinna) haematoma — NEW (batch N-336, 22 Dec 2026). Related: pinna-perichondritis, ear-pain-approach, headinjury-adult, maxillofacial-fractures, sports-concussion, child-abuse, haemophilia-vwd, otitis-adult, eustachian-tube-dysfunction, external-auditory-canal-exostoses. Sources (search summaries): MSD Manual Professional — How to drain an auricular hematoma (needle aspiration no longer recommended due to re-accumulation; incision and drainage; conforming bolsters); Jones SE, Mahendran S. Interventions for acute auricular haematoma (Cochrane CD004166 — no good-quality trials; no consensus; unclear if splinting needed); Australian review 1987 (PubMed 3675394 — aspiration often insufficient); retrospective refractory series (open debridement, long bolstering). Timing, follow-up, antibiotics, NAI recalled, marked. Calculator: aurhaemcalc. */
registerPage({
id: "auricular-haematoma",
title: "Auricular (pinna) haematoma",
subtitle: "Blood collecting between the ear cartilage and the perichondrium after blunt trauma (wrestling, rugby, boxing, assault) (via search summary). Via search summary: Incision and drainage with bolster dressing is preferred; needle aspiration risks re-accumulation; Cochrane: no good trials favour any one technique or show whether post-drainage splinting is needed; Refractory cases need open debridement; Recalled: Drain early (ideally within 7 days) to prevent cartilage necrosis and \"cauliflower ear\"; Review at 24 h and daily for re-accumulation; Antibiotics cover Pseudomonas if the cartilage is exposed; Exclude bleeding disorders if spontaneous; suspect non-accidental injury in children;",
age: "Any age; contact sports, assault", specs: ["ent","emerg"],
keywords: ["auricular haematoma","pinna haematoma","cauliflower ear","wrestler ear","ear trauma swelling","incision and drainage ear","needle aspiration ear haematoma","bolster dressing ear","perichondrium cartilage necrosis","contact sports ear injury","non-accidental injury ear bruising","recurrent ear haematoma"],
related: ["pinna-perichondritis","ear-pain-approach","headinjury-adult","maxillofacial-fractures","sports-concussion","child-abuse","haemophilia-vwd","otitis-adult","eustachian-tube-dysfunction","external-auditory-canal-exostoses"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A tense, fluctuant purple swelling of the front of the ear after a blow is an auricular haematoma: drain it promptly (incision and drainage preferred over needle aspiration), apply a conforming bolster or pressure dressing, review daily for re-accumulation, and advise headgear — untreated it causes cartilage necrosis and permanent "cauliflower ear".${r(1,2,3)}</p>
<div class="glance">
<div><h4>Cause</h4><p>Blunt trauma.</p></div>
<div><h4>Sign</h4><p>Fluctuant swelling.</p></div>
<div><h4>Do</h4><p>Drain early.</p></div>
<div><h4>Then</h4><p>Bolster.</p></div>
<div><h4>Review</h4><p>24 h.</p></div>
<div><h4>Risk</h4><p>Cauliflower ear.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, auricular haematoma follows sports, falls and assault; drainage can be done in district hospitals with ENT advice by phone ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common in combat sports (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Shearing separates perichondrium; cartilage loses blood supply → necrosis, fibrosis.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Aspiration vs incision; bolster type.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Painful, fluctuant swelling, loss of contour.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Perichondritis, cellulitis, seroma, relapsing polychondritis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical; coagulation if spontaneous.</li></ul>
` },

{ id: "staging", title: "Auricular haematoma tool", html: `
<p>Enter details: the tool suggests action.</p>
<div class="calc" data-calc="aurhaemcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Drain, bolster, review.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Local anaesthetic; ${dr("ibuprofen")} or ${dr("paracetamol")}; ${dr("ciprofloxacin")} if infected or cartilage exposed.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: consider non-accidental injury.</li><li>Anticoagulated: drain, review closely.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Re-accumulated after aspiration", "Incision and drainage + bolster"],["Day 10, firm", "Organised — ENT/plastics"],["Red, hot, febrile", "Perichondritis — antibiotics"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Cauliflower ear, infection, recurrence.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>24 h, then until resolved; no contact sport ~1–2 weeks.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Swollen pinna after trauma", [F.s("Fluctuant?"), F.a, F.d("Infected?"), F.b([["No", F.e("Drain + bolster; review 24 h")], ["Yes", F.e("Drain; antipseudomonal cover")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Leaving it", "Cauliflower ear", "Drain early"],["No dressing", "Re-accumulation", "Bolster"],["No review", "Missed recurrence", "24 h check"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Late deformity?", "Cauliflower ear.")}
${qa("Intern/MO", "Preferred drainage?", "Incision and drainage.")}
${qa("Specialist", "Organism if infected?", "Pseudomonas.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">MSD Manual: draining auricular haematoma (via search summary). <a href="https://www.msdmanuals.com/professional/ear-nose-and-throat-disorders/how-to-do-ear-procedures/how-to-drain-an-auricular-hematoma" target="_blank" rel="noopener">MSD</a></li>
<li id="ref-2">Cochrane CD004166 (via search summary). <a href="https://cochranelibrary.com/cdsr/doi/10.1002/14651858.CD004166.pub2/pdf/CDSR/CD004166/CD004166_abstract.pdf" target="_blank" rel="noopener">Cochrane</a></li>
<li id="ref-3">Auricular haematoma treatment options (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/3675394/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Drainage, evidence", "<span class='warn'>Search summary</span>", "MSD/Cochrane"],["Timing, antibiotics", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "aurhaemcalc"]], "qc")}
` }
]
});
