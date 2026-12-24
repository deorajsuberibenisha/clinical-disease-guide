/* Pseudoexfoliation syndrome and glaucoma — NEW (batch N-320, 22 Dec 2026). Related: glaucoma, cataract, eye-pain-approach, low-vision, redeye-adult, diabetic-retinopathy, falls-older-adults, visual-field-defects, eye-injury, retinal-vein-occlusion. Sources (search summaries): PXF reviews (PMC4641922 — LOXL1 alleles vary; zonular instability; PMC6402616, PMC10442753; Canadian J Optom review — higher peak IOP, fluctuations, faster field loss, medication failure, more surgery; SLT mechanism; 9–18% occludable angles); EyeWiki pseudoexfoliative glaucoma and cataract surgery in PXF (poor dilation + zonular weakness; capsular rupture, zonular dialysis, vitreous loss; rings/hooks); StatPearls NBK574522. Epidemiology, unilateral onset, drug choice, trabeculectomy recalled, marked. Calculator: pxfcalc. */
registerPage({
id: "pseudoexfoliation-syndrome",
title: "Pseudoexfoliation syndrome and glaucoma",
subtitle: "An age-related systemic disorder in which fibrillar material is deposited on the lens capsule, pupil margin, zonules and trabecular meshwork (via search summary). LOXL1 variants are strongly associated, but risk alleles vary by population. Glaucoma (via search summary): pseudoexfoliative glaucoma is more aggressive than POAG, with higher peak IOP, more fluctuation, faster field loss, more medication failure and more surgery. About 9–18% of eyes have occludable angles. Cataract surgery (via search summary): poor dilation and zonular weakness raise the risk of capsular rupture, zonular dialysis, vitreous loss and lens subluxation; rings or hooks may be needed. SLT (via search summary): clears meshwork debris; it may suit poor adherence but has fewer studies. Recalled: common in older Scandinavian, Himalayan and other populations; often unilateral at first; check IOP every visit; prostaglandin analogues first-line; trabeculectomy if needed.",
age: "Older adults (60+)", specs: ["eye"],
keywords: ["pseudoexfoliation syndrome","exfoliation glaucoma","LOXL1","white flaky material lens capsule","zonular weakness cataract surgery","poor pupil dilation","high IOP fluctuation","selective laser trabeculoplasty","capsular tension ring","lens subluxation","angle closure pseudoexfoliation","faster visual field loss"],
related: ["glaucoma","cataract","eye-pain-approach","low-vision","redeye-adult","diabetic-retinopathy","falls-older-adults","visual-field-defects","eye-injury","retinal-vein-occlusion"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">White flaky material on the lens and pupil margin in an older adult is pseudoexfoliation — check intraocular pressure at every visit because glaucoma develops more often and progresses faster than POAG, treat raised IOP early (prostaglandin analogue, SLT, surgery if needed), watch for angle closure, and warn the cataract surgeon about poor dilation and weak zonules.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Sign</h4><p>Flaky lens material.</p></div>
<div><h4>Gene</h4><p>LOXL1.</p></div>
<div><h4>Glaucoma</h4><p>Aggressive.</p></div>
<div><h4>IOP</h4><p>Every visit.</p></div>
<div><h4>Cataract</h4><p>Weak zonules.</p></div>
<div><h4>Laser</h4><p>SLT.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, pseudoexfoliation is common in older highland populations (recalled); cataract camps should note PXF for surgical planning; tonometry at eye units ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Commonest identifiable cause of secondary open-angle glaucoma ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Abnormal extracellular matrix deposition; trabecular obstruction.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>SLT as first-line.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Often asymptomatic; asymmetric IOP; phacodonesis.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>POAG, pigment dispersion, true exfoliation (heat), uveitic glaucoma.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Slit lamp (dilated), IOP, gonioscopy, optic disc OCT, visual fields.</li></ul>
` },

{ id: "staging", title: "PXF tool", html: `
<p>Enter values: the tool suggests a plan.</p>
<div class="calc" data-calc="pxfcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>IOP control; cataract planning.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Prostaglandin analogue; ${dr("timolol")}; ${dr("acetazolamide")} (acute).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Cataract surgery: experienced surgeon; capsular tension ring.</li><li>Asthma: avoid timolol.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["IOP 34 one eye, PXF", "Treat promptly; fields"],["Dense cataract + PXF", "Plan for zonular weakness"],["Shallow angle", "Gonioscopy; laser iridotomy"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Glaucoma blindness, lens dislocation, surgical complications.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>IOP 6–12 monthly even without glaucoma.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Pseudoexfoliation seen", [F.s("IOP, disc, gonioscopy"), F.a, F.d("Raised IOP or damage?"), F.b([["Yes", F.e("Treat: drops/SLT/surgery")], ["No", F.e("Monitor 6–12 monthly")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Undilated exam", "Missed PXF", "Dilate"],["Infrequent IOP checks", "Rapid loss", "Monitor"],["Unprepared cataract surgery", "Complications", "Plan"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Gene?", "LOXL1.")}
${qa("Intern/MO", "Cataract risk?", "Zonular weakness.")}
${qa("Specialist", "Glaucoma behaviour?", "Aggressive, high fluctuating IOP.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Pseudoexfoliation review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4641922/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">EyeWiki pseudoexfoliative glaucoma (via search summary). <a href="https://eyewiki.aao.org/Pseudoexfoliative_Glaucoma" target="_blank" rel="noopener">EyeWiki</a></li>
<li id="ref-3">EyeWiki cataract surgery in PXF (via search summary). <a href="https://eyewiki.aao.org/Cataract_Surgery_in_Pseudoexfoliation_Syndrome" target="_blank" rel="noopener">EyeWiki</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Glaucoma, cataract risks", "<span class='warn'>Search summary</span>", "Reviews"],["Epidemiology, drugs", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "pxfcalc"]], "qc")}
` }
]
});
