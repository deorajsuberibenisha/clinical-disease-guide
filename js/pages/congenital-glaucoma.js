/* Primary congenital glaucoma — NEW (batch N-391, 22 Dec 2026). Related: glaucoma, nasolacrimal-duct-obstruction, leukocoria-approach, newborn-examination, squint-amblyopia, neurocutaneous-syndromes, cataract, low-vision, cerebral-visual-impairment, redeye-child. Sources (search summaries): PMC3674709 (2013 review: triad, early surgery definitive, angle surgery first-line, trabeculotomy trade-offs); PMC4779948 (triad may be absent); Frontiers in Ophthalmology 2023 (goniotomy success by age); Cochrane CD008213 (thin evidence; 360° trabeculotomy). Epidemiology, genetics, corneal diameter thresholds, Haab striae, EUA, differentials, medicine cautions recalled, marked. Calculator: pcgcalc. */
registerPage({
id: "congenital-glaucoma",
title: "Primary congenital glaucoma",
subtitle: "Reviews and Cochrane 2020 (via search summary): classic triad — epiphora, photophobia, blepharospasm (occasionally absent); early surgery is definitive, medicines only bridge; angle surgery (goniotomy or trabeculotomy, traditional or 360° circumferential) is first-line; trabeculotomy when cornea cloudy or angle poorly seen; goniotomy success 80–90% when presenting at 1 month–1 year, 30–50% if at birth or first month; 360° microcatheter trabeculotomy may succeed more often than conventional; evidence base thin. Recalled: incidence about 1 in 10,000 in Western populations, higher with consanguinity (CYP1B1); most bilateral, boys more; signs — large cornea (buphthalmos; horizontal diameter over 11 mm at birth, over 12 mm in first year, over 13 mm any age), corneal haze/oedema, Haab striae (breaks in Descemet), raised IOP, optic disc cupping, myopia; examination under anaesthesia (IOP, corneal diameter, gonioscopy, disc); differentials — nasolacrimal duct obstruction (watering without photophobia), megalocornea, birth trauma, conjunctivitis, secondary glaucoma (Sturge–Weber, aniridia, congenital rubella); medicines — timolol (caution apnoea in infants), acetazolamide oral; avoid brimonidine under 2 years (CNS depression/apnoea); lifelong follow-up; amblyopia treatment; genetic counselling.",
age: "Newborns and infants (most diagnosed in first year); juvenile forms up to 3 years", specs: ["eye","paeds","neo"],
keywords: ["congenital glaucoma","buphthalmos","infant glaucoma","big eyes baby","cloudy cornea baby","watering eyes and light sensitivity baby","ox eye","childhood glaucoma","haab striae","goniotomy"],
related: ["glaucoma","nasolacrimal-duct-obstruction","leukocoria-approach","newborn-examination","squint-amblyopia","neurocutaneous-syndromes","cataract","low-vision","cerebral-visual-impairment","redeye-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A baby with watering eyes, dislike of light and squeezing of the lids, especially with large or hazy corneas, may have congenital glaucoma — high eye pressure that stretches the eye and damages the optic nerve; do not label it a blocked tear duct (which waters without photophobia or haze), refer urgently to a paediatric eye surgeon for examination under anaesthesia, and expect early angle surgery (goniotomy or trabeculotomy), which saves sight in most.${r(1,2)}</p>
<div class="glance">
<div><h4>Triad</h4><p>Watering, photophobia, squeezing.</p></div>
<div><h4>Sign</h4><p>Big, hazy cornea.</p></div>
<div><h4>Not</h4><p>Tear duct only.</p></div>
<div><h4>Exam</h4><p>Under anaesthesia.</p></div>
<div><h4>Treat</h4><p>Angle surgery.</p></div>
<div><h4>Bridge</h4><p>Drops/acetazolamide.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, health workers should check the corneas and red reflex at birth and immunisation visits; a baby with hazy or enlarged corneas, photophobia or watering plus haze needs urgent referral to the paediatric ophthalmology service at JDWNRH; surgery may require referral abroad through the government referral system ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>About 1 in 10,000 births in Western countries, more common where consanguineous marriage is common; usually both eyes, boys slightly more (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Abnormal development of the trabecular meshwork and anterior chamber angle (often CYP1B1 mutations, autosomal recessive) blocks aqueous outflow; the elastic infant eye stretches (buphthalmos), Descemet membrane splits (Haab striae) and the cornea becomes oedematous; the optic nerve cups.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Choice between goniotomy and trabeculotomy depends on corneal clarity and surgeon experience; trials are too small to show one is better.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Epiphora, photophobia, blepharospasm; irritability, rubbing eyes.</li><li>Enlarged cornea (horizontal over 11 mm at birth, over 12 mm in the first year, over 13 mm any age — recalled); corneal haze, Haab striae.</li><li>Raised intraocular pressure, optic disc cupping, myopia, reduced vision, squint.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Nasolacrimal duct obstruction", "Watering and sticky eye, clear normal-size cornea, no photophobia"],["Megalocornea", "Large clear cornea, normal pressure"],["Birth trauma (forceps)", "Vertical Descemet breaks, one eye"],["Congenital rubella / metabolic corneal clouding", "Systemic features"],["Secondary glaucoma", "Sturge–Weber, aniridia, after cataract surgery"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Torch exam of cornea and red reflex in clinic; compare eye sizes.</li><li>Examination under anaesthesia: IOP, corneal diameter, gonioscopy, optic disc, refraction, axial length.</li><li>Genetic testing and family eye examination where available.</li></ul>
` },

{ id: "staging", title: "Congenital glaucoma tool", html: `
<p>Enter age and corneal findings: the tool flags features of congenital glaucoma.</p>
<div class="calc" data-calc="pcgcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Urgent paediatric ophthalmology; surgery is the main treatment.${r(1,2)}</li><li>Angle surgery first: goniotomy (clear cornea) or trabeculotomy (cloudy cornea), including 360° techniques.</li><li>If uncontrolled: trabeculectomy with antimetabolite, drainage implants, cyclophotocoagulation.</li><li>Bridging medicines before surgery: ${dr("timolol")} 0.25% drops, oral ${dr("acetazolamide")}.</li><li>Correct refractive error, treat amblyopia (patching), lifelong monitoring.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Timolol can cause apnoea and bradycardia in small infants — use lowest strength and punctal occlusion; avoid brimonidine under 2 years (CNS depression, apnoea); acetazolamide may cause acidosis and poor feeding.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Neonatal onset (at birth): more severe, lower surgical success.</li><li>Siblings: examine; recurrence risk 25% in recessive families.</li><li>Children with Sturge–Weber or aniridia: secondary glaucoma screening.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Baby treated months for 'blocked duct', now hazy cornea", "Urgent referral, EUA"],["Surgery delayed for travel", "Timolol + acetazolamide bridge; expedite"],["One large eye only", "Compare diameters; still bilateral EUA"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Blindness, amblyopia, myopia, corneal scarring, retinal detachment after surgery, recurrent pressure rise years later.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Frequent EUA or clinic checks after surgery, then lifelong pressure, disc and refraction monitoring.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Infant watering eye", [F.s("Check cornea size/clarity, photophobia"), F.a, F.d("Large/hazy cornea or photophobia?"), F.b([["Yes", F.e("Urgent paediatric ophthalmology, EUA")], ["No", F.e("Likely tear duct: massage, review")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Calling watering + photophobia a blocked duct", "Delayed glaucoma diagnosis", "Look at cornea"],["Brimonidine in an infant", "Apnoea", "Avoid under 2 years"],["Surgery but no amblyopia care", "Poor vision despite pressure control", "Refract and patch"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classic triad?", "Epiphora, photophobia, blepharospasm.")}
${qa("Intern/MO", "Key sign separating from tear duct blockage?", "Enlarged or hazy cornea, photophobia.")}
${qa("Specialist", "First-line surgery?", "Angle surgery: goniotomy or trabeculotomy.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Primary congenital glaucoma review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3674709" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Cochrane CD008213. Surgical interventions for primary congenital glaucoma (via search summary). <a href="https://cochranelibrary.com/cdsr/doi/10.1002/14651858.CD008213.pub2" target="_blank" rel="noopener">Cochrane</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Triad, surgery first-line, success by age", "<span class='warn'>Search summary</span>", "Reviews/Cochrane"],["Diameters, drugs, differentials", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "pcgcalc"]], "qc")}
` }
]
});
