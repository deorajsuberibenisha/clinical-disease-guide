/* Brittle nail syndrome (onychoschizia and onychorrhexis) — NEW (batch N-341, 22 Dec 2026). Related: nail-disorders, nail-psoriasis, nail-lichen-planus, iron-deficiency-without-anaemia, thyroid-adult, hand-foot-dermatitis, fungal-skin, raynaud-phenomenon, pincer-nail, yellow-nail-syndrome. Sources (search summaries): Lipner SR (MDedge Fed Pract — mainstay irritant avoidance and moisturisation; biotin trials lacked controls; deficiency rare); Hochman 1993 biotin (PubMed 8477615 — retrospective 44); 1989 trial (41/45 firmer; relapse 10 weeks after stopping); Biotin review 2017 (larger controlled trials needed); Cashman & Sloan 2007 (no evidence for supplements in well-nourished); Dermatol Ther 2019 review (s13555-019-00338-x — treat cause, protection, bio-minerals, topicals). Causes, glove advice recalled, marked. Calculator: brittlecalc. */
registerPage({
id: "brittle-nail-syndrome",
title: "Brittle nail syndrome (onychoschizia and onychorrhexis)",
subtitle: "Fragile nails that split into layers at the free edge (onychoschizia) or develop longitudinal ridges and splits (onychorrhexis) (recalled). Common in women and with wet work. Via search summary: Mainstay: avoid irritants and water, and moisturise; Biotin evidence is weak (small uncontrolled studies; brittleness returns after stopping); deficiency is rare; Topical hardeners and nail lacquers may help; Recalled: Causes: repeated wetting/drying, detergents, nail polish remover, ageing; Medical causes: iron deficiency, hypothyroidism, psoriasis, lichen planus, onychomycosis, Raynaud's; Gloves (cotton under rubber), keep nails short, file in one direction;",
age: "Adults (especially women over 50)", specs: ["derm"],
keywords: ["brittle nails","onychoschizia","onychorrhexis","splitting nails","peeling nails","nail fragility","wet work nails","biotin nails evidence","nail moisturiser","iron deficiency nails","hypothyroidism nails","nail hardener"],
related: ["nail-disorders","nail-psoriasis","nail-lichen-planus","iron-deficiency-without-anaemia","thyroid-adult","hand-foot-dermatitis","fungal-skin","raynaud-phenomenon","pincer-nail","yellow-nail-syndrome"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Nails that peel in layers at the tip or split lengthways are usually from repeated wetting and drying: advise gloves for wet work, moisturise nails and cuticles after every wash, keep nails short, avoid acetone removers, check for iron deficiency, thyroid disease, psoriasis or fungus if other signs, and explain that biotin has little evidence.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Look</h4><p>Peeling/splitting.</p></div>
<div><h4>Cause</h4><p>Wet work.</p></div>
<div><h4>Do</h4><p>Gloves, moisturise.</p></div>
<div><h4>Check</h4><p>Iron, thyroid.</p></div>
<div><h4>Biotin</h4><p>Weak evidence.</p></div>
<div><h4>Time</h4><p>6 months.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, household and farm wet work and cold dry winters worsen brittle nails — gloves and simple emollients (petroleum jelly) are effective and cheap ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>~20% of adults (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Loss of nail water and intercellular lipids; reduced cohesion of keratin layers.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Biotin role.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Lamellar splitting, ridges, notching.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Onychomycosis, psoriasis, lichen planus (ridging + thinning), trauma.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Ferritin, TSH if suggestive; clipping if dystrophic.</li></ul>
` },

{ id: "staging", title: "Brittle nail tool", html: `
<p>Enter details: the tool suggests checks and care.</p>
<div class="calc" data-calc="brittlecalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Protect, moisturise, treat cause.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Emollients/urea cream; nail lacquers; biotin 2.5 mg optional (weak evidence; interferes with lab tests).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Elderly: physiological; reassure.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Ridging + thinning + pterygium", "Nail lichen planus — urgent dermatology"],["Low ferritin", "Treat iron deficiency"],["Thickened, yellow", "Fungal test"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Painful splits, snagging.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review at 6 months (nail regrowth).</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Brittle nails", [F.s("Wet work? systemic signs?"), F.a, F.d("Other nail changes?"), F.b([["No", F.e("Gloves, moisturise")], ["Yes", F.e("Investigate cause")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Only biotin", "Little benefit", "Protect/moisturise"],["Biotin before thyroid test", "False results", "Stop 2–3 days before"],["Missing lichen planus", "Scarring", "Look for pterygium"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Layered splitting term?", "Onychoschizia.")}
${qa("Intern/MO", "Main cause?", "Wet-dry cycles.")}
${qa("Specialist", "Biotin lab issue?", "Interferes with immunoassays.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Brittle nail syndrome treatment (via search summary). <a href="https://mdedge.com/content/limited-treatment-options-exist-brittle-nail-syndrome" target="_blank" rel="noopener">MDedge</a></li>
<li id="ref-2">Brittle nails review 2019 (via search summary). <a href="https://link.springer.com/article/10.1007/s13555-019-00338-x" target="_blank" rel="noopener">Springer</a></li>
<li id="ref-3">Biotin brittle nails (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/8477615/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Treatment, biotin", "<span class='warn'>Search summary</span>", "Reviews"],["Causes", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "brittlecalc"]], "qc")}
` }
]
});
