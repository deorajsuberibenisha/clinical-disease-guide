/* Elastofibroma dorsi — NEW (batch N-422, 22 Dec 2026). Related: lumps-lipoma-cyst, soft-tissue-sarcoma, nodular-fasciitis, desmoid-tumour, shoulder-adult, rotator-cuff-disorders, bone-metastases, neck-lump-adult, chest-wall-pain, benign-skin-growths. Sources (search summaries): Elastofibroma dorsi management, outcome and review (PubMed 20130320 — MRI diagnosis, no biopsy, observation); PubMed 33952447 (2021 review); PubMed 15055873 (case and review); PMC11591370; J Surg Case Rep 2026 (rjag347); Anticancer Res 2021 41:2211 (wait-and-see, biopsy unnecessary, atypical features); Radsource MRI; PMC5687875 (bilateral virtually eliminates malignancy, prognosis). Location, pathogenesis, CT prevalence, symptoms, size, CT/US appearance, surgical indications, seroma, differential recalled, marked. Calculator: efdcalc. */
registerPage({
id: "elastofibroma-dorsi",
title: "Elastofibroma dorsi",
subtitle: "Reviews and series (via search summary): peak 7th–8th decades, female predominance; firm, slow-growing, painless mass, may be bilateral; MRI — lenticular, poorly circumscribed, heterogeneous mass with alternating fibrous and fatty strands (\"striated/feathery\" pattern), pathognomonic; bilateral lesion virtually excludes malignancy; preoperative biopsy unnecessary in most cases when MRI typical; \"wait and see\" reasonable, immediate surgery no longer standard; atypical features (bone destruction, chest wall invasion) raise concern; excellent prognosis, recurrence extremely rare. Recalled: benign fibroelastic pseudotumour beneath serratus anterior/latissimus dorsi at inferior scapular angle; repetitive shoulder friction (manual labour) implicated; found in up to 2–24% of elderly on CT; symptoms — mass visible on arm flexion, clunking/snapping scapula, discomfort; usually 5–10 cm; CT — soft tissue density similar to muscle with fat streaks; ultrasound — layered echogenic pattern; surgery for pain/functional limitation/large size or diagnostic doubt — marginal excision; post-operative seroma and haematoma common (drains, compression); differential — lipoma, sarcoma (liposarcoma), desmoid, metastasis, haematoma.",
age: "Older adults (60+)", specs: ["surg","ortho"],
keywords: ["elastofibroma dorsi","lump under shoulder blade","subscapular mass elderly","lump appears raising arm","snapping scapula lump","bilateral back lumps scapula","fibroelastic pseudotumour","infrascapular mass"],
related: ["lumps-lipoma-cyst","soft-tissue-sarcoma","nodular-fasciitis","desmoid-tumour","shoulder-adult","rotator-cuff-disorders","bone-metastases","neck-lump-adult","chest-wall-pain","benign-skin-growths"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A firm, painless lump under the lower tip of the shoulder blade in an older adult — often seen only when the arm is raised forward, sometimes on both sides — is usually elastofibroma dorsi, a harmless fibro-fatty pseudotumour; typical MRI (striped fibrous and fatty layers) is diagnostic so biopsy is usually unnecessary, and observation is fine; excise only for pain, snapping scapula, large size or atypical imaging (bone or chest wall invasion), warning about postoperative seroma.${r(1,2)}</p>
<div class="glance">
<div><h4>Site</h4><p>Under scapula.</p></div>
<div><h4>Age</h4><p>60–80.</p></div>
<div><h4>MRI</h4><p>Striated.</p></div>
<div><h4>Bilateral</h4><p>Reassuring.</p></div>
<div><h4>Biopsy</h4><p>Usually not.</p></div>
<div><h4>Surgery</h4><p>If symptomatic.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, older farmers with lumps under the shoulder blade can have ultrasound/CT at regional hospitals; typical bilateral appearances can be observed; refer atypical or large painful lesions to surgery at JDWNRH ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common on CT in the elderly, often unnoticed (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Reactive proliferation of fibroblasts producing abnormal elastic fibres, probably from repetitive friction between scapula and chest wall.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Observation vs routine excision.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Painless mass at inferior scapular angle, visible on forward flexion.</li><li>Snapping/clunking scapula, mild ache.</li><li>Bilateral in some.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Lipoma", "Homogeneous fat on MRI"],["Liposarcoma", "Thick septa, nodules, growth"],["Desmoid tumour", "Younger, infiltrative"],["Metastasis", "Known cancer, bone destruction"],["Haematoma", "Trauma, evolving signal"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Ultrasound/CT; MRI confirms.</li><li>Biopsy only if atypical.</li></ul>
` },

{ id: "staging", title: "Elastofibroma tool", html: `
<p>Enter size: the tool suggests management.</p>
<div class="calc" data-calc="efdcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Typical, asymptomatic: reassure, observe.${r(1,2)}</li><li>Symptomatic/large: marginal excision; drain and compression.</li><li>Atypical: biopsy, sarcoma pathway.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Simple analgesia.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Manual labourers: common; reassure.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Unilateral lump, atypical MRI", "Biopsy/sarcoma referral"],["Seroma after excision", "Aspiration, compression"],["Incidental on CT chest", "No action if typical"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Post-operative seroma/haematoma; rare recurrence.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Not needed for typical lesions.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Infrascapular lump, older adult", [F.s("Ultrasound/MRI"), F.a, F.d("Typical striated pattern?"), F.b([["Yes", F.e("Observe; excise if symptomatic")], ["No", F.e("Biopsy, sarcoma pathway")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Biopsy of typical lesion", "Unnecessary", "MRI diagnosis"],["Missing the lesion (arm at side)", "Not seen", "Examine with arm flexed"],["No drain after excision", "Seroma", "Drain/compression"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Typical location?", "Under the inferior scapular angle.")}
${qa("Intern/MO", "Diagnostic imaging?", "MRI (striated fibrous/fat pattern).")}
${qa("Specialist", "Common post-operative problem?", "Seroma.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Elastofibroma dorsi: management, outcome and review (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/20130320/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Elastofibroma dorsi review (Anticancer Res 2021, via search summary). <a href="https://ar.iiarjournals.org/content/41/5/2211" target="_blank" rel="noopener">IIAR</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Demographics, MRI, no biopsy, observation", "<span class='warn'>Search summary</span>", "Reviews/series"],["Location, pathogenesis, seroma", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "efdcalc"]], "qc")}
` }
]
});
