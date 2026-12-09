/* Retinal artery occlusion (central and branch). NEW disease (batch N-83, 9 Dec 2026).
   Sources read: Bhutan STG 2024 (no section). NEML 2025: timolol 0.5% eye drops, acetazolamide 250 mg tablet, methylprednisolone.
   Merck Manual Professional, Central and branch retinal artery occlusion (Jun 2026: embolus (carotid plaque, endocarditis, fat,
   atrial myxoma), thrombosis or vasculitis; giant cell arteritis an important cause; sudden, painless, monocular, usually severe
   loss; RAPD; pale opaque fundus with cherry-red spot (does not persist); Hollenhorst plaque; GCA in ≥ 55 with headache, temporal
   tenderness, jaw claudication — ESR, CRP, platelets immediately in patients > 50 (may be unnecessary if embolus seen), high-dose
   steroids; carotid Doppler and echocardiography; some centres evaluate as stroke/TIA; refer immediately to stroke centre; stroke
   risk increased especially in the first weeks; immediate treatment if within 24 h — timolol 0.5%, acetazolamide 500 mg IV or
   oral, intermittent ocular massage, sometimes paracentesis; intra-arterial or IV thrombolysis in selected centres, evidence
   limited; retinal infarction as quickly as 90 minutes then permanent; CRAO loss often profound, BRAO may keep good to fair
   vision; neovascular glaucoma in ~15–20% within weeks to months). */
registerPage({
id: "retinal-artery-occlusion",
title: "Retinal Artery Occlusion (CRAO and BRAO)",
subtitle: "A clot or inflamed artery cuts off blood to the retina, and vision in one eye goes suddenly and painlessly — often to near-blindness. It is a stroke of the eye: the same carotid or heart source can cause a brain stroke within weeks, and in older people giant cell arteritis must be excluded the same day to save the other eye.",
age: "Mostly older adults with vascular risk factors", specs: ["eye", "emerg", "neuro"],
keywords: ["central retinal artery occlusion", "CRAO", "branch retinal artery occlusion", "BRAO", "cherry red spot", "eye stroke", "retinal stroke", "amaurosis", "Hollenhorst plaque", "giant cell arteritis vision loss", "ocular massage", "sudden painless vision loss"],
related: ["sudden-vision-loss", "stroke-adult", "retinal-vein-occlusion", "pmr-gca-adult", "af-adult"],
updated: "9 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Sudden painless near-blindness in one eye + pale retina + cherry-red spot = CRAO. Retinal infarction can begin in 90 minutes (Merck)${r(1)} — act at once, check ESR/CRP for giant cell arteritis, and start a stroke work-up.</p>
<div class="glance">
<div><h4>Cause</h4><p>Emboli (carotid, heart), thrombosis, GCA (Merck).</p></div>
<div><h4>Sign</h4><p>RAPD, pale retina, cherry-red spot (Merck).</p></div>
<div><h4>GCA?</h4><p>&gt; 50: ESR, CRP, platelets now (Merck).</p></div>
<div><h4>&lt; 24 h</h4><p>Timolol, acetazolamide, ocular massage (Merck).</p></div>
<div><h4>Stroke</h4><p>Carotid Doppler, echo; risk highest in first weeks (Merck).</p></div>
<div><h4>Outlook</h4><p>CRAO often profound loss (Merck).</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section. Timolol 0.5% drops and acetazolamide 250 mg tablets are on the NEML (2 tablets = 500 mg); methylprednisolone is available for GCA. Treat the patient as a stroke/TIA: blood pressure, glucose, ECG for atrial fibrillation, carotid scan and echo at the referral hospital, then secondary prevention as on the stroke page.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Cause", "Detail (Merck)"], [
["Embolus", "Carotid plaque, endocarditis, fat, atrial myxoma"],
["Thrombosis", "Atherosclerosis"],
["Vasculitis", "Giant cell arteritis — important"],
["Branch (BRAO)", "Part of the field lost; may keep good vision"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("CRAO", [F.s("Embolus or arteritis blocks central retinal artery"), F.a, F.e("Inner retina ischaemic — pale, oedematous"), F.a, F.e("Fovea stays red (cherry-red spot)"), F.a, F.e("~90 min: infarction, permanent loss")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck", "This guide"], [
["Thrombolysis", "Some centres; evidence limited", "Specialist/stroke centre decision"],
["Ocular measures", "Within 24 h", "Start while arranging transfer"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Detail (Merck)"], [
["Vision", "Sudden, painless, one eye, usually severe"],
["Pupil", "RAPD"],
["Fundus", "Pale opaque retina, cherry-red fovea, narrow arteries, maybe a bright plaque"],
["GCA clues", "≥ 55, headache, scalp tenderness, jaw claudication, fatigue"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Retinal vein occlusion", "Haemorrhages, swollen veins"],
["Retinal detachment", "Floaters, curtain"],
["Ischaemic optic neuropathy", "Swollen disc"],
["Vitreous haemorrhage", "No red reflex"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Note (Merck)"], [
["ESR, CRP, platelets", "Immediately if &gt; 50"],
["Carotid Doppler", "Embolic source"],
["Echocardiography", "Cardiac source"],
["ECG, BP, glucose, lipids", "Stroke risk factors"]])}
` },

{ id: "staging", title: "CRAO first-hour checklist", html: `
<p>Enter the hours since vision loss and tick the features; the tool lists the immediate steps (Merck).</p>
<div class="calc" data-calc="craoplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Within 24 hours</b>: lower eye pressure — timolol 0.5% drops, ${dr("acetazolamide")} 500 mg IV or orally; intermittent pressure on the closed eye; paracentesis by specialist (Merck).${r(1)}</li>
<li><b>Thrombolysis</b>: intra-arterial or IV in selected centres within hours; evidence limited (Merck).</li>
<li><b>GCA suspected</b>: high-dose steroids at once (Merck) — see the PMR/GCA page.</li>
<li><b>Stroke prevention</b>: refer to stroke service; carotid and cardiac work-up (Merck).</li>
<li>Watch for neovascular glaucoma over weeks to months (Merck).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Dose", "Notes"], [
["Timolol 0.5% eye drops", "Lower IOP (Merck)", "NEML"],
[dr("acetazolamide"), "500 mg IV or oral (Merck)", "NEML 250 mg tablets"],
["Methylprednisolone / prednisolone", "High-dose if GCA (Merck)", "See GCA page"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Over 50", "GCA bloods at once (Merck)"],
["Young patients", "Cardiac emboli, endocarditis, myxoma (Merck)"],
["Atrial fibrillation", "Embolic source"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["70-year-old: right eye went dark 2 h ago, jaw pain chewing", "ESR/CRP, high-dose steroids now — GCA"],
["Bright plaque seen at artery branch", "Embolic — carotid Doppler (Merck)"],
["Presents 3 days later", "No ocular measures; stroke work-up still needed"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note (Merck)"], [
["Permanent vision loss", "Often profound in CRAO"],
["Neovascular glaucoma", "~15–20% within weeks–months"],
["Stroke", "Risk highest in first weeks"],
["Other eye (GCA)", "Prevent with steroids"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Eye review over weeks to months for new vessels; stroke clinic follow-up (Merck).</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Central retinal artery occlusion", src: "images/crao-cherry.jpg", mod: "Colour fundus photograph", ctx: "Typical CRAO", loc: "Posterior pole", find: "Pale, oedematous retina with a red spot at the fovea and narrowed arteries", interp: "The cherry-red spot is the fovea showing through ischaemic, swollen inner retina (Merck) — act within hours", by: "Fieß A, Cal Ö, Kehrein S et al. (BMC Ophthalmol 2014)", page: "https://commons.wikimedia.org/wiki/File:Cherry_Red_Spot_Fiess.jpg", lic: "CC BY 2.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Sudden painless monocular loss", [F.e("Acuity, RAPD, fundus"), F.a, F.d("Pale retina, cherry-red spot?"), F.a, F.e("ESR/CRP if > 50 → steroids if GCA"), F.a, F.d("< 24 h?"), F.a, F.b([["Yes", F.e("IOP lowering, massage; stroke centre")], ["No", F.e("Stroke work-up")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Treating as eye-only", "Stroke follows", "Stroke work-up"],
["Missing GCA", "Other eye lost", "ESR/CRP now"],
["Delay for appointment", "Infarct in 90 min", "Emergency"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classic fundus sign?", "Cherry-red spot (Merck).")}
${qa("Intern/MO", "Blood tests in a 72-year-old?", "ESR, CRP, platelets immediately (Merck).")}
${qa("Specialist", "When is stroke risk highest?", "In the first weeks (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Central and branch retinal artery occlusion. Jun 2026. <a href="https://www.merckmanuals.com/professional/eye-disorders/retinal-disorders/central-retinal-artery-occlusion-and-branch-retinal-artery-occlusion" target="_blank" rel="noopener">merckmanuals.com</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section; NEML drugs"],
["Merck", "<span class='pass'>Read directly</span>", "Jun 2026"],
["Doses", "<span class='unv'>1 source</span>", "Merck"],
["Calculator", "<span class='pass'>Tested</span>", "craoplan"]], "qc")}` }
]
});
