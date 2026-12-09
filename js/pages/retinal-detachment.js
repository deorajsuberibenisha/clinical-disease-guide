/* Retinal detachment. NEW disease (batch N-56, 9 Dec 2026). The sudden-vision-loss page covers the symptom approach.
   Sources read: Bhutan STG 2024 (no section). Merck Manual Professional, Retinal detachment (Jun 2026: separation of neurosensory
   retina from RPE; 3 types — rhegmatogenous (break; most common), traction (proliferative diabetic or sickle retinopathy),
   serous/exudative (severe uveitis esp. VKH, choroidal haemangioma, choroidal cancers); rhegmatogenous risks — myopia, previous
   cataract surgery, trauma, lattice degeneration, family history; painless; floaters (sudden increase), flashes, blurred vision,
   then curtain/veil/greyness; central vision poor if macula involved; dilated indirect ophthalmoscopy distinguishes types in nearly
   all cases; direct funduscopy can miss; B-scan ultrasound if view obscured; urgent ophthalmologist for any suspected detachment;
   immediate treatment if acute rhegmatogenous and threatens central vision; breaks sealed by laser or cryopexy; scleral buckle,
   pneumatic retinopexy, vitrectomy; nearly all rhegmatogenous reattached surgically; vitrectomy for traction; steroids or
   immunosuppression for uveitic exudative). NHS Detached retina (reviewed Aug 2023: usually from posterior vitreous detachment;
   risks short sight, eye operation, injury, family history; urgent help for new floaters, flashes, shadow, sudden blur; surgery
   usually under local anaesthetic, day case; head positioning up to 7 days; 2–6 weeks recovery; no flying with gas; can recur). */
registerPage({
id: "retinal-detachment",
title: "Retinal Detachment",
subtitle: "The light-sensing retina peels away from the back wall of the eye, usually after a tear. It is painless: the warning signs are a sudden shower of floaters, flashes of light, then a dark curtain creeping across the vision. It is an eye emergency — most detachments can be reattached by surgery, and the sooner the better, especially before central vision is lost.",
age: "Mostly middle-aged and older adults; short-sighted people, after cataract surgery or eye injury", specs: ["eye", "emerg"],
keywords: ["retinal detachment", "detached retina", "rhegmatogenous retinal detachment", "retinal tear", "horseshoe tear", "floaters", "flashes", "photopsia", "curtain over vision", "posterior vitreous detachment", "scleral buckle", "pneumatic retinopexy", "vitrectomy", "tractional detachment", "exudative detachment"],
related: ["sudden-vision-loss", "diabetic-retinopathy", "eye-injury", "cataract", "uveitis", "macular-degeneration"],
updated: "9 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">New floaters + flashes + a shadow or curtain = retinal detachment until a dilated retina exam says otherwise. It is painless, so people wait — don't (Merck; NHS).${r(1)}${r(2)}</p>
<div class="glance">
<div><h4>Types</h4><p>Rhegmatogenous (tear) — commonest; traction; exudative (Merck).</p></div>
<div><h4>Risk</h4><p>Myopia, past cataract surgery, trauma, lattice, family history (Merck).</p></div>
<div><h4>Symptoms</h4><p>Floaters, flashes, curtain; painless (Merck).</p></div>
<div><h4>Exam</h4><p>Dilated indirect ophthalmoscopy; ultrasound if no view (Merck).</p></div>
<div><h4>Urgency</h4><p>Same-day ophthalmologist (Merck).</p></div>
<div><h4>Fix</h4><p>Laser/cryo for tears; buckle, gas or vitrectomy (Merck).</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section. Retinal surgery is done at the national referral hospital or abroad, so the job at district level is to recognise the symptoms, check acuity and fields, and send the patient the same day. A normal direct ophthalmoscope view does <b>not</b> exclude detachment (Merck). Diabetic patients with proliferative retinopathy are at risk of traction detachment — keep up diabetic eye screening.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Type", "Cause (Merck)"], [
["Rhegmatogenous", "Retinal break lets fluid under the retina; often follows posterior vitreous detachment (NHS)"],
["Traction", "Fibrous membranes pull — proliferative diabetic or sickle retinopathy"],
["Serous / exudative", "Fluid without a break — severe uveitis (e.g. VKH), choroidal tumours"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Rhegmatogenous detachment", [F.s("Vitreous shrinks and pulls away"), F.a, F.e("Tear in retina (flashes, floaters)"), F.a, F.e("Fluid passes under retina"), F.a, F.e("Spreading curtain; macula off → central vision lost")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck", "NHS", "This guide"], [
["Who sees it first", "Ophthalmologist urgently", "NHS 111 / urgent optician", "Same-day eye specialist"],
["Prevention", "Seal breaks before detachment", "Nothing you can do to prevent it", "Treat tears promptly"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Detail"], [
["Floaters", "Dark or irregular; a sudden increase (Merck)"],
["Flashes", "Photopsia (Merck)"],
["Curtain", "Veil or greyness spreading from one side (Merck)"],
["Central vision", "Poor once the macula is involved (Merck)"],
["Pain", "None (Merck)"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Posterior vitreous detachment alone", "Floaters/flashes, retina attached on dilated exam"],
["Vitreous haemorrhage", "Diabetes; ultrasound"],
["Migraine aura", "Zig-zag, both eyes, resolves"],
["Retinal artery/vein occlusion", "Sudden loss, fundus changes"],
["Wet AMD", "Central distortion"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Note (Merck)"], [
["Acuity, confrontation fields", "Document; curtain side"],
["Dilated indirect ophthalmoscopy", "Distinguishes types in nearly all cases"],
["Direct ophthalmoscopy", "Can miss detachments"],
["B-scan ultrasound", "Blood, cataract, corneal scar or trauma blocks view"]])}
` },

{ id: "staging", title: "Floaters and flashes triage", html: `
<p>Tick the symptoms and risks; the tool suggests the referral urgency and what to tell the patient after surgery (Merck; NHS).</p>
<div class="calc" data-calc="rdtriage"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Suspected or confirmed detachment</b>: urgent ophthalmologist; immediate repair if acute rhegmatogenous and central vision threatened (Merck).${r(1)}</li>
<li><b>Tear without detachment</b>: laser photocoagulation or cryopexy (Merck).</li>
<li><b>Rhegmatogenous</b>: scleral buckle, pneumatic retinopexy (gas bubble) or vitrectomy; nearly all can be reattached (Merck).</li>
<li><b>Traction</b>: vitrectomy; <b>exudative</b>: treat the cause — steroids or immunosuppression for uveitis (Merck).</li>
<li><b>After surgery</b>: head positioning up to 7 days; blurred, sore, red eye for 2–6 weeks; no driving; no flying with gas in the eye (NHS).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use", "Notes"], [
[dr("paracetamol"), "Post-operative soreness (NHS)", ""],
["Steroids / immunosuppressants", "Exudative detachment from uveitis (Merck)", "Specialist"],
["No medicine", "Reattaches a retina", "Surgery is the treatment"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["High myopia", "Higher risk (Merck); teach symptoms"],
["After cataract surgery", "Higher risk (Merck)"],
["Proliferative diabetic retinopathy", "Traction detachment (Merck)"],
["Gas bubble in eye", "No flying (NHS)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Myopic teacher: shower of floaters this morning, normal acuity", "Same-day dilated exam — tear may need laser"],
["Shadow from below for 3 days, reading still fine", "Urgent — macula may still be attached"],
["Blunt eye injury, dense blood in vitreous", "B-scan ultrasound (Merck)"],
["Detachment repaired, now new floaters", "Can recur (NHS) — re-examine"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Permanent central vision loss", "Macula involved (Merck)"],
["Recurrence", "Possible (NHS)"],
["Blurred vision in all forms", "Eventually (Merck)"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Specialist follow-up after repair. Teach both eyes' warning signs — new floaters, flashes, shadow or sudden blur need urgent review (NHS).</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Horseshoe tear with retinal detachment", src: "images/rd-horseshoe.jpg", mod: "Wide-field retinal image", ctx: "Rhegmatogenous retinal detachment", loc: "Peripheral retina", find: "Horseshoe-shaped flaps in the peripheral retina, with the retina lifted around them", interp: "A tear lets fluid track under the retina — the commonest (rhegmatogenous) type; repaired surgically (Merck)", by: "Amaris5", page: "https://commons.wikimedia.org/wiki/File:Rhegmatogene_amotio_retinae.jpg", lic: "CC BY-SA 4.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("New floaters / flashes / shadow", [F.e("Acuity, fields"), F.a, F.d("Curtain, field loss or reduced acuity?"), F.a, F.b([["Yes", F.e("Same-day ophthalmology — repair")], ["No", F.e("Dilated retina exam soon (tear?)")]]), F.a, F.d("Tear found?"), F.a, F.b([["Yes", F.e("Laser / cryo")], ["No", F.ok("PVD — safety-net advice")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Reassuring after a normal direct ophthalmoscope", "Misses detachments (Merck)", "Dilated specialist exam"],
["Waiting because it doesn't hurt", "Macula detaches", "Same-day referral"],
["No safety-net after PVD", "Late tear missed", "Explain warning signs"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest type?", "Rhegmatogenous — from a retinal break (Merck).")}
${qa("Intern/MO", "Three warning symptoms?", "Floaters, flashes, a curtain/shadow (Merck; NHS).")}
${qa("Specialist", "Test if vitreous haemorrhage blocks the view?", "B-scan ultrasound (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Retinal detachment. Jun 2026. <a href="https://www.merckmanuals.com/professional/eye-disorders/retinal-disorders/retinal-detachment" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">NHS. Detached retina (retinal detachment). Reviewed Aug 2023. <a href="https://www.nhs.uk/conditions/detached-retina-retinal-detachment/" target="_blank" rel="noopener">nhs.uk</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section"],
["Merck", "<span class='pass'>Read directly</span>", "Jun 2026"],
["NHS", "<span class='pass'>Read directly</span>", "Past its Aug 2026 review date"],
["Prognosis figures", "<span class='unv'>Not read</span>", "Neither source gives them"],
["Calculator", "<span class='pass'>Tested</span>", "rdtriage"]], "qc")}` }
]
});
