/* Refractive error and presbyopia. NEW page (batch N-20, 4 Dec 2026, session local_93502731).
   Sources read directly 4 Dec 2026: Merck Manual Professional, Overview of Refractive Error (last updated Jan 2026): emmetropia, myopia (focus in front of
   retina; concave/minus lens; often increases until growth stops), hyperopia (behind retina; convex/plus; young people may compensate by accommodation),
   astigmatism (cylindrical lens, axis), presbyopia (early/mid 40s; plus lens, bifocals/varifocals), anisometropia (>3 D; aniseikonia); symptoms blur,
   headache, eyestrain/computer dryness; children frown, squint, rub eyes; acuity + refraction every 1–2 years; screen children; comprehensive exam by
   ophthalmologist/optometrist; glasses, contact lenses, refractive surgery; prescription format (OD -4.50 +2.50 × 90). Merck Contact lenses / Refractive
   surgery pages listed (not read in full). Bhutan: STG 2024 has no refractive-error section; WHO fact sheet unreachable (HTTP 524) — no burden numbers given.
   Pinhole test and red flags: expert guidance (LB.exp). */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "refractive-error",
title: "Refractive Error and Presbyopia",
subtitle: "The commonest cause of poor vision, and the easiest to fix: check acuity with and without a pinhole, find the child who squints at the board, give reading glasses after 40 — and never miss the eye that does not improve",
age: "All ages", specs: ["eye", "paeds", "ph"],
keywords: ["refractive error", "myopia", "short sight", "hyperopia", "long sight", "astigmatism", "presbyopia", "reading glasses", "spectacles", "pinhole", "visual acuity", "Snellen", "anisometropia", "contact lenses", "LASIK", "school eye screening"],
related: ["squint-amblyopia", "cataract", "sudden-vision-loss", "diabetic-retinopathy", "redeye-adult"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Blurred vision that improves with a pinhole is almost always refractive error. Glasses restore it in minutes. The skill is to measure, refer for refraction, and spot the patient whose blur is not optical.</p>
<div class="glance">
<div><h4>Types</h4><p>Myopia (distance blur), hyperopia, astigmatism, presbyopia (near blur from the early or mid 40s) ${r(1)}.</p></div>
<div><h4>Test</h4><p>Visual acuity each eye, then with pinhole: improves → refractive ${LB.exp()}.</p></div>
<div><h4>Treat</h4><p>Glasses; contact lenses or refractive surgery for some ${r(1)}.</p></div>
<div><h4>Children</h4><p>Screen acuity — uncorrected error harms learning and can cause amblyopia ${r(1)} (${P("squint-amblyopia", "amblyopia")}).</p></div>
</div>
${box("bt", "Bhutan note", `<p>The STG 2024 has no section on refractive error. Refraction and spectacles are provided through the eye units at referral hospitals; check acuity at every level and refer. ${LB.loc()}</p>`)}
` },
{ id: "overview", title: "The four refractive errors", html: `${tbl(["Type", "What happens", "Symptom", "Lens"], [
["Myopia (short sight)", "Focus in front of the retina — eye too long or cornea too steep", "Distance blur; near clear", "Concave (minus) " + r(1)],
["Hyperopia (long sight)", "Focus behind the retina — eye short or cornea flat", "Blur, worse near; young people may compensate", "Convex (plus) " + r(1)],
["Astigmatism", "Uneven corneal or lens curvature", "Blur and distortion at all distances", "Cylindrical, with axis " + r(1)],
["Presbyopia", "Lens loses flexibility with age", "Near blur from early/mid 40s", "Plus lens for near; bifocal or varifocal " + r(1)]
])}<p>Anisometropia: a difference over about 3 dioptres between the eyes; glasses then give images of different size (aniseikonia) ${r(1)}.</p>` },
{ id: "patho", title: "How the eye focuses", html: `${F.chart("Light entering the eye", [F.s("Cornea and lens bend light"), F.a, F.d("Focus lands on the retina?"), F.a, F.b([["Yes", F.ok("Sharp image (emmetropia)")], ["No", F.e("Blur: myopia, hyperopia, astigmatism; near blur with age = presbyopia")]])])}<p>During accommodation the ciliary muscle changes lens shape for near work; this ability fades with age ${r(1)}.</p>` },
{ id: "conflicts", title: "Points of practice", html: `${tbl(["Topic", "Merck", "This guide"], [["How often to check", "Acuity and refraction every 1–2 years", "Every 1–2 years in adults with glasses; school screening for children " + LB.loc()], ["Who refracts", "Ophthalmologist or optometrist, with a full eye examination", "Refer to the eye unit; do not just sell ready-made glasses to a child " + LB.exp()]])}` },
{ id: "presentation", title: "Clinical features", html: `<ul><li>Blurred distance, near, or both ${r(1)}.</li><li>Headache and eyestrain; dry, gritty eyes with long screen use ${r(1)}.</li><li>Children: frowning, squinting, rubbing eyes, holding books close, poor school work ${r(1)}.</li></ul>
<h3>The typical patient</h3><p>A 46-year-old teacher in Mongar holds the register at arm's length; distance vision is 6/6 each eye. This is presbyopia: refer for near refraction or give plus reading glasses, and check pressure and fundus while she is there ${LB.exp()}.</p>` },
{ id: "ddx", title: "Blur that is NOT refractive", html: `${tbl(["Clue", "Think of"], [["Does not improve with pinhole", "Cataract, retina, optic nerve — refer"], ["Sudden loss", P("sudden-vision-loss", "Sudden vision loss") + " — urgent"], ["Red painful eye, halos", P("redeye-adult", "Acute glaucoma, uveitis")], ["Diabetes", P("diabetic-retinopathy", "Diabetic retinopathy") + " or fluctuating sugar"], ["Child with a turned eye or white pupil", P("squint-amblyopia", "Squint") + "; retinoblastoma — urgent"]])}<p>Pinhole logic is standard practice ${LB.exp()}.</p>` },
{ id: "invest", title: "Examination", html: `<ol><li>Visual acuity each eye (Snellen or E-chart at 6 m), with current glasses ${r(1)}.</li><li>Repeat through a pinhole ${LB.exp()}.</li><li>Near vision.</li><li>Red reflex, pupils, quick fundus where possible.</li><li>Refraction by the eye team ${r(1)}.</li></ol>` },
{ id: "staging", title: "Blurred vision triage", html: `<div class="calc" data-calc="blurtriage"></div>` },
{ id: "manage", title: "Management", html: `<ul><li><b>Glasses</b>: spherical lenses for myopia (minus) and hyperopia (plus); cylinder for astigmatism ${r(1)}.</li><li><b>Presbyopia</b>: plus lenses for near — separate, bifocal or varifocal ${r(1)}.</li><li><b>Contact lenses</b> for selected patients; teach hygiene ${r(1, 2)}.</li><li><b>Refractive surgery</b> (laser, lens procedures) in adults with stable error ${r(1, 3)}.</li><li>Screen breaks for eyestrain ${LB.exp()}.</li></ul>
<h3>Reading a prescription</h3><p>OD = right eye, OS = left eye; first number sphere (minus myopia, plus hyperopia), then cylinder and axis. Example: OD −4.50 +2.50 × 90 ${r(1)}.</p>` },
{ id: "drugs", title: "Medicines", html: `<p>None for routine correction. Cycloplegic drops are used by eye teams to refract children ${LB.exp()}.</p>` },
{ id: "populations", title: "Special groups", html: `<ul><li><b>Children</b>: myopia often increases until growth stops ${r(1)}; anisometropia and high hyperopia risk amblyopia — refer early.</li><li><b>Diabetes</b>: refraction varies with glucose; refract when sugar is stable ${LB.exp()}.</li><li><b>Drivers</b>: check acuity meets the licensing standard ${LB.exp()}.</li></ul>` },
{ id: "scenarios", title: "Clinical scenarios", html: `${tbl(["Scenario", "Action"], [["Class 4 child copies from a friend, acuity 6/18 both eyes, pinhole 6/6", "Refer for refraction; tell the teacher"], ["Adult 6/24 right eye, no better with pinhole", "Not refractive — eye examination"], ["Contact-lens wearer with a red painful eye", "Remove lens; same-day eye review (keratitis risk)"]])}` },
{ id: "complications", title: "Complications", html: `<ul><li>Amblyopia in children with uncorrected unequal or high error.</li><li>Contact-lens keratitis ${r(2)}.</li><li>High myopia: higher risk of retinal detachment and glaucoma ${LB.exp()}.</li></ul>` },
{ id: "followup", title: "Follow-up", html: `<ul><li>Acuity and refraction every 1–2 years ${r(1)}.</li><li>Children with glasses: review as the eye team advises; check the glasses are worn.</li></ul>` },
{ id: "images", title: "Images", html: `` },
{ id: "flows", title: "Flowchart", html: `${F.chart("Blurred vision", [F.d("Sudden, painful or red?"), F.a, F.b([["Yes", F.e("Urgent eye referral")], ["No", F.s("Acuity, then pinhole")]]), F.a, F.d("Improves with pinhole?"), F.a, F.b([["Yes", F.ok("Refractive error → refraction/glasses")], ["No", F.e("Eye disease → refer")]])])}` },
{ id: "pearls", title: "Pearls", html: `${tbl(["Mistake", "Better"], [["Testing both eyes together", "Each eye separately"], ["Skipping the pinhole", "It separates optics from disease"], ["Reading glasses for a child", "Full refraction — may be hyperopia or anisometropia"]])}` },
{ id: "qbank", title: "Question bank", html: `${qa("Intern/MO", "Which lens corrects myopia?", "Concave (minus).")}${qa("Intern/MO", "When does presbyopia usually start?", "Early or mid 40s.")}${qa("Specialist", "What is anisometropia and why does it matter?", "Difference of more than about 3 dioptres between eyes; aniseikonia with glasses, amblyopia risk in children.")}` },
{ id: "refs", title: "References", html: `<ol>
<li id="ref-1">Merck Manual Professional Version. Overview of Refractive Error, last updated Jan 2026. <a href="https://www.merckmanuals.com/professional/eye-disorders/refractive-error/overview-of-refractive-error" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional Version. Contact Lenses. <a href="https://www.merckmanuals.com/professional/eye-disorders/refractive-error/contact-lenses" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Merck Manual Professional Version. Refractive Surgery. <a href="https://www.merckmanuals.com/professional/eye-disorders/refractive-error/refractive-surgery" target="_blank" rel="noopener">merckmanuals.com</a></li>
</ol>` },
{ id: "qc", title: "Quality check", html: `${tbl(["Check", "Result", "Note"], [["Definitions and lenses", "<span class='pass'>Checked</span>", "Merck Jan 2026"], ["Bhutan", "Not in STG", "Local service note marked"], ["Burden figures", "Not given", "WHO fact sheet unreachable 4 Dec"], ["Pinhole test, red flags", "Expert guidance", "Marked"]], "qc")}` }
]
});
})();
