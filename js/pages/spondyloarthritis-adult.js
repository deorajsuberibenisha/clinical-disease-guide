/* Axial spondyloarthritis / ankylosing spondylitis — adults. NEW page (batch N-13, 4 Dec 2026, session f75a768b).
   Sources read directly: ASAS-EULAR recommendations for the management of axial spondyloarthritis: 2022 update (Ramiro S, et al. Ann Rheum Dis
   2023;82:19–34, doi:10.1136/ard-2022-223296 — abstract read: 5 principles, 15 recommendations; treat-to-target and monitoring; non-pharmacological
   management; NSAIDs first-choice; analgesics; long-term glucocorticoids and csDMARDs discouraged for pure axial disease; bDMARD (TNFi, IL-17i) or
   JAK inhibitor if ASDAS ≥2.1 after ≥2 NSAIDs failed plus raised CRP, MRI sacroiliitis or radiographic sacroiliitis; TNF monoclonal antibodies for
   recurrent uveitis/IBD, IL-17i for psoriasis; re-evaluate on failure; tapering in remission; surgery and spinal fractures); Merck Manual
   Professional — Ankylosing spondylitis (Yaseen, May 2026, updated Oct 2026: inflammatory back pain, nocturnal, morning stiffness relieved by activity;
   kyphosis, reduced chest expansion; peripheral joints, dactylitis, Achilles/patellar enthesitis; systemic ~25% — anterior uveitis, aortic
   insufficiency/aortitis, conduction defects, lung apical fibrosis; suspect in young men; ESR, CRP, FBC, HLA-B27 (~90% of White patients, up to 10% of
   population); SI joint/lumbosacral X-ray, MRI if X-ray normal; ASAS criteria; NSAIDs lowest effective dose, maximal when active; TNFi, IL-17i,
   JAK; exercises). NEML 2025 (indomethacin 25 mg, diclofenac, ibuprofen, sulfasalazine 500 mg). ASAS inflammatory back pain criteria used in the
   helper are not read directly — marked. Covers remaining-list item 'Ankylosing spondylitis and spondyloarthritis'. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "spondyloarthritis-adult",
title: "Axial Spondyloarthritis (Ankylosing Spondylitis)",
subtitle: "A young adult with back pain for months that is worse at night and in the morning and eases with exercise: check CRP, HLA-B27 and sacroiliac imaging, give a full-dose NSAID and daily exercise, and watch for uveitis",
age: "Adult", specs: ["rheum", "ortho", "rehab"],
keywords: ["ankylosing spondylitis", "axial spondyloarthritis", "axSpA", "inflammatory back pain", "sacroiliitis", "HLA-B27", "bamboo spine", "enthesitis", "dactylitis", "anterior uveitis back pain", "NSAID back pain", "TNF inhibitor", "spondyloarthropathy", "psoriatic arthritis", "IBD arthritis"],
related: ["lbp-adult", "uveitis", "reactive-arthritis", "psoriasis", "crohns-adult", "uc-adult", "ra-adult", "potts-adult", "osteoporosis-adult"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Chronic back pain that starts before 40, comes on slowly, is worse at night and in the morning and <b>improves with exercise, not rest</b> is inflammatory back pain — think spondyloarthritis ${r(2)} ${LB.exp("ASAS IBP — STANDARD")}.</p>
<div class="glance">
<div><h4>Test</h4><p>ESR/CRP, FBC, HLA-B27; X-ray sacroiliac joints; MRI if X-ray normal ${r(2)}.</p></div>
<div><h4>Treat</h4><p>Daily exercise/physiotherapy + NSAID (e.g. <a href="#/fdb/indometacin">indomethacin</a>, ${dr("diclofenac")}) — first choice ${r(1)} ${r(2)}.</p></div>
<div><h4>Avoid</h4><p>Long-term steroids and DMARDs for pure back disease ${r(1)}.</p></div>
<div><h4>Watch</h4><p>Painful red eye (uveitis), heart murmur (aortic regurgitation), fractures after minor falls ${r(2)} ${P("uveitis", "Uveitis")}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Indomethacin, diclofenac, ibuprofen and sulfasalazine are on the NEML; biologics are not ${r(3)}. In Bhutan always exclude <b>TB spine</b> in back pain with fever, weight loss or focal tenderness ${P("potts-adult", "Pott's spine")} ${LB.loc()}.</p>`)}
` },

{ id: "overview", title: "The spondyloarthritis family", html: `
${tbl(["Form", "Features"], [
["Radiographic axial SpA (ankylosing spondylitis)", "Sacroiliitis on X-ray " + r(2)],
["Non-radiographic axial SpA", "Sacroiliitis on MRI only " + r(2)],
["Psoriatic arthritis", "Psoriasis, dactylitis, nail changes " + P("psoriasis", "Psoriasis")],
["Enteropathic arthritis", "Crohn's or ulcerative colitis " + P("crohns-adult", "Crohn's")],
["Reactive arthritis", "After gut or genital infection " + P("reactive-arthritis", "Reactive arthritis")]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `${F.chart("axSpA", [F.s("HLA-B27 + microbial/mechanical triggers"), F.a, F.s("Enthesitis and inflammation of sacroiliac joints and spine"), F.a, F.e("New bone formation → fusion (bamboo spine), kyphosis")])} <p>${r(2)}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "ASAS-EULAR 2022", "Local reality", "This guide"], [
["After 2 NSAIDs fail", "TNFi or IL-17i (ASDAS ≥2.1 + CRP/MRI/X-ray)", "Biologics not on NEML", "Specialist referral; continue NSAID + exercise " + r(1) + " " + r(3)],
["Peripheral arthritis", "csDMARD may be considered", "Sulfasalazine available", "Sulfasalazine for peripheral joints only " + LB.exp("STANDARD")]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Inflammatory back/buttock pain, nocturnal, morning stiffness relieved by activity ${r(2)}.</li>
<li>Reduced spinal movement and chest expansion; kyphosis in late untreated disease ${r(2)}.</li>
<li>Peripheral arthritis (hips, shoulders, knees), dactylitis, Achilles/plantar enthesitis ${r(2)}.</li>
<li>Systemic (~25%): recurrent anterior uveitis, aortic regurgitation, conduction block, apical lung fibrosis; fatigue, anaemia ${r(2)}.</li>
</ul>
<h3>The typical patient</h3>
<p>A 26-year-old monk from Punakha has had low back and buttock pain for 2 years, waking him at 3 am and stiff for an hour each morning; it eases after walking. He had a painful red eye last year. CRP raised, HLA-B27 positive, X-ray shows bilateral sacroiliitis. <b>Ankylosing spondylitis</b>: full-dose NSAID, daily exercises, uveitis warning, rheumatology ${r(1)} ${r(2)}.</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Mechanical back pain", "Worse with activity, better with rest " + P("lbp-adult", "Low back pain")],
["TB spine", "Fever, weight loss, gibbus, disc destruction " + P("potts-adult", "Pott's spine")],
["Brucellosis sacroiliitis", "Animal/milk exposure, fever " + P("brucellosis", "Brucellosis")],
["DISH (older)", "Flowing osteophytes, normal SI joints " + LB.exp("STANDARD")],
["Osteitis condensans ilii", "Postpartum women, iliac sclerosis " + LB.exp("STANDARD")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>ESR, CRP, FBC; HLA-B27 (supports, not diagnostic) ${r(2)}.</li>
<li>X-ray pelvis/sacroiliac joints and lumbosacral spine; MRI sacroiliac joints if X-ray normal ${r(2)}.</li>
<li>RF, anti-CCP, ANA only if peripheral arthritis suggests another disease ${r(2)}.</li>
<li>ECG and echo if murmur or palpitations ${r(2)} ${LB.exp("STANDARD")}.</li>
</ul>
` },

{ id: "staging", title: "Inflammatory back pain helper", html: `<div class="calc" data-calc="ibpcheck"></div>` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Exercise and physiotherapy</b> daily: spinal extension, posture, breathing; stop smoking ${r(1)} ${r(2)}.</li>
<li><b>NSAIDs first-line</b>: lowest effective dose, but full doses when active; try a second NSAID before calling failure ${r(1)} ${r(2)}.</li>
<li>Analgesics for residual pain; local steroid injection for enthesitis/sacroiliitis (specialist) ${r(1)} ${LB.exp("INJECTION STANDARD")}.</li>
<li>No long-term systemic steroids or DMARDs for pure axial disease; ${dr("sulfasalazine")} may help peripheral arthritis ${r(1)} ${LB.exp("STANDARD")}.</li>
<li>Biologics (TNF or IL-17 inhibitor) if active despite 2 NSAIDs with raised CRP or imaging inflammation — specialist ${r(1)}.</li>
<li>Uveitis: same-day ophthalmology ${P("uveitis", "Uveitis")}; spinal fracture after minor trauma: image ${r(1)}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use", "NEML 2025"], [
[`<a href="#/fdb/indometacin">Indomethacin</a>`, "NSAID, active disease " + r(2), "25 mg capsule"],
[dr("diclofenac"), "NSAID " + r(2), "Listed"],
[dr("ibuprofen"), "NSAID " + r(2), "Listed"],
[dr("sulfasalazine"), "Peripheral arthritis " + LB.exp("STANDARD"), "500 mg"],
[dr("omeprazole"), "Stomach protection on long NSAIDs " + LB.exp("STANDARD"), "20 mg"],
["TNF / IL-17 inhibitors", "Refractory " + r(1), "Not listed " + r(3)]
])}
` },

{ id: "populations", title: "Special groups", html: `<ul><li><b>Women:</b> often peripheral onset, diagnosed late ${r(2)}.</li><li><b>Pregnancy:</b> avoid NSAIDs in late pregnancy ${LB.exp("STANDARD")}.</li><li><b>Children:</b> enthesitis-related JIA ${P("jia-child", "JIA")}.</li></ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["New severe neck pain after a minor fall in AS", "Fused spine fractures easily — immobilise, CT/MRI " + r(1)],
["NSAID causing dyspepsia", "Add PPI; try another NSAID"],
["Back pain + fever + weight loss", "Exclude TB/brucellosis first " + P("potts-adult", "Pott's spine")]
])}
` },

{ id: "complications", title: "Complications", html: `<p>Spinal fusion and kyphosis, spinal fractures, uveitis, aortic regurgitation, heart block, osteoporosis, restrictive lung disease ${r(2)}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Symptoms, CRP and function every few months while active; adjust treatment to target ${r(1)} ${LB.exp("INTERVAL STANDARD")}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Back pain ≥3 months, onset &lt;45", [F.d("Inflammatory features?"), F.a, F.b([["Yes", F.s("CRP, HLA-B27, SI X-ray/MRI")], ["No", F.s("Mechanical back pain pathway")]]), F.a, F.e("axSpA: exercise + NSAID; specialist if active after 2 NSAIDs")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Labelling as mechanical back pain for years", "Delayed diagnosis, deformity", "Ask about night pain and stiffness"],
["Long-term steroids", "No benefit for axial disease, harm", "Avoid " + r(1)],
["Missing uveitis", "Vision loss", "Teach red-eye warning"]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "First-line drug treatment of axSpA?", "NSAIDs (with exercise).")}
${qa("Intern/MO", "Commonest extra-articular feature?", "Acute anterior uveitis.")}
${qa("Registrar", "When are biologics indicated (ASAS-EULAR 2022)?", "ASDAS ≥2.1 despite ≥2 NSAIDs, with raised CRP, MRI or X-ray sacroiliitis.")}
${qa("Specialist", "Which biologic is preferred with recurrent uveitis?", "A TNF monoclonal antibody (adalimumab, infliximab).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ramiro S, et al. ASAS-EULAR recommendations for the management of axial spondyloarthritis: 2022 update. Ann Rheum Dis 2023;82(1):19–34. doi:10.1136/ard-2022-223296</li>
<li id="ref-2">Merck Manual Professional Edition. Ankylosing spondylitis (Yaseen K, May 2026, updated Oct 2026).</li>
<li id="ref-3">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["ASAS-EULAR 2022", "<span class='pass'>Abstract read</span>", ""], ["Merck AS", "<span class='pass'>Read</span>", "4 Dec 2026"], ["IBP criteria, sulfasalazine role", "<span class='unv'>Standard</span>", "Marked"]], "qc")}` }
]
});
})();
