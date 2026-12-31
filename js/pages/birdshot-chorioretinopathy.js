/* Birdshot chorioretinopathy — NEW (batch N-416, 22 Dec 2026). Related: uveitis, vkh-disease, sympathetic-ophthalmia, ocular-toxoplasmosis, sarcoidosis, syphilis, central-serous-chorioretinopathy, retinitis-pigmentosa, low-vision, long-term-steroid-therapy. Sources (search summaries): Bousquet 2022 J Clin Med review (PMC9410532 — HLA-A29 > 95%, naming, no consensus, TNF inhibitors, adalimumab trial 30/229, 19-patient series); Minos 2016 Orphanet J Rare Dis (PMC4866419 — diagnosis, monitoring); StatPearls NBK554416 (radial lesions around disc); PMC10723180 (2023 case — ERG/VEP, autofluorescence); MDPI review report. Demographics, symptoms, CMO, ICG findings, OCT/ERG/field monitoring, differential, steroid and antimetabolite use, long-term course recalled, marked. Calculator: bscalc. */
registerPage({
id: "birdshot-chorioretinopathy",
title: "Birdshot chorioretinopathy",
subtitle: "Reviews (via search summary): strong HLA-A29 association (> 95% of patients) — necessary but not sufficient (common in population); rare HLA-A29-negative cases; named 1980 for cream-coloured choroidal spots resembling shotgun pellet marks, radially oriented around the optic disc; full-field ERG shows global retinal dysfunction, VEP optic nerve dysfunction (case report); fundus autofluorescence used; no consensus on treatment regimen or duration; conventional immunosuppressants first, TNF inhibitors (infliximab, adalimumab) for refractory disease; adalimumab approval trial included 30/229 birdshot patients; 19-patient report visual acuity gains, complete remission rare. Recalled: white adults 40–60 (northern European), women slightly more; bilateral chronic posterior uveitis with minimal anterior inflammation; symptoms — floaters, blurred vision, nyctalopia, impaired colour/contrast vision, photopsia, often good acuity early (symptoms exceed acuity loss); vitritis, retinal vasculitis, cystoid macular oedema (main cause of vision loss), optic disc oedema; ICG angiography shows more hypofluorescent dark dots than visible clinically (choroidal activity marker); OCT for CMO; ERG (30 Hz flicker implicit time) and visual fields to monitor; exclude syphilis, TB, sarcoidosis, lymphoma (vitreoretinal), VKH; treatment — corticosteroids (oral/periocular/intravitreal implant) bridge, steroid-sparing antimetabolites (mycophenolate, methotrexate), calcineurin inhibitors (ciclosporin), biologics; long-term (years) treatment; untreated progressive retinal atrophy and vision loss.",
age: "Adults 40–60 years", specs: ["eye","rheum"],
keywords: ["birdshot chorioretinopathy","birdshot uveitis","hla a29","cream coloured choroidal spots","posterior uveitis night blindness","vitiliginous chorioretinitis","bilateral posterior uveitis older adult","shotgun pellet fundus"],
related: ["uveitis","vkh-disease","sympathetic-ophthalmia","ocular-toxoplasmosis","sarcoidosis","syphilis","central-serous-chorioretinopathy","retinitis-pigmentosa","low-vision","long-term-steroid-therapy"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A middle-aged adult with bilateral floaters, poor night and colour vision and blurred vision — often with surprisingly good acuity — and multiple cream-coloured oval spots radiating from the optic disc probably has birdshot chorioretinopathy; HLA-A29 is positive in almost all; exclude syphilis, TB, sarcoidosis and lymphoma, monitor macular oedema (OCT), ERG and fields, and treat early with steroids plus long-term steroid-sparing immunosuppression (biologics if refractory).${r(1,2)}</p>
<div class="glance">
<div><h4>Spots</h4><p>Cream, radial.</p></div>
<div><h4>HLA</h4><p>A29.</p></div>
<div><h4>Symptoms</h4><p>Night, colour.</p></div>
<div><h4>Risk</h4><p>Macular oedema.</p></div>
<div><h4>Monitor</h4><p>OCT, ERG.</p></div>
<div><h4>Treat</h4><p>Immunosuppression.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, bilateral posterior uveitis needs ophthalmology at JDWNRH; test for syphilis and TB before steroids; ${dr("prednisolone")} with ${dr("methotrexate")} or ${dr("azathioprine")} can be given locally; HLA-A29, ICG angiography and ERG need referral ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>About 1–3% of uveitis in Western centres; rare in Asians (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>HLA-A29-restricted T-cell autoimmunity (possibly to retinal S-antigen) causes choroidal granulomatous inflammation and retinal vasculitis with progressive photoreceptor loss.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Treatment choice and duration lack consensus.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Floaters, blurred vision, nyctalopia, poor colour/contrast.</li><li>Vitritis, cream choroidal spots, vasculitis.</li><li>Cystoid macular oedema, disc oedema.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Sarcoid uveitis", "Granulomas, raised ACE, chest findings"],["Syphilis", "Serology positive"],["TB choroiditis", "IGRA, serpiginous lesions"],["Vitreoretinal lymphoma", "Older, vitreous cells, MRI brain"],["VKH", "Asian, exudative detachments, meningism"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>HLA-A29; syphilis serology, IGRA, chest imaging, ACE.</li><li>OCT, fluorescein and ICG angiography.</li><li>ERG and visual fields for monitoring.</li></ul>
` },

{ id: "staging", title: "Birdshot tool", html: `
<p>Enter acuity and findings: the tool suggests activity and treatment.</p>
<div class="calc" data-calc="bscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Steroids: oral ${dr("prednisolone")}, periocular or intravitreal implant.${r(1,2)}</li><li>Steroid-sparing: mycophenolate, ${dr("methotrexate")}, ${dr("ciclosporin")}.</li><li>Refractory: adalimumab/${dr("infliximab")}.</li><li>Treat for years; taper slowly.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Long-term steroids: cataract, glaucoma, bone loss; biologics need TB screening.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Older adults: steroid side effects — early steroid-sparing.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Good acuity but worsening ERG", "Escalate treatment"],["CMO persists", "Periocular/intravitreal steroid"],["HLA-A29 negative typical picture", "Diagnosis still possible; exclude mimics"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>CMO, retinal atrophy, optic atrophy, cataract, glaucoma, vision loss.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Every 3–6 months: OCT, fields, ERG yearly.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Bilateral posterior uveitis + cream spots", [F.s("Exclude syphilis/TB/sarcoid; HLA-A29"), F.a, F.d("Typical birdshot?"), F.b([["Yes", F.e("Steroid + steroid-sparing; monitor")], ["No", F.e("Treat alternative cause")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Judging by acuity alone", "Silent progression", "ERG/fields"],["Steroids before syphilis test", "Worsening infection", "Screen first"],["Stopping treatment early", "Relapse", "Long-term therapy"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "HLA association?", "HLA-A29.")}
${qa("Intern/MO", "Main cause of vision loss?", "Cystoid macular oedema.")}
${qa("Specialist", "Refractory treatment?", "TNF inhibitors (adalimumab/infliximab).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Birdshot chorioretinopathy: a review (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9410532/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Birdshot chorioretinopathy: current knowledge and new concepts (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC4866419/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["HLA-A29, lesions, treatment approach", "<span class='warn'>Search summary</span>", "Reviews"],["Symptoms, CMO, monitoring, differential", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "bscalc"]], "qc")}
` }
]
});
