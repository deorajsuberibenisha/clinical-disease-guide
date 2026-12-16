/* Floaters and flashes (photopsia) — NEW (batch N-121, 16 Dec 2026).
   Related: retinal-detachment, diabetic-retinopathy, uveitis, headache-adult, eye-injury, refractive-error.
   Sources read: Merck Manual Professional, Floaters (Sept 2026): opacities moving across the visual field; vitreous contracts/separates from
   retina usually age 50–75; traction perceived as light (photopsia); traction may cause a tear and detachment; commonest cause idiopathic
   vitreous contraction; table — idiopathic floaters, retinal detachment (shower of flashes, curtain, field defect), retinal tear, vitreous
   detachment (sudden unilateral increase, cobweb, one large floater), vitreous haemorrhage (diabetic retinopathy, trauma, loss of red reflex),
   vitritis (pain, acuity loss); rare tumours; evaluation — onset, shape, laterality, trauma, flashes vs migraine zigzags, diabetes, myopia,
   eye surgery, immunosuppression; acuity, fields (bedside insensitive), dilated ophthalmoscopy (indirect by ophthalmologist); red flags —
   sudden increase in floaters, photopsias, vision loss, recent surgery/trauma, pain, loss of red reflex, abnormal retina; bilateral synchronous
   = ocular migraine. NHS Floaters and flashes (reviewed Jun 2023): urgent if new, sudden, increasing, curtain, blurred vision, pain, after
   surgery/injury; usually PVD. Marked: same-day referral timing, PVD tear risk (~10–15%), myopia risk (expert). */
registerPage({
id: "floaters-flashes",
title: "Floaters and flashes in the vision",
subtitle: "Specks, cobwebs or flashes of light are common, especially after 50 and in short-sighted people, and are usually from the vitreous gel separating from the retina. But a sudden shower of new floaters, flashes or a shadow creeping across the vision can mean a retinal tear or detachment — an emergency that needs a dilated retinal examination the same day.",
age: "Adults (mostly 50–75)", specs: ["eye", "emerg"],
keywords: ["floaters", "eye floaters", "flashes", "photopsia", "flashing lights eye", "posterior vitreous detachment", "PVD", "retinal tear", "cobweb vision", "curtain over vision", "vitreous haemorrhage"],
related: ["retinal-detachment", "diabetic-retinopathy", "uveitis", "headache-adult", "eye-injury", "refractive-error"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">The commonest cause of floaters is idiopathic contraction of the vitreous; with age (usually 50–75) the vitreous separates from the retina, and traction is perceived as flashes (Merck).${r(1)} Traction can tear the retina and lead to <b>detachment</b> (Merck).${r(1)} Red flags: <b>sudden increase in floaters, flashes, vision loss or a curtain, recent eye surgery/trauma, pain, loss of red reflex</b> (Merck; NHS).${r(1)}${r(2)}</p>
<div class="glance">
<div><h4>Usual cause</h4><p>Vitreous detachment.</p></div>
<div><h4>Age</h4><p>50–75.</p></div>
<div><h4>Danger</h4><p>Retinal tear.</p></div>
<div><h4>Red flag</h4><p>Sudden shower, curtain.</p></div>
<div><h4>Key exam</h4><p>Dilated retina.</p></div>
<div><h4>Both eyes, zigzag</h4><p>Migraine.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Indirect ophthalmoscopy and retinal laser are available at JDWNRH and regional referral hospitals; district hospitals should refer same day any patient with red flags ${LB.loc()}. Ophthalmic assistants at district level can check acuity and red reflex ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Causes", html: `
${tbl(["Cause", "Clues (Merck)"], [
["Idiopathic floaters", "Mild, stable, move with the eye, normal vision"],
["Posterior vitreous detachment", "Sudden unilateral increase, cobweb or one large floater, flashes, age 50–75"],
["Retinal tear", "Sudden shower of flashes"],
["Retinal detachment", "Curtain, field defect; trauma, surgery, high myopia"],
["Vitreous haemorrhage", "Diabetic retinopathy, trauma; loss of red reflex"],
["Vitritis/infection", "Pain, reduced acuity, immunosuppression"],
["Ocular migraine", "Bilateral synchronous zigzags, headache (Merck)"]])}
` },

{ id: "patho", title: "Mechanism", html: `<p>The vitreous gel liquefies and contracts with age; as it pulls away it tugs the retina (flashes) and casts shadows (floaters); where it is stuck it may tear the retina, letting fluid lift it off (Merck).${r(1)}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Option A", "Option B", "This guide"], [
["Who examines", "Optician first (NHS)", "Ophthalmologist (Merck)", "Ophthalmologist same day if red flags"],
["Follow-up after PVD", "Repeat at 4–6 weeks", "Only if new symptoms", "Safety-net advice; repeat if high risk " + LB.exp()]])}
` },

{ id: "presentation", title: "History and examination", html: `
<ul>
<li>Onset, number, shape, one or both eyes, trauma, flashes vs zigzags (Merck).</li>
<li>Diabetes, migraine, eye surgery, high myopia, injection drug use, immunosuppression (Merck).</li>
<li>Acuity, red reflex, fields (bedside testing insensitive), pupils, pressure, dilated fundoscopy (Merck).</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Migraine aura", "Both eyes, zigzag, moves with gaze closed, headache (Merck)"],
["TIA/occipital stroke", "Field loss, older, vascular risk " + LB.exp()],
["Retinal artery occlusion", "Sudden painless loss " + LB.exp()]])}
` },

{ id: "invest", title: "Investigations", html: `${tbl(["Test", "Note"], [
["Dilated indirect ophthalmoscopy", "Key test (Merck)"],
["B-scan ultrasound", "If view blocked by haemorrhage " + LB.exp()],
["Glucose/HbA1c", "Vitreous haemorrhage " + LB.exp()]])}` },

{ id: "staging", title: "Floaters triage tool", html: `
<p>Tick the features: the tool gives the urgency (Merck red flags; NHS urgency).</p>
<div class="calc" data-calc="floattri"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Red flags: same-day ophthalmology for dilated examination (Merck; NHS).</li>
<li>Retinal tear: laser or cryotherapy; detachment: surgery (see retinal detachment) ${LB.exp()}.</li>
<li>Uncomplicated PVD/floaters: reassure; floaters fade or become less noticed (NHS).</li>
<li>Safety-net: return immediately for a curtain, a shower of new floaters or more flashes (NHS).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `<p>No drug treats floaters ${LB.exp()}. Treat underlying diabetic retinopathy or uveitis as in those chapters.</p>` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["High myopia", "Higher detachment risk (Merck)"],
["After cataract surgery", "Detachment risk (Merck red flag)"],
["Diabetes", "Vitreous haemorrhage (Merck)"],
["Immunosuppressed", "Infective vitritis (Merck)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["58-year-old, new cobweb and flashes in one eye yesterday", "Same-day dilated exam — tear excluded?"],
["Long-standing stable floaters, normal vision", "Reassure"],
["Diabetic with sudden floaters and blurred vision", "Vitreous haemorrhage — urgent eye referral"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Retinal detachment, blindness", "Merck"],
["Vitreous haemorrhage", "Merck"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>After PVD, many units re-examine at 4–6 weeks when risk factors are present ${LB.exp()}; all patients get written safety-net advice (NHS).${r(2)}</p>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Floaters / flashes", [F.d("New, sudden, curtain, pain, trauma or surgery?"), F.a, F.b([["Yes", F.e("Same-day dilated retinal exam")], ["No", F.e("Stable, long-standing — reassure, safety-net")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Undilated exam called normal", "Peripheral tear missed", "Dilate (Merck)"],
["Normal bedside fields reassure", "Insensitive (Merck)", "Refer on symptoms"],
["No safety-net advice", "Late detachment", "Explain curtain symptom"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest cause of floaters?", "Idiopathic vitreous contraction / PVD (Merck).")}
${qa("Intern/MO", "Red flags?", "Sudden increase, flashes, vision loss/curtain, surgery/trauma, pain, lost red reflex (Merck).")}
${qa("Specialist", "Bilateral synchronous zigzag lights?", "Ocular migraine (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. Floaters (Sept 2026). <a href="https://www.merckmanuals.com/professional/eye-disorders/symptoms-of-ophthalmologic-disorders/floaters" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">NHS. Floaters and flashes in the eyes. Reviewed Jun 2023. <a href="https://www.nhs.uk/conditions/floaters-and-flashes-in-the-eyes/" target="_blank" rel="noopener">nhs.uk</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck floaters", "<span class='pass'>Read directly</span>", "Causes, red flags"],
["NHS", "<span class='pass'>Read directly</span>", "Urgency"],
["Calculator", "<span class='pass'>Tested</span>", "floattri"]], "qc")}` }
]
});
