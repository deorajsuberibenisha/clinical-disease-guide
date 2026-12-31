/* Nodular fasciitis — NEW (batch N-422, 22 Dec 2026). Related: soft-tissue-sarcoma, lumps-lipoma-cyst, desmoid-tumour, dermatofibrosarcoma-protuberans, neck-lump-adult, groin-lump-adult, elastofibroma-dorsi, tenosynovial-giant-cell-tumour, rhabdomyosarcoma, benign-skin-growths. Sources (search summaries): USP6-associated tumours review (PMC7943209 — WHO self-limited, demographics, rapid growth, MYH9–USP6); PMC9894875; PMC12704652 (and table — rare aggressive cases); Mod Pathol 2017 (modpathol201778); Cancer Genomics Proteomics 2021 18:93 (12-case series, observation, self-resolution); 17-case time-correlated study (PMC8592838 — negative feedback, apoptosis); Mod Pathol 2021 s41379-021-00844-4. Pseudosarcoma frequency, sites, pain, duration, ultrasound sign, biopsy/FISH, histology, recurrence rate, steroid, red flags recalled, marked. Calculator: nfcalc. */
registerPage({
id: "nodular-fasciitis",
title: "Nodular fasciitis",
subtitle: "Reviews and series (via search summary): WHO — USP6-rearranged lesions typically benign, usually self-limited; benign self-limited neoplasm; rapid growth reaching final size in weeks; can be mistaken for sarcoma (rapid growth, cellularity); young adults 20–40, usually 2–3 cm; t(17;22) MYH9–USP6 fusion (other partners); 12-case series — 5 observed, 3 self-resolved, no recurrence/metastasis; USP6 may trigger negative feedback → apoptosis/senescence; rare aggressive cases reported (PPP6R3–USP6 with amplification). Recalled: commonest pseudosarcomatous lesion; sites — upper limb (volar forearm) most, trunk, head and neck (children); subcutaneous, fascial or intramuscular; painful/tender in ~half; history < 3 months; ultrasound — hypoechoic, fascial tail sign; MRI nonspecific; core biopsy with USP6 FISH/molecular test distinguishes from sarcoma; histology — \"tissue culture-like\" fibroblasts, myxoid stroma, extravasated RBCs, mitoses but no atypia; management — observation with biopsy-proven diagnosis (regresses), or marginal excision (recurrence < 2–5%); intralesional steroid reported; red flags — > 5 cm, deep, growth beyond 3 months → sarcoma pathway.",
age: "Young adults (any age)", specs: ["surg","ortho","onc"],
keywords: ["nodular fasciitis","pseudosarcomatous fasciitis","rapidly growing lump forearm","usp6","fast growing soft tissue lump young adult","benign mimic of sarcoma","subcutaneous nodule rapid growth","fasciitis lump"],
related: ["soft-tissue-sarcoma","lumps-lipoma-cyst","desmoid-tumour","dermatofibrosarcoma-protuberans","neck-lump-adult","groin-lump-adult","elastofibroma-dorsi","tenosynovial-giant-cell-tumour","rhabdomyosarcoma","benign-skin-growths"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A tender lump that appeared and grew quickly over a few weeks (usually 2–3 cm, often on the forearm, in a young adult) may be nodular fasciitis — a benign, self-limiting USP6-driven lesion that mimics sarcoma; follow standard lump red-flag rules (over 5 cm, deep, growing beyond 3 months → sarcoma pathway), get ultrasound and a core biopsy with USP6 testing when uncertain, then either observe a proven lesion (many regress) or excise it — recurrence is rare.${r(1,2)}</p>
<div class="glance">
<div><h4>Growth</h4><p>Weeks.</p></div>
<div><h4>Size</h4><p>2–3 cm.</p></div>
<div><h4>Age</h4><p>20–40.</p></div>
<div><h4>Gene</h4><p>USP6.</p></div>
<div><h4>Mimic</h4><p>Sarcoma.</p></div>
<div><h4>Course</h4><p>Self-limited.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, rapidly growing lumps should have ultrasound at district hospital; those > 5 cm, deep or still growing need surgical/oncology review at JDWNRH with core biopsy (USP6 testing may need referral of tissue) ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Commonest pseudosarcomatous soft-tissue lesion (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>A clonal, transient neoplasm: USP6 fusion drives rapid fibroblastic proliferation, followed by feedback-induced senescence and regression.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Observation vs excision of biopsy-proven lesions.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Rapidly growing, firm, often tender nodule.</li><li>Forearm, trunk, head/neck (children).</li><li>Duration usually &lt; 3 months.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Soft-tissue sarcoma", "&gt; 5 cm, deep, continued growth"],["Desmoid tumour", "Slow, infiltrative, CTNNB1"],["Dermatofibrosarcoma", "Slow plaque, CD34+"],["Epidermoid cyst", "Punctum"],["Lipoma", "Soft, slow"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Ultrasound (fascial tail).</li><li>MRI if deep/large.</li><li>Core biopsy with USP6 FISH/NGS.</li></ul>
` },

{ id: "staging", title: "Nodular fasciitis tool", html: `
<p>Enter size and duration: the tool applies red-flag rules.</p>
<div class="calc" data-calc="nfcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Biopsy-proven: observe (regression common) or marginal excision.${r(1,2)}</li><li>Uncertain: treat as possible sarcoma — specialist centre.</li><li>Analgesia for tenderness.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("ibuprofen")} or ${dr("paracetamol")} for pain.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: head and neck sites; cranial fasciitis variant.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Pathology report 'sarcoma ?'", "Expert soft-tissue pathology, USP6 test"],["Recurrence after excision", "Re-biopsy — rethink diagnosis"],["Patient wants removal", "Marginal excision reasonable"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Misdiagnosis as sarcoma (overtreatment); rare recurrence.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Observation: review at 4–8 weeks for shrinkage.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Rapidly growing lump", [F.s("Ultrasound; size/depth"), F.a, F.d("&gt; 5 cm, deep or growing &gt; 3 months?"), F.b([["Yes", F.e("Sarcoma pathway, core biopsy")], ["No", F.e("Biopsy/USP6 or excise; observe if proven")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Radical surgery for misread sarcoma", "Overtreatment", "Expert pathology"],["Shelling out deep lumps", "Contaminates sarcoma field", "Image and biopsy first"],["Ignoring red flags", "Missed sarcoma", "Size/depth rules"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classic history?", "Rapid growth over weeks.")}
${qa("Intern/MO", "Main mimic?", "Sarcoma.")}
${qa("Specialist", "Molecular hallmark?", "USP6 rearrangement (MYH9–USP6).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">USP6-associated neoplasms review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7943209" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Nodular fasciitis: time-correlated investigation of 17 cases (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8592838/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Self-limited, demographics, USP6, regression", "<span class='warn'>Search summary</span>", "Reviews/series"],["Sites, imaging, red flags, recurrence", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "nfcalc"]], "qc")}
` }
]
});
