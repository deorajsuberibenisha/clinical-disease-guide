/* Weill-Marchesani syndrome — NEW (batch N-451, 22 Dec 2026). Related: glaucoma, cataract, refractive-error, short-stature, geleophysic-dysplasia, acromicric-dysplasia, genetic-counselling, aortic-stenosis, scoliosis, microdeletion-syndromes. Sources (search summaries): GeneReviews Weill-Marchesani syndrome NBK1114 (PubMed 20301293 — difficult medical glaucoma treatment because of a paradoxical response to miotics and mydriatics; autosomal recessive and dominant inheritance accounting for most cases); EyeWiki Weill-Marchesani syndrome (ADAMTS10 for the recessive type 1, with ADAMTS17 and LTBP2); StatPearls (ADAMTS17 and FBN1 as primary); American Academy of Ophthalmology EyeNet on microspherophakia (early detection and removal of an ectopic lens to reduce pupillary block and glaucoma; pupillary block as a common mechanism of angle closure); PMC4298062 case report (lens removal to control pressure, combined glaucoma surgery and lens extraction in advanced disease, laser iridotomy not reliably preventing pupillary block, thicker corneas distorting pressure readings). No source stated an absolute contraindication to miotics. The mechanism linking the small round lens to angle closure, the mirror-image systemic phenotype, the shifting high lenticular myopia, and the practical rules on dilation, cycloplegia, early extraction and pressure readings recalled, marked. Calculator: wmscalc. */
registerPage({
id: "weill-marchesani-syndrome",
title: "Weill-Marchesani syndrome",
subtitle: "GeneReviews, EyeWiki and case reports (via search summary): medical treatment of glaucoma is difficult because of a paradoxical response to miotics and mydriatics, and sources frame this as a reason for caution rather than an absolute contraindication; early detection and removal of an ectopic lens reduces the risk of pupillary block and glaucoma, removal of the microspherophakic lens is recommended to control intraocular pressure, and advanced glaucoma should be treated with combined glaucoma surgery and lens extraction; pupillary block is a common mechanism of angle-closure glaucoma in microspherophakia, and one case report notes that laser iridotomy did not reliably prevent pupillary block glaucoma; sources differ on genes, with one listing ADAMTS10 for the autosomal recessive type 1 along with ADAMTS17 and LTBP2, another naming ADAMTS17 and FBN1 as primary, and GeneReviews noting that autosomal recessive and dominant inheritance account for most cases; thicker corneas can distort intraocular pressure readings so glaucoma monitoring needs to account for this; no source was found stating that miotics are absolutely contraindicated. Recalled: the reason this condition is dangerous is a small round lens in a small eye, and the mechanism follows from that — the microspherophakic lens is thick front to back and poorly supported, so it moves forward, blocks the pupil and closes the angle, which is why the classic catastrophe is an acute angle-closure attack precipitated by a drop given for another reason, and why a pilocarpine-type miotic can paradoxically make matters worse by increasing the lens-iris contact and pushing the lens forward; the systemic phenotype is the mirror image of Marfan syndrome and is easy to recognise once seen, with short stature, very short stubby fingers with limited joint mobility, a broad thickset build, thickened skin and sometimes cardiac valve involvement, so a short patient with stubby fingers and high myopia should have the lens examined carefully; the high lenticular myopia is characteristic and shifts dramatically, so a patient whose refraction has changed by many dioptres needs a lens assessment rather than new glasses; the practical rules are to dilate only with great caution and a plan, to use a cycloplegic rather than a miotic if the lens has come forward, to consider early lens extraction rather than waiting, and to remember that corneal thickness makes pressure readings read falsely high; untreated angle closure here blinds quickly.",
age: "Children and adults", specs: ["eye","ortho","paeds"],
keywords: ["weill-marchesani syndrome","microspherophakia","ectopia lentis with short stature","paradoxical response to miotics","angle closure in a short patient","high lenticular myopia","stubby fingers with lens dislocation","adamts10 adamts17 ltbp2 fbn1"],
related: ["glaucoma","cataract","refractive-error","short-stature","geleophysic-dysplasia","acromicric-dysplasia","genetic-counselling","aortic-stenosis","scoliosis","microdeletion-syndromes"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A short, thickset patient with very stubby fingers, limited joint mobility and high myopia has Weill-Marchesani syndrome — a small round lens in a small eye that moves forward, blocks the pupil and closes the angle; miotics and mydriatics give paradoxical responses, so dilate only with a plan, and removing the lens early prevents the blindness that angle closure causes quickly.${r(1,2)}</p>
<div class="glance">
<div><h4>Lens</h4><p>Small and round.</p></div>
<div><h4>Angle</h4><p>Closes.</p></div>
<div><h4>Miotics</h4><p>Can worsen it.</p></div>
<div><h4>Fingers</h4><p>Stubby.</p></div>
<div><h4>Refraction</h4><p>Shifts a lot.</p></div>
<div><h4>Act</h4><p>Remove the lens.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, a short patient with stubby fingers and high myopia needs a careful lens examination, not just new glasses — a large refractive shift means the lens has moved. Avoid routine dilating or miotic drops without a plan, since both can precipitate angle closure here. ${dr("timolol")} and ${dr("acetazolamide")} lower pressure while arranging urgent ophthalmic referral; definitive treatment is lens extraction ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare connective tissue disorder; both recessive and dominant forms ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Variants in ADAMTS10, ADAMTS17, LTBP2 or FBN1 disturb microfibril assembly, producing a small spherical poorly supported lens and a short thickset skeleton.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Which genes predominate, and whether miotics are contraindicated or merely hazardous.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Microspherophakia with high lenticular myopia and large refractive shifts; ectopia lentis; angle-closure glaucoma from pupillary block.</li><li>Short stature, broad thickset build, very short stubby fingers with limited joint mobility, thickened skin.</li><li>Cardiac valve involvement in some; thicker corneas distorting intraocular pressure readings.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Marfan syndrome", "Tall with long fingers — the mirror image"],["Homocystinuria", "Downward lens dislocation, thrombosis; raised homocysteine"],["Acromicric dysplasia", "Short stubby hands without lens disease"],["Geleophysic dysplasia", "Valve and airway disease; no microspherophakia"],["Primary angle-closure glaucoma", "Normal stature and lens size"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Full ophthalmic examination with refraction, gonioscopy, lens assessment and intraocular pressure, interpreting pressure in the light of corneal thickness.</li><li>ADAMTS10, ADAMTS17, LTBP2 and FBN1 testing.</li><li>Echocardiography; skeletal and joint assessment.</li></ul>
` },

{ id: "staging", title: "Weill-Marchesani tool", html: `
<p>Enter refraction, intraocular pressure and age, and note features: the tool flags angle-closure risk and the drop hazards.</p>
<div class="calc" data-calc="wmscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Early detection and removal of an ectopic or microspherophakic lens to control pressure and prevent pupillary block.${r(1,2)}</li><li>Combined glaucoma surgery with lens extraction in advanced glaucoma.</li><li>Use miotics and mydriatics with great caution because of paradoxical responses; laser iridotomy does not reliably prevent pupillary block.</li><li>Monitor pressure accounting for corneal thickness; cardiac and orthopaedic review.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Pressure-lowering drops and acetazolamide are holding measures; the lens is the problem.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: refractive shifts may be the first sign.</li><li>Patients attending for another reason: a routine dilating drop can precipitate an attack.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Acute pressure rise after drops", "Treat as angle closure; consider a cycloplegic rather than a miotic"],["Large refractive shift", "Assess the lens, do not simply re-prescribe glasses"],["Pressure readings apparently high", "Account for corneal thickness"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Blindness from angle-closure glaucoma, corneal endothelial dysfunction, amblyopia in children.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>6-monthly or more frequent ophthalmic review with pressure and gonioscopy; annual cardiac and joint review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Short patient with stubby fingers and high myopia", [F.s("Ophthalmic examination with gonioscopy and lens assessment; gene testing"), F.a, F.d("Microspherophakia with a shallow angle or raised pressure?"), F.b([["Yes", F.e("Weill-Marchesani syndrome: early lens extraction, cautious drop use, pressure monitoring")], ["No", F.e("Other causes of myopia or short stature")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Routine dilating drops", "Precipitated angle closure", "Dilate only with a plan"],["A miotic for raised pressure", "Can push the lens forward and worsen it", "Consider a cycloplegic instead"],["New glasses for a large refractive shift", "Lens movement missed", "Examine the lens"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which lens abnormality?", "Microspherophakia.")}
${qa("Intern/MO", "Which syndrome is its mirror image?", "Marfan syndrome.")}
${qa("Specialist", "Why is medical glaucoma treatment difficult?", "Paradoxical responses to miotics and mydriatics.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews. Weill-Marchesani syndrome (via search summary). <a href="https://ncbi.nlm.nih.gov/books/NBK1114" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">EyeWiki. Weill-Marchesani syndrome (via search summary). <a href="https://eyewiki.aao.org/Weill-Marchesani_Syndrome" target="_blank" rel="noopener">EyeWiki</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Paradoxical drop responses, lens removal and combined surgery, pupillary block mechanism, iridotomy limits, gene disagreement, corneal thickness effect", "<span class='warn'>Search summary</span>", "GeneReviews/EyeWiki/case report"],["Mechanism of the small round lens, mirror-image systemic phenotype, shifting lenticular myopia, practical drop and extraction rules", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "wmscalc"]], "qc")}
` }
]
});
