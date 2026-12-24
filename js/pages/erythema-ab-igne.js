/* Erythema ab igne (toasted skin syndrome) — NEW (batch N-337, 22 Dec 2026). Related: hyperpigmentation-approach, chronic-pancreatitis-adult, lbp-adult, thyroid-adult, anaemia-adult, skin-cancer, merkel-cell-carcinoma, burns-adult, chilblains, pigmented-purpuric-dermatoses. Sources (search summaries): Krenitsky A et al. Erythema ab igne: a clinical review (Cutis 2020; MDedge — early erythema transient; chronic pigment; no FDA-approved therapy; excellent prognosis with heat removal; SCC/Merkel reported; sources incl. heating pads, hot water bottles, car heaters, space heaters, laptops; 43–47 °C; biopsy if atypical); StatPearls NBK538250; Miller K et al. 2011 review (PubMed 22031654 — long-term malignancy risk). Chronic-pain/hypothyroid clue, Bhutan bukhari exposure recalled, marked. Calculator: eaicalc. */
registerPage({
id: "erythema-ab-igne",
title: "Erythema ab igne (toasted skin syndrome)",
subtitle: "Reticulated red-brown pigmentation from repeated exposure to heat below the burn threshold (about 43–47 °C) (via search summary). Sources include heaters, hot water bottles, heating pads and laptops. Via search summary: Early changes fade once the heat source is removed; chronic exposure leaves persistent pigment; No approved treatment, but the prognosis is excellent; SCC and Merkel cell carcinoma have been reported within lesions; biopsy if it changes; Recalled: Often a clue to underlying chronic pain (pancreatitis, back pain) or hypothyroidism/anaemia (feeling cold); Common in cold regions with stoves;",
age: "Any age; older adults, cold climates, chronic pain", specs: ["derm"],
keywords: ["erythema ab igne","toasted skin syndrome","reticulated hyperpigmentation heat","hot water bottle rash","heating pad skin","laptop thigh rash","stove heater legs","chronic pain clue","squamous cell carcinoma heat","Merkel cell heat","livedo reticularis differential","cold intolerance hypothyroidism"],
related: ["hyperpigmentation-approach","chronic-pancreatitis-adult","lbp-adult","thyroid-adult","anaemia-adult","skin-cancer","merkel-cell-carcinoma","burns-adult","chilblains","pigmented-purpuric-dermatoses"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A lace-like red-brown mottled patch on the shins, back, abdomen or thighs from repeated heater, hot water bottle, heating pad or laptop use is erythema ab igne: remove the heat source (it fades over months), ask why the person needs heat (chronic pain, hypothyroidism, anaemia), and biopsy any ulcer, nodule or thickened area to exclude skin cancer.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Cause</h4><p>Repeated heat.</p></div>
<div><h4>Look</h4><p>Reticulated pigment.</p></div>
<div><h4>Treat</h4><p>Stop heat.</p></div>
<div><h4>Ask</h4><p>Why heat?</p></div>
<div><h4>Watch</h4><p>Nodule/ulcer.</p></div>
<div><h4>Outlook</h4><p>Good.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, erythema ab igne on the shins is common in winter from sitting close to bukhari wood stoves and hot water bottles — advise distance and leg covering ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Classic in elderly and people using heat for pain (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Chronic heat damages superficial vessels and elastic fibres; melanin and haemosiderin deposition.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Malignancy risk magnitude.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Reticulated erythema → pigmentation; mild burning or itch.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Livedo reticularis/racemosa, cutis marmorata, vasculitis, poikiloderma.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical; TSH, FBC if cold intolerance; biopsy if atypical.</li></ul>
` },

{ id: "staging", title: "Erythema ab igne tool", html: `
<p>Enter details: the tool suggests action.</p>
<div class="calc" data-calc="eaicalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Remove heat; treat cause; monitor.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>None specific; topical treatments for residual pigment have limited evidence.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Neuropathy/diabetes: may not feel heat — burns risk.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Abdominal patch, hot water bottle", "Look for chronic pancreatitis/pain"],["Nodule within patch", "Biopsy"],["Laptop user thighs", "Use desk/tray"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Persistent pigment, SCC, Merkel cell carcinoma.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review if lesions change.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Reticulated pigmentation", [F.s("Heat exposure history"), F.a, F.d("Nodule/ulcer?"), F.b([["No", F.e("Stop heat; reassure")], ["Yes", F.e("Biopsy")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not asking about heat", "Misdiagnosis", "Ask"],["Missing the reason", "Untreated pain", "Explore cause"],["Ignoring change", "Missed SCC", "Biopsy"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Cause?", "Repeated heat.")}
${qa("Intern/MO", "Treatment?", "Remove heat.")}
${qa("Specialist", "Malignancy?", "SCC, Merkel.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Erythema ab igne clinical review (via search summary). <a href="https://mdedge.com/content/erythema-ab-igne-clinical-review" target="_blank" rel="noopener">MDedge</a></li>
<li id="ref-2">StatPearls erythema ab igne (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK538250/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-3">Erythema ab igne review 2011 (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/22031654/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Cause, risk", "<span class='warn'>Search summary</span>", "Reviews"],["Clue to cause", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "eaicalc"]], "qc")}
` }
]
});
