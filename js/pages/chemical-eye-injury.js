/* Chemical eye injury (acid and alkali burns) — NEW (batch N-291, 22 Dec 2026). Related: eye-injury, redeye-adult, redeye-child, burns-adult, burns-child, keratitis, dry-eye, eye-pain-approach, uveitis, caustic-ingestion. Sources (search summaries): AAO EyeWiki — Chemical (alkali and acid) injury of the conjunctiva and cornea (do not delay irrigation; endpoint pH 7.0–7.2; resume if rebound; IOP elevation; Roper-Hall vs Dua); Royal College of Ophthalmologists FOCUS (≥ 1 L saline, lids retracted, until pH 7.0, recheck every 15 min for > 1 h); LITFL (steroids only on ophthalmologist advice; vitamin C and citrate). Dua et al. Eye 2020 review (doxycycline, steroids timing, amniotic membrane) recalled, marked. Calculator: chemeyecalc. */
registerPage({
id: "chemical-eye-injury",
title: "Chemical eye injury (acid and alkali burns)",
subtitle: "An ophthalmic emergency. Alkalis (lime, cement, plaster, ammonia, oven and drain cleaners, sodium hydroxide) saponify cell membranes and penetrate deeply, so they are usually worse; Acids (battery acid, toilet cleaners) coagulate surface proteins, which limits penetration, although hydrofluoric acid penetrates; Assaults with acid cause devastating injuries; IMMEDIATE IRRIGATION is the single most important step: do not delay to identify the agent or take a detailed history (EyeWiki/AAO, via search summary). Royal College of Ophthalmologists protocol: irrigate immediately with at least 1 L of saline, retracting the lids, until the pH reaches 7.0; recheck pH every 15 minutes for over 1 hour (via search summary). The endpoint is pH about 7.0–7.2; resume irrigation if pH rebounds, and look for retained particles. Practical steps: Topical anaesthetic; Morgan lens or giving set; Evert the upper lid (double eversion) and sweep the fornices to remove particles (lime, cement); Then assess: visual acuity, corneal epithelial defect (fluorescein), corneal haze, limbal ischaemia (blanching), conjunctival involvement, and IOP when the globe is intact. Pressure may rise acutely or chronically. Grading: Roper-Hall (corneal involvement and limbal ischaemia) or Dua (limbal clock hours and conjunctival involvement); Dua may predict severe cases better (via search summary). Treatment (ophthalmology-directed; recalled, Dua 2020 review): Topical antibiotic (chloramphenicol); cycloplegic for pain; preservative-free lubricants; Topical steroid for the first 7–10 days only on ophthalmologist advice; Topical and oral vitamin C (ascorbate) and citrate; oral doxycycline (collagenase inhibition) for moderate to severe alkali burns; IOP control (timolol, acetazolamide); Severe: amniotic membrane graft; later limbal stem cell transplantation and symblepharon management; Prevention: eye protection when handling lime or cement, child-safe storage, and acid-attack legislation.",
age: "All ages (workers, children, assault victims)", specs: ["eye","emerg"],
keywords: ["chemical eye injury","alkali burn eye lime cement","acid burn eye","immediate irrigation pH 7","Morgan lens irrigation","evert eyelid remove particles","limbal ischaemia Roper-Hall Dua","fluorescein corneal epithelial defect","ascorbate citrate doxycycline alkali burn","amniotic membrane graft","acid attack eye","intraocular pressure chemical injury"],
related: ["eye-injury","redeye-adult","redeye-child","burns-adult","burns-child","keratitis","dry-eye","eye-pain-approach","uveitis","caustic-ingestion"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A chemical splash to the eye needs irrigation NOW — at least 1 litre of saline (or clean water) with lids retracted until the pH is 7.0, re-checking every 15 minutes; remove particles from the fornices (lime, cement), then grade limbal ischaemia, check acuity and IOP, and refer the same day to ophthalmology for antibiotics, cycloplegia, steroids, vitamin C and doxycycline in alkali burns.${r(1,2,3)}</p>
<div class="glance">
<div><h4>First</h4><p>Irrigate.</p></div>
<div><h4>Target</h4><p>pH 7.0.</p></div>
<div><h4>Fornices</h4><p>Sweep particles.</p></div>
<div><h4>Grade</h4><p>Limbal ischaemia.</p></div>
<div><h4>Worse</h4><p>Alkali.</p></div>
<div><h4>Refer</h4><p>Ophthalmology.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Lime (used with doma/betel quid) and cement are common causes of alkali eye injury in Bhutan, including in children — irrigate at the first contact point, even with clean tap water, then refer to the nearest ophthalmologist (JDWNRH or regional referral hospitals) ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Outcome depends on speed of irrigation ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Alkali saponification penetrates to anterior chamber; limbal stem cell loss → conjunctivalisation.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Roper-Hall vs Dua; adjunct evidence.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Pain, blepharospasm, redness, white (ischaemic) eye in severe burns, reduced vision.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Thermal burn, corneal abrasion, foreign body, UV keratitis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>pH paper, acuity, fluorescein, IOP, slit lamp.</li></ul>
` },

{ id: "staging", title: "Chemical eye injury tool", html: `
<p>Enter pH and findings: the tool advises irrigation and grade.</p>
<div class="calc" data-calc="chemeyecalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Irrigation, grading, ophthalmology-directed therapy.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("chloramphenicol_eye")}; ${dr("doxycycline")}; ${dr("timolol")}; ${dr("acetazolamide")}; ascorbate; cycloplegic.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: may need sedation for irrigation and examination.</li><li>Assault: safeguarding, police.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Cement in eye, pH 10", "Irrigate, evert lids, remove particles"],["White eye, limbal blanching", "Severe — urgent ophthalmology"],["pH rises after stopping", "Resume irrigation; look for particles"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Limbal stem cell deficiency, symblepharon, glaucoma, cataract, blindness.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Daily initially; long-term ophthalmology.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Chemical splash", [F.s("Irrigate ≥ 1 L"), F.a, F.d("pH 7.0?"), F.b([["Yes", F.e("Recheck 15 min; grade; refer")], ["No", F.e("Continue irrigation; sweep fornices")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Delaying irrigation", "Deeper injury", "Irrigate first"],["Not everting lids", "Retained lime", "Double eversion"],["Steroids without review", "Melting", "Ophthalmology"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which is worse: acid or alkali?", "Alkali.")}
${qa("Intern/MO", "Irrigation endpoint?", "pH 7.0.")}
${qa("Specialist", "Prognostic sign?", "Limbal ischaemia extent.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">AAO EyeWiki. Chemical injury of the conjunctiva and cornea (via search summary). <a href="https://eyewiki.aao.org/Chemical_(Alkali_and_Acid)_Injury_of_the_Conjunctiva_and_Cornea" target="_blank" rel="noopener">EyeWiki</a></li>
<li id="ref-2">Royal College of Ophthalmologists. FOCUS — chemical injury (via search summary). <a href="https://www.rcophth.ac.uk/wp-content/uploads/2021/01/College-News-FOCUS_April2018.pdf" target="_blank" rel="noopener">RCOphth</a></li>
<li id="ref-3">Dua HS et al. Chemical eye injury review (Eye 2020) (recalled). <a href="https://www.nature.com/articles/s41433-020-1026-6" target="_blank" rel="noopener">Eye</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Irrigation, grading", "<span class='warn'>Search summary</span>", "EyeWiki, RCOphth"],["Adjunct therapy", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "chemeyecalc"]], "qc")}
` }
]
});
