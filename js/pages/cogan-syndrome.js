/* Cogan syndrome — NEW (batch N-306, 22 Dec 2026). Related: keratitis, uveitis, sudden-sensorineural-hearing-loss, meniere-disease, vasculitis-adult, takayasu-arteritis, syphilis, hearing-loss, vertigo-adult, tinnitus. Sources (search summaries): D'Aguanno V et al. Cogan syndrome review (J Multidiscip Healthc 2017, PMC5743115 — corticosteroids first line; AVD treatment challenging; data case series); MSD/Merck Manual (topical/systemic glucocorticoids; keratitis responds well; aortitis may be life-threatening; cyclophosphamide, methotrexate, ciclosporin, infliximab, rituximab for recalcitrant); StatPearls NBK580546; aortitis ~10%; permanent hearing loss ~50% despite treatment. Chapel Hill classification, steroid dose, cochlear implant recalled, marked. Calculator: cogancalc. */
registerPage({
id: "cogan-syndrome",
title: "Cogan syndrome",
subtitle: "A rare autoimmune vasculitis of young adults (variable-vessel vasculitis in the Chapel Hill 2012 classification; recalled). Features: Ocular inflammation: interstitial keratitis (typical) or scleritis/uveitis (atypical); Audiovestibular dysfunction: Ménière-like attacks of vertigo, tinnitus and rapidly progressive sensorineural hearing loss; Systemic vasculitis in some: aortitis in about 10%, which can be life-threatening (via search summary); Investigations: exclude syphilis (interstitial keratitis) and other causes; audiometry; slit lamp; CRP/ESR; aortic imaging. Treatment (via search summary): Glucocorticoids are first line: topical for keratitis (usually responds well); systemic for audiovestibular or systemic disease, started early (recalled: high-dose prednisolone 1 mg/kg); Recalcitrant cases: methotrexate, cyclophosphamide, ciclosporin, infliximab (TNF blockers increasingly used) or rituximab; Cochlear implantation for profound deafness (recalled); Even with treatment, about half may have permanent hearing loss.",
age: "Young adults (20s–30s)", specs: ["rheum","eye","ent"],
keywords: ["Cogan syndrome","interstitial keratitis hearing loss","audiovestibular vertigo keratitis","autoimmune inner ear disease","aortitis young adult","variable vessel vasculitis","Ménière-like attacks eye redness","glucocorticoids sensorineural hearing loss","infliximab Cogan","cochlear implant autoimmune deafness","syphilis interstitial keratitis differential","scleritis uveitis hearing loss"],
related: ["keratitis","uveitis","sudden-sensorineural-hearing-loss","meniere-disease","vasculitis-adult","takayasu-arteritis","syphilis","hearing-loss","vertigo-adult","tinnitus"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A young adult with red, photophobic eyes (interstitial keratitis) and sudden vertigo, tinnitus and hearing loss has Cogan syndrome until proven otherwise — exclude syphilis, start glucocorticoids urgently (topical for the eye, high-dose systemic for hearing or systemic disease), screen the aorta, and escalate to steroid-sparing agents or TNF blockers early, because about half are left with permanent hearing loss.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Eye</h4><p>Interstitial keratitis.</p></div>
<div><h4>Ear</h4><p>Vertigo + SNHL.</p></div>
<div><h4>Vessels</h4><p>Aortitis ~10%.</p></div>
<div><h4>Exclude</h4><p>Syphilis.</p></div>
<div><h4>Treat</h4><p>Steroids early.</p></div>
<div><h4>Hearing</h4><p>~50% permanent loss.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, a young adult with red eyes and sudden hearing loss needs same-day JDWNRH ophthalmology and ENT review; start steroids after syphilis serology is sent ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare vasculitis ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Autoimmunity against inner ear and corneal antigens; vasculitis.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Second-line agent choice.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Eye pain, redness, photophobia; vertigo, tinnitus, deafness; fever, arthralgia.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Syphilis, Ménière disease, Susac syndrome, GPA, sarcoidosis, viral labyrinthitis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Slit lamp, audiometry, syphilis serology, ANCA, CRP, MRI internal acoustic meatus, aortic imaging.</li></ul>
` },

{ id: "staging", title: "Cogan tool", html: `
<p>Tick findings: the tool suggests management.</p>
<div class="calc" data-calc="cogancalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Steroids, immunosuppression, hearing rehabilitation.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("prednisolone")}; ${dr("methotrexate")}; infliximab (specialist).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: rare, similar approach.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Bilateral rapid hearing loss + keratitis", "High-dose steroids now"],["Aortic regurgitation murmur", "Aortitis — imaging, cardiology"],["Hearing worsening on steroids", "Add steroid-sparing/biologic"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Deafness, vestibular failure, aortic aneurysm/regurgitation.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Audiometry, eye and aortic surveillance.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Red eye + vertigo/hearing loss", [F.s("Syphilis serology, slit lamp, audiometry"), F.a, F.d("Interstitial keratitis + SNHL?"), F.b([["Yes", F.e("Cogan — steroids, aortic screen")], ["No", F.e("Other diagnosis")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating as conjunctivitis + Ménière", "Permanent deafness", "Link eye and ear"],["Delaying steroids", "Hearing loss", "Start early"],["No aortic check", "Missed aortitis", "Image"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Eye lesion?", "Interstitial keratitis.")}
${qa("Intern/MO", "Must exclude?", "Syphilis.")}
${qa("Specialist", "Life-threatening complication?", "Aortitis.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">D'Aguanno V et al. Cogan syndrome (2017) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5743115/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">MSD Manual. Cogan syndrome (via search summary). <a href="https://www.msdmanuals.com/professional/eye-disorders/corneal-disorders/cogan-syndrome" target="_blank" rel="noopener">MSD</a></li>
<li id="ref-3">StatPearls. Cogan syndrome (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK580546/" target="_blank" rel="noopener">NCBI</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Features, treatment", "<span class='warn'>Search summary</span>", "Reviews"],["Classification, dose", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "cogancalc"]], "qc")}
` }
]
});
