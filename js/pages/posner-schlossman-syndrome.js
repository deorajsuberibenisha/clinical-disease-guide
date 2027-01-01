/* Posner-Schlossman syndrome — NEW (batch N-460, 22 Dec 2026). Related: glaucoma, uveitis, keratitis, corneal-abrasion, corneal-transplant-care, cataract, congenital-glaucoma, dry-eye, recurrent-corneal-erosion, septic-abortion. Sources (search summaries): Survey of Ophthalmology review and EyeWiki (glaucomatocyclitic crisis; cytomegalovirus as leading suspected cause on mostly small studies; predominance in middle-aged males; clinical diagnosis with aqueous and blood sampling; open angle on gonioscopy as an important criterion); AAO EyeNet (no phenotypic difference between virus-positive and negative eyes; high index of suspicion and polymerase chain reaction testing in all suspected cases; corticosteroids without antiviral cover may worsen virus-positive disease; insensitivity to aciclovir, valaciclovir and penciclovir); Am J Ophthalmol 2014 retrospective series of 126 patients (endothelial loss and more filtering surgery in virus-positive patients; ganciclovir effective for viral clearance, pressure control and endothelial preservation; early diagnosis reducing advanced glaucoma); BMC Ophthalmology 2022 (higher final pressure in virus-positive eyes; decline in acuity, macular density and endothelial cell density in long-lasting disease; trabeculectomy and laser-assisted trabeculectomy effective; non-standardised treatment duration; recurrence about a month after stopping systemic antivirals). The pressure-versus-quiet-eye mismatch and contrast with angle closure, the years of misdiagnosis as recurrent uveitis with hidden endothelial and optic nerve damage, iris atrophy and sluggish pupil, the practical pressure and steroid strategy with long-term antiviral maintenance, and the surgical fragility of these eyes recalled, marked. Calculator: posnercalc. */
registerPage({
id: "posner-schlossman-syndrome",
title: "Posner-Schlossman syndrome",
subtitle: "Reviews and series (via search summary): also called glaucomatocyclitic crisis, the weight of the literature points to cytomegalovirus as the leading cause, though the evidence is mostly from small studies, the disease most likely resulting from recurrent cytomegalovirus infection and affecting predominantly middle-aged males; diagnosis is mainly clinical with aqueous and blood sampling to identify an underlying infectious cause, an open angle on gonioscopy being an important diagnostic criterion, and testing matters because the two conditions look alike, cytomegalovirus anterior uveitis being identified by a positive polymerase chain reaction in aqueous humour since no phenotypic differences can be detected between eyes with and without the virus, with one 2022 study adding that infection is diagnosed by testing aqueous humour by antibody assay or polymerase chain reaction and a professional body advising a high index of suspicion and consideration of such testing in all suspected cases; distinguishing the virus-positive subgroup matters because corticosteroids without antiviral treatment might worsen virus-positive disease, and the virus is not sensitive to aciclovir, valaciclovir or penciclovir, so testing should come before starting valganciclovir or ganciclovir; a 2014 retrospective series of 126 patients found that virus-positive patients had severe endothelial cell loss and more eyes needing glaucoma filtering surgery, concluding that ganciclovir treatment was effective for clearing the viral load, assisting intraocular pressure control and preserving the corneal endothelium, and that early diagnosis and proper treatment could decrease the risk of advanced glaucoma and avoid surgery in long-lasting cases; a 2022 study found virus-positive eyes had higher final intraocular pressure and that long-lasting disease causes a decrease in visual acuity, macular density and corneal endothelial cell density, while both trabeculectomy and laser-assisted trabeculectomy may be effective where glaucoma becomes uncontrolled; treatment durations vary and are not standardised, and a case report describes pressure rising again about a month after systemic antiviral treatment was stopped. Recalled: the clinical picture that makes this recognisable is the MISMATCH between a very high intraocular pressure, often 40 to 60 mmHg, and an eye that is almost white and quiet with minimal pain, few cells and a handful of fine keratic precipitates, which is the opposite of acute angle-closure glaucoma where the eye is red, the cornea hazy and the patient vomiting, and the distinction is settled at the slit lamp by gonioscopy showing an OPEN angle; the reason this is worth a chapter is that the condition is treated for years as recurrent unilateral anterior uveitis with topical steroid alone, each crisis settling so that nobody questions the diagnosis, while the endothelium is being lost and the optic nerve quietly cupped, so any patient with recurrent unilateral pressure spikes and a quiet eye deserves an aqueous sample before another course of steroid; the other feature to look for is a pale patch of IRIS ATROPHY or heterochromia and a pupil that reacts sluggishly, both signs of repeated viral insult; the management in practice is to control pressure with aqueous suppressants, avoiding prostaglandin analogues during an inflammatory crisis, to use topical steroid sparingly and only with antiviral cover where the virus is found, and to recognise that recurrence on stopping antivirals is usual, so long-term low-dose maintenance is often needed; and the warning for surgical planning is that these eyes have fragile endothelium, so cataract or filtering surgery carries a real risk of decompensation and should be done with antiviral cover.",
age: "Adults, mostly middle-aged men", specs: ["eye"],
keywords: ["posner-schlossman syndrome","glaucomatocyclitic crisis","very high pressure in a quiet eye","open angle on gonioscopy","cytomegalovirus anterior uveitis","aqueous pcr before more steroid","ganciclovir not aciclovir","iris atrophy and heterochromia"],
related: ["glaucoma","uveitis","keratitis","corneal-abrasion","corneal-transplant-care","cataract","congenital-glaucoma","dry-eye","recurrent-corneal-erosion","septic-abortion"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A very high pressure, often 40 to 60 mmHg, in an eye that is almost WHITE and quiet with a few fine keratic precipitates — the opposite of angle closure, and settled by gonioscopy showing an OPEN angle. Treated for years as recurrent uveitis with steroid alone while the endothelium is lost and the nerve cupped: take an aqueous sample before another course of steroid.${r(1,2)}</p>
<div class="glance">
<div><h4>Pressure</h4><p>Very high.</p></div>
<div><h4>Eye</h4><p>Quiet.</p></div>
<div><h4>Angle</h4><p>Open.</p></div>
<div><h4>Test</h4><p>Aqueous PCR.</p></div>
<div><h4>Drug</h4><p>Ganciclovir.</p></div>
<div><h4>Not</h4><p>Aciclovir.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, a middle-aged man with recurrent unilateral pressure spikes in a quiet eye should have gonioscopy to confirm an open angle, and referral for an aqueous sample before further steroid. ${dr("timolol")} and ${dr("acetazolamide")} control the pressure; avoid prostaglandin analogues during a crisis. Note that ${dr("aciclovir")} does NOT cover cytomegalovirus — ganciclovir or valganciclovir is needed ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Recurrent unilateral pressure spikes with mild anterior uveitis ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Recurrent cytomegalovirus infection of the anterior segment in most cases, with trabecular inflammation raising outflow resistance; repeated insult damages endothelium and iris.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Evidence for the viral cause comes from small studies and treatment duration is not standardised.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Intraocular pressure of 40 to 60 mmHg in a white or minimally injected eye with mild pain and few cells.</li><li>A handful of fine keratic precipitates; OPEN angle on gonioscopy; sluggish pupil; patchy iris atrophy or heterochromia.</li><li>Recurrent unilateral episodes in a middle-aged man, each settling spontaneously or on steroid.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Acute angle-closure glaucoma", "RED eye, hazy cornea, vomiting, CLOSED angle"],["Fuchs heterochromic iridocyclitis", "Diffuse stellate precipitates, no pressure spikes early"],["Herpes simplex or zoster uveitis", "Corneal involvement; responds to aciclovir"],["Uveitic glaucoma from other causes", "Heavier inflammation, posterior synechiae"],["Steroid-responder ocular hypertension", "Relation to steroid use, no precipitates"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Applanation tonometry and GONIOSCOPY in every episode to confirm an open angle.</li><li>Aqueous sampling for cytomegalovirus polymerase chain reaction or antibody assay before further steroid.</li><li>Specular microscopy for endothelial cell density; optic disc and visual field assessment.</li></ul>
` },

{ id: "staging", title: "Glaucomatocyclitic crisis tool", html: `
<p>Enter pressure, cell count and endothelial density and note the findings: the tool separates it from angle closure and sets treatment.</p>
<div class="calc" data-calc="posnercalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Aqueous suppressants such as ${dr("timolol")} and ${dr("acetazolamide")}; avoid prostaglandin analogues during an inflammatory crisis.${r(1,2)}</li><li>Topical corticosteroid sparingly and only with ANTIVIRAL COVER where the virus is found, since steroid alone may worsen virus-positive disease.</li><li>Ganciclovir or valganciclovir, not ${dr("aciclovir")}, which does not cover this virus; recurrence on stopping is usual, so long-term low-dose maintenance is often needed.</li><li>Trabeculectomy or laser-assisted trabeculectomy where glaucoma becomes uncontrolled, with antiviral cover because the endothelium is fragile.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Pressure control and antiviral therapy together; steroid is adjunctive, never the whole treatment.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Eyes needing cataract or filtering surgery: real risk of endothelial decompensation.</li><li>Long-standing disease: loss of acuity, macular density and endothelial cells.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Years of recurrent uveitis", "Sample the aqueous before more steroid"],["Pressure rises a month after stopping antivirals", "Expected — consider maintenance"],["Planning cataract surgery", "Cover with antivirals; warn about endothelium"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Glaucomatous optic neuropathy, corneal endothelial decompensation, cataract, need for filtering surgery, visual loss.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Pressure, disc and field review; specular microscopy; plan antiviral maintenance and surgical timing.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Recurrent unilateral high pressure in a quiet eye", [F.s("Tonometry and gonioscopy; slit lamp for keratic precipitates and iris atrophy; arrange aqueous polymerase chain reaction"), F.a, F.d("Open angle with minimal inflammation?"), F.b([["Yes", F.e("Posner-Schlossman syndrome: aqueous suppressants, antiviral cover, steroid sparingly, monitor disc and endothelium")], ["No", F.e("Consider angle closure or another uveitic glaucoma")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Calling it angle closure", "Wrong treatment", "Gonioscopy shows an open angle"],["Steroid alone for years", "Endothelial loss and cupping", "Aqueous sample and antiviral cover"],["Using aciclovir", "Does not cover this virus", "Use ganciclovir or valganciclovir"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Is the eye red or quiet?", "Quiet, despite a very high pressure.")}
${qa("Intern/MO", "Which bedside test distinguishes angle closure?", "Gonioscopy — the angle is open here.")}
${qa("Specialist", "Why is aciclovir inadequate?", "Cytomegalovirus is not sensitive to it.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Posner-Schlossman syndrome: review (via search summary). <a href="https://education.glaucoma.org.nz/wp-content/uploads/2023/04/Posner-Schlossman-Review-Article.pdf" target="_blank" rel="noopener">Review</a></li>
<li id="ref-2">Glaucomatocyclitic crisis (via search summary). <a href="https://eyewiki.aao.org/Glaucomatocyclitic_Crisis_(Posner-Schlossman_Syndrome)" target="_blank" rel="noopener">EyeWiki</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Cytomegalovirus as leading suspected cause, demographics, open angle criterion, aqueous testing advice, harm of steroid without antiviral cover, aciclovir insensitivity, 2014 and 2022 outcome data, surgical options", "<span class='warn'>Search summary</span>", "Reviews/series"],["Pressure-versus-quiet-eye mismatch and contrast with angle closure, years of misdiagnosis with hidden damage, iris atrophy and sluggish pupil, pressure and steroid strategy with maintenance, surgical fragility", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "posnercalc"]], "qc")}
` }
]
});
