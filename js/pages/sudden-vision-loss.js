/* Sudden (acute) vision loss — adults. NEW page (batch N-12b, 4 Dec 2026, session f75a768b).
   Sources read directly: Merck Manual Professional — Acute vision loss (Brady, full review Oct 2025, updated Sept 2026: definition seconds–days;
   3 mechanisms (opacification, retina, optic nerve/pathways); key causes retinal artery/vein occlusion, ischaemic optic neuropathy (giant cell
   arteritis), vitreous haemorrhage, trauma, retinal detachment, macular haemorrhage (AMD), optic neuritis, ocular migraine, stroke/TIA,
   methanol; history (onset, monocular/binocular, floaters, flashes, halos, pain with movement, jaw claudication, temporal headache, myalgia);
   exam (acuity, confrontation fields, Amsler, swinging-light test for RAPD, motility, colour plates, fluorescein, pressure, dilated fundus);
   red flag — acute vision loss itself; ESR/CRP/platelets when GCA possible; MRI for painful eye movement/RAPD with disc swelling; stroke work-up
   for amaurosis fugax and retinal artery occlusion with immediate referral to a stroke centre; urgent ophthalmology for most). Bhutan STG §15.6
   (all painful red eye or visual loss referred immediately). Steroid dosing for GCA and methanol antidote details are standard — marked.
   Covers remaining-list item 'Retinal detachment / sudden vision loss'. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "sudden-vision-loss",
title: "Sudden Vision Loss",
subtitle: "Vision that drops over seconds to days is an emergency: check acuity, pupils and fundus, think stroke (retinal artery occlusion), giant cell arteritis, retinal detachment, glaucoma and optic neuritis, and send the patient the same day",
age: "Adult", specs: ["eye", "neuro", "emerg"],
keywords: ["sudden vision loss", "acute vision loss", "amaurosis fugax", "central retinal artery occlusion", "CRAO", "retinal vein occlusion", "retinal detachment", "flashes and floaters", "vitreous haemorrhage", "giant cell arteritis", "temporal arteritis", "ischaemic optic neuropathy", "optic neuritis", "relative afferent pupillary defect", "methanol blindness"],
related: ["pmr-gca-adult", "stroke-adult", "diabetic-retinopathy", "uveitis", "ms-adult", "headache-adult", "poisoning-adult", "eye-injury", "htn-adult", "redeye-adult"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Acute vision loss is itself a red flag — most causes are serious, and some (retinal artery occlusion, amaurosis fugax) are <b>strokes of the eye</b> ${r(1)}.</p>
<div class="glance">
<div><h4>Painless, one eye</h4><p>Retinal artery/vein occlusion, ischaemic optic neuropathy (giant cell arteritis), retinal detachment, vitreous haemorrhage ${r(1)}.</p></div>
<div><h4>Painful</h4><p>Acute angle-closure glaucoma, uveitis, corneal ulcer; pain on eye movement = optic neuritis ${r(1)} ${P("uveitis", "Uveitis")}.</p></div>
<div><h4>Both eyes / half-field</h4><p>Stroke behind the optic chiasm (homonymous defect), migraine, methanol ${r(1)}.</p></div>
<div><h4>Act now</h4><p>Embolic cause → stroke pathway; age &gt;50 with headache/jaw pain → ESR/CRP and steroids; most others → same-day ophthalmology ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan STG: all painful red eye or visual loss is referred immediately ${r(2)}. Methanol from home-brewed or adulterated spirit can blind — ask about drinking ${LB.loc()} ${P("poisoning-adult", "Poisoning")}.</p>`)}
` },

{ id: "overview", title: "Causes", html: `
${tbl(["Cause", "Clues"], [
["Amaurosis fugax", "Monocular blackout lasting minutes (often &lt;5 min); stroke risk " + r(1)],
["Central retinal artery occlusion", "Instant painless loss; pale retina, cherry-red fovea (after hours); emboli " + r(1)],
["Retinal vein occlusion", "Widespread retinal haemorrhages; diabetes, hypertension, hyperviscosity " + r(1)],
["Arteritic ischaemic optic neuropathy (GCA)", "Age &gt;50, temporal headache, jaw claudication, scalp tenderness, myalgia; swollen pale disc " + r(1)],
["Retinal detachment", "Flashes, new floaters, curtain over field " + r(1)],
["Vitreous haemorrhage", "Diabetes, trauma; poor red reflex " + r(1) + " " + P("diabetic-retinopathy", "Diabetic retinopathy")],
["Optic neuritis", "Young, pain on eye movement, colour loss, RAPD " + r(1) + " " + P("ms-adult", "MS")],
["Acute angle-closure", "Painful red eye, halos, hazy cornea, high pressure " + r(1)],
["Occipital stroke", "Homonymous field loss both eyes " + r(1) + " " + P("stroke-adult", "Stroke")],
["Ocular migraine", "Scintillating zigzags 10–60 min, then headache " + r(1)],
["Methanol / toxins", "Drinking illicit spirit, acidosis " + r(1)]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `${F.chart("Acute vision loss", [F.s("Opaque media (cornea, vitreous), retinal problem, or optic nerve/pathway problem"), F.a, F.e("Loss of acuity or field over seconds to days")])} <p>${r(1)}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Merck 2025/26", "Local reality", "This guide"], [
["Retinal artery occlusion", "Stroke centre referral + work-up", "Stroke care at JDWNRH", "Treat as stroke; same-day " + r(1) + " " + LB.loc()],
["GCA", "ESR/CRP, platelets, biopsy", "Biopsy limited", "Start steroids on suspicion; do not wait for biopsy " + LB.exp("STANDARD")]
])}
` },

{ id: "presentation", title: "History and examination", html: `
<ul>
<li>Onset, duration, one or both eyes, whole or part of field; flashes, floaters, halos, colour change, zigzags; pain constant or on movement ${r(1)}.</li>
<li>Jaw or tongue claudication, temporal headache, shoulder/hip stiffness (GCA); vascular risks; trauma; drinking ${r(1)}.</li>
<li>Examine: acuity each eye, confrontation fields, swinging-light test for RAPD, red reflex, fundus (dilate), pressure, fluorescein ${r(1)}.</li>
</ul>
<h3>The typical patient</h3>
<p>A 71-year-old woman from Haa woke with no vision in her right eye; for a month she has had headaches and pain chewing. Right RAPD, swollen pale disc, tender temporal artery. <b>Suspected giant cell arteritis</b>: ESR, CRP, platelets, start high-dose steroid now, same-day ophthalmology — the other eye is at risk ${r(1)} ${LB.exp("STEROID STANDARD")}.</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `<p>Pseudo-sudden loss: long-standing poor vision (e.g. dense cataract) noticed suddenly when the good eye is covered ${r(1)} ${P("cataract", "Cataract")}. Functional loss: normal pupils and optokinetic response ${r(1)}.</p>` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>ESR, CRP, platelets whenever GCA or optic nerve/retinal ischaemia is possible ${r(1)}.</li>
<li>Stroke work-up for amaurosis fugax and retinal artery occlusion: ECG and rhythm monitoring, carotid ultrasound, echocardiography, CT/MRI ${r(1)}.</li>
<li>MRI brain and orbits with contrast for pain on movement or RAPD with disc swelling (optic neuritis/MS) ${r(1)}.</li>
<li>Ocular ultrasound if the retina cannot be seen ${r(1)}; glucose, BP; blood gas and methanol level if toxin suspected ${LB.exp("STANDARD")}.</li>
</ul>
` },

{ id: "staging", title: "Sudden vision loss helper", html: `<div class="calc" data-calc="visionloss"></div>` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Most patients: <b>urgent ophthalmology the same day</b> ${r(1)} ${r(2)}.</li>
<li>Amaurosis fugax / retinal artery occlusion: treat as a stroke — immediate stroke-centre referral and secondary prevention ${r(1)} ${P("stroke-adult", "Stroke")}.</li>
<li>Suspected GCA: start high-dose ${dr("prednisolone")} immediately (vision threatened), then confirm — see ${P("pmr-gca-adult", "PMR & GCA")} ${LB.exp("DOSE STANDARD")}.</li>
<li>Acute angle-closure: ${dr("acetazolamide")}, timolol and pilocarpine drops, lie supine, emergency ophthalmology ${LB.exp("STANDARD")}.</li>
<li>Retinal detachment: avoid exertion; same-day retinal surgery referral ${LB.exp("STANDARD")}.</li>
<li>Methanol: poisoning protocol (ethanol/fomepizole, bicarbonate, dialysis) ${P("poisoning-adult", "Poisoning")}.</li>
<li>Treatment of artery occlusions rarely saves the affected eye but protects the other eye and the brain ${r(1)}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use", "NEML 2025"], [
[dr("prednisolone"), "Giant cell arteritis " + LB.exp("STANDARD"), "5 mg, 20 mg"],
[dr("methylprednisolone"), "GCA with visual loss (IV, specialist) " + LB.exp("STANDARD"), "500 mg injection"],
[dr("acetazolamide"), "Angle-closure " + LB.exp("STANDARD"), "250 mg"],
[dr("aspirin"), "Embolic/vascular causes (after haemorrhage excluded) " + LB.exp("STANDARD"), "Listed"]
])}
` },

{ id: "populations", title: "Special groups", html: `<ul><li><b>Diabetes:</b> vitreous haemorrhage, vein occlusion ${P("diabetic-retinopathy", "Diabetic retinopathy")}.</li><li><b>Young adults:</b> optic neuritis, migraine ${P("ms-adult", "MS")}.</li><li><b>Pregnancy:</b> pre-eclampsia can cause visual disturbance and cortical blindness ${P("preeclampsia-preg", "Pre-eclampsia")} ${LB.exp("STANDARD")}.</li></ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Monocular blackout for 3 minutes, now normal", "TIA of the eye — stroke pathway today " + r(1)],
["Flashes and a curtain after a fall", "Retinal detachment — same-day ophthalmology"],
["Several people blind after a party", "Methanol — poisoning emergency"],
["Old woman, ESR high, no biopsy available", "Treat GCA on clinical grounds " + LB.exp("STANDARD")]
])}
` },

{ id: "complications", title: "Complications", html: `<p>Permanent blindness, stroke, loss of the second eye (GCA), neovascular glaucoma after vein occlusion ${r(1)} ${LB.exp("STANDARD")}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Vascular risk control after occlusions; ophthalmology follow-up; low-vision support ${LB.exp("STANDARD")}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Sudden vision loss", [F.d("Transient or embolic picture?"), F.a, F.b([["Yes", F.e("Stroke pathway now")], ["No", F.d("Age &gt;50 + headache/jaw pain?")]]), F.a, F.b([["Yes", F.e("ESR/CRP, steroid now, ophthalmology")], ["No", F.s("Same-day ophthalmology (pain? flashes? RAPD?)")]])])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Discharging transient monocular loss", "Missed stroke warning", "Stroke work-up " + r(1)],
["Waiting for biopsy before steroid in GCA", "Second eye goes blind", "Treat on suspicion"],
["Missing RAPD", "Optic nerve disease missed", "Swinging-light test " + r(1)],
["Not dilating", "Retinal causes missed", "Dilated fundus exam " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Which tests for suspected giant cell arteritis?", "ESR, CRP and platelet count; temporal artery biopsy.")}
${qa("Intern/MO", "What does an RAPD mean?", "A lesion of the retina or optic nerve in front of the chiasm.")}
${qa("Registrar", "Fundus sign of central retinal artery occlusion?", "Pale retina with a cherry-red fovea (after some hours).")}
${qa("Specialist", "Why refer retinal artery occlusion to a stroke centre?", "It is an embolic/ischaemic event with high stroke risk.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Edition. Acute vision loss (Brady CJ, full review Oct 2025, updated Sept 2026).</li>
<li id="ref-2">Ministry of Health, Bhutan. Standard Treatment Guidelines, §15.6.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck acute vision loss", "<span class='pass'>Read</span>", "4 Dec 2026"], ["GCA steroid, angle-closure drugs", "<span class='unv'>Standard</span>", "Marked"]], "qc")}` }
]
});
})();
