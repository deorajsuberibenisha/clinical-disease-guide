/* Thygeson superficial punctate keratitis — NEW (batch N-395, 22 Dec 2026). Related: keratitis, dry-eye, allergic-conjunctivitis, photokeratitis, fungal-keratitis, herpes-zoster-ophthalmicus, uveitis, keratoconus, corneal-transplant-care, cataract-surgery-aftercare. Sources (search summaries): EyeWiki Thygeson superficial punctate keratitis (steroids mainstay at minimum dose; ciclosporin, tacrolimus); University of Iowa EyeRounds case 223 (remission 1–3 days on low-dose steroid ≤ prednisolone acetate 1% twice daily, taper to weekly; steroid-sparing agents); Columbia digital reference (low-dose steroid/ciclosporin shorten recurrences); PMC12883179 tacrolimus case; PMC8012948. Lesion description, white eye, course, HLA association, differentials, antiviral caution and monitoring recalled, marked. Calculator: tspkcalc. */
registerPage({
id: "thygeson-keratitis",
title: "Thygeson superficial punctate keratitis",
subtitle: "EyeWiki, University of Iowa EyeRounds, Columbia reference, case reports (via search summary): corticosteroids are the mainstay at the lowest effective dose and strength; remission usually within 1–3 days of low-dose steroid (no stronger than prednisolone acetate 1% twice daily), slow taper to once-weekly maintenance; steroid-sparing agents (topical ciclosporin, tacrolimus) increase but do not guarantee the chance of stopping steroids without recurrence; low-dose steroid and ciclosporin shorten recurrences; tacrolimus 0.1% ointment single case reports. Recalled: bilateral, recurrent, chronic; young adults; coarse, elevated, grey-white, stellate intraepithelial corneal opacities (central), little or no conjunctival redness (\"white eye with symptoms\"); symptoms — foreign body sensation, photophobia, tearing, mild blur; episodes of weeks alternating with remissions over years (often resolves eventually); cause unknown (possibly viral/immune); HLA-DR3 association; differentials — adenoviral keratitis (red eye, conjunctivitis, nodes, subepithelial infiltrates), HSV, dry eye, exposure keratopathy, toxic keratopathy; avoid antivirals (idoxuridine may cause subepithelial scarring); bandage contact lens for comfort; monitor IOP and cataract on steroids.",
age: "Children to older adults; most often 10–30 years", specs: ["eye"],
keywords: ["thygeson","superficial punctate keratitis","thygeson keratitis","recurrent corneal spots","white eye photophobia","punctate corneal opacities","tspk","chronic punctate keratitis","stellate corneal lesions"],
related: ["keratitis","dry-eye","allergic-conjunctivitis","photokeratitis","fungal-keratitis","herpes-zoster-ophthalmicus","uveitis","keratoconus","corneal-transplant-care","cataract-surgery-aftercare"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Recurrent episodes of gritty, light-sensitive, watery eyes in both eyes with little redness, and small grey-white star-shaped raised spots in the central cornea on the slit lamp, suggest Thygeson superficial punctate keratitis; it is not infectious, settles within days on a very low dose of steroid drops (tapered slowly, sometimes to once a week), and steroid-sparing drops such as ciclosporin can help — monitor eye pressure on steroids and do not use antiviral drops.${r(1,2)}</p>
<div class="glance">
<div><h4>Eyes</h4><p>Both, recurrent.</p></div>
<div><h4>Look</h4><p>White eye.</p></div>
<div><h4>Cornea</h4><p>Grey stellate spots.</p></div>
<div><h4>Treat</h4><p>Low-dose steroid.</p></div>
<div><h4>Spare</h4><p>Ciclosporin drops.</p></div>
<div><h4>Watch</h4><p>Eye pressure.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, recurrent bilateral gritty eyes with corneal spots need slit-lamp diagnosis by the eye team (JDWNRH, regional referral hospitals) before steroid drops are given, because steroids worsen herpes and fungal keratitis — common in agricultural workers; follow up for pressure checks ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Uncommon; course often lasts years with eventual resolution (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Cause unknown; an immune reaction (possibly to a virus) in the corneal epithelium; association with HLA-DR3 reported.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Role of steroid-sparing agents: they may allow steroids to be stopped, but recurrence still occurs; tacrolimus evidence is limited to case reports.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Foreign-body sensation, photophobia, tearing, mild blur; both eyes; recurring.</li><li>Eye looks almost white; minimal conjunctival reaction.</li><li>Slit lamp: coarse, raised, grey-white stellate epithelial lesions, mainly central, staining lightly with fluorescein.</li><li>No scarring; vision returns between episodes.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Adenoviral keratoconjunctivitis", "Red eye, discharge, nodes, contacts affected"],["Herpes simplex keratitis", "Dendrite, usually one eye"],["Dry eye", "Inferior punctate staining, low tear film"],["Exposure keratopathy", "Lid closure problem, inferior staining"],["Toxic keratopathy from drops", "History of many drops"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Slit-lamp examination with fluorescein; corneal sensation (normal; reduced in HSV).</li><li>Intraocular pressure before and during steroid use.</li></ul>
` },

{ id: "staging", title: "TSPK tool", html: `
<p>Enter details: the tool checks for red flags and gives a steroid plan.</p>
<div class="calc" data-calc="tspkcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Low-dose topical steroid (e.g. loteprednol or fluorometholone, or ${dr("prednisolone")} acetate no more than twice daily) for flares, slow taper.${r(1,2)}</li><li>Steroid-sparing: topical ciclosporin or tacrolimus for frequent recurrences.</li><li>Lubricants; bandage contact lens for comfort.</li><li>Avoid antivirals; treat each recurrence early.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Steroid drops: monitor pressure (steroid glaucoma) and lens (cataract) with long-term use.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: careful pressure monitoring on steroids.</li><li>Contact lens wearers: exclude microbial keratitis first.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Steroid needed weekly for years", "Add ciclosporin/tacrolimus, pressure checks"],["Pressure rises on drops", "Switch to soft steroid or steroid-sparing agent"],["Red painful eye during episode", "Reconsider diagnosis — infection"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Steroid-induced glaucoma and cataract; scarring if antivirals misused.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review each flare and every 3–6 months on long-term drops, with pressure check.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Bilateral gritty eyes, corneal spots", [F.s("Slit lamp, sensation, pressure"), F.a, F.d("White eye, stellate central lesions?"), F.b([["Yes", F.e("Low-dose steroid, slow taper")], ["No", F.e("Consider viral, dry eye, other")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Using antivirals", "Scarring, no benefit", "Steroid is treatment"],["High-dose steroid", "Side effects", "Lowest effective dose"],["No pressure checks", "Steroid glaucoma", "Measure IOP"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Typical eye appearance?", "White, quiet eye with symptoms.")}
${qa("Intern/MO", "First-line treatment?", "Low-dose topical steroid.")}
${qa("Specialist", "Steroid-sparing options?", "Topical ciclosporin or tacrolimus.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">EyeWiki. Thygeson superficial punctate keratitis (via search summary). <a href="https://eyewiki.aao.org/Thygeson_Superficial_Punctate_Keratitis" target="_blank" rel="noopener">EyeWiki</a></li>
<li id="ref-2">University of Iowa EyeRounds. Thygeson's SPK case 223 (via search summary). <a href="https://eyerounds.org/cases/223-thygesons-SPK.htm" target="_blank" rel="noopener">EyeRounds</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Steroid strategy, steroid-sparing agents", "<span class='warn'>Search summary</span>", "EyeWiki/EyeRounds"],["Lesion appearance, course, differentials", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "tspkcalc"]], "qc")}
` }
]
});
