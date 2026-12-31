/* Vitreous haemorrhage — NEW (batch N-374, 22 Dec 2026). Related: diabetic-retinopathy, retinal-detachment, retinal-vein-occlusion, eye-injury, retinal-artery-occlusion, dm-adult, sickle-cell-disease, htn-adult, cataract, eye-pain-approach. Sources (search summaries): EyeWiki Vitreous hemorrhage (AAO — causes 59–88.5%, retinal break in 70–95% acute PVD, B-scan); Indian J Ophthalmol 2022 review (PMC9058341 — vitrectomy, laser, anti-VEGF role, Protocol N); PMC10155538 cohort (B-scan sensitivity for tears low; prompt referral); StatPearls NBK559131; Patient.info. Symptoms, red-flag referral, head-up rest, child abuse recalled, marked. Calculator: vhcalc. */
registerPage({
id: "vitreous-haemorrhage",
title: "Vitreous haemorrhage",
subtitle: "Proliferative diabetic retinopathy, posterior vitreous detachment with or without retinal tear, and trauma cause 59–88% of cases; a retinal break is found in 70–95% of acute PVD with haemorrhage; other causes — retinal vein occlusion, vasculitis, sickle retinopathy, macroaneurysm; B-scan ultrasound when the fundus cannot be seen (detects detachment, tears, tumours, foreign bodies) but misses many tears; laser when view allows; vitrectomy is the mainstay for non-clearing or complicated haemorrhage; prompt vitreoretinal referral for non-diabetic haemorrhage; anti-VEGF regresses new vessels quickly but has a limited role in diabetic vitreous haemorrhage other than before vitrectomy (DRCR Protocol N) (EyeWiki, Indian J Ophthalmol 2022 review, StatPearls; via search summary). Recalled: sudden painless floaters, cobwebs, red haze or vision loss; check red reflex, fellow eye fundus; sleep head-up, avoid antiplatelets only if not needed for cardiac reasons; urgent same-day referral if no diabetic cause (tear/detachment risk), trauma, or B-scan detachment; child — consider abuse;",
age: "Adults (diabetes, older age); children with trauma", specs: ["eye"],
keywords: ["vitreous haemorrhage","vitreous hemorrhage","sudden floaters","red haze vision","bleeding inside eye","diabetic vitreous bleed","posterior vitreous detachment haemorrhage","B-scan ultrasound eye","vitrectomy","proliferative diabetic retinopathy bleed"],
related: ["diabetic-retinopathy","retinal-detachment","retinal-vein-occlusion","eye-injury","retinal-artery-occlusion","dm-adult","sickle-cell-disease","htn-adult","cataract","eye-pain-approach"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Sudden painless floaters, "cobwebs", a red haze or loss of vision in one eye with a dull red reflex is often bleeding into the vitreous gel — usually from diabetic new vessels, a retinal tear during posterior vitreous detachment, or injury; if no diabetic cause is obvious, assume a retinal tear and refer the same day (B-scan ultrasound if the retina cannot be seen), while diabetic bleeds need urgent laser or anti-VEGF and vitrectomy if they do not clear.${r(1,2)}</p>
<div class="glance">
<div><h4>Symptoms</h4><p>Floaters, red haze.</p></div>
<div><h4>Causes</h4><p>PDR, tear, trauma.</p></div>
<div><h4>No DM</h4><p>Assume tear.</p></div>
<div><h4>Image</h4><p>B-scan.</p></div>
<div><h4>DM</h4><p>Laser/anti-VEGF.</p></div>
<div><h4>Non-clearing</h4><p>Vitrectomy.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, vitreoretinal services and B-scan are at JDWNRH; refer sudden vision loss with floaters urgently, and ensure diabetic patients have yearly retinal screening to prevent bleeds ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>About 7 per 100,000 per year; diabetes the leading cause (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Fragile new vessels bleed, or vitreous traction tears a retinal vessel during PVD; trauma ruptures vessels.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Role of anti-VEGF in diabetic vitreous haemorrhage.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Painless floaters, haze, sudden visual loss.</li><li>Reduced red reflex; blood in vitreous on fundoscopy.</li><li>Flashes suggest PVD/tear.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Retinal detachment, vitreous inflammation (uveitis, endophthalmitis), asteroid hyalosis, dense cataract.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Visual acuity, red reflex, dilated fundoscopy both eyes.</li><li>B-scan ultrasound if no view.</li><li>Glucose/HbA1c, BP, FBC/sickle test as indicated.</li></ul>
` },

{ id: "staging", title: "Vitreous haemorrhage tool", html: `
<p>Enter findings: the tool gives urgency.</p>
<div class="calc" data-calc="vhcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Non-diabetic or unclear: same-day ophthalmology for tear/detachment.${r(1,2)}</li><li>Diabetic: urgent PRP laser when view allows, anti-VEGF as bridge; vitrectomy if no clearing by 1–3 months, detachment or bilateral.</li><li>Head-up sleeping; avoid heavy exertion.</li><li>Continue cardiac antiplatelets usually (discuss).</li><li>Control glucose and BP.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No routine medicines; anti-VEGF injections by ophthalmologist; ${dr("amlodipine")} etc for BP.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: trauma, abusive head trauma, retinopathy of prematurity.</li><li>Sickle cell disease: proliferative retinopathy.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Non-diabetic, flashes then dense haemorrhage", "Same-day B-scan, retinal surgeon"],["Known PDR, new haze", "Urgent eye clinic, laser"],["B-scan shows detachment", "Emergency vitrectomy"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Retinal detachment, ghost-cell glaucoma, permanent vision loss.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Every 2–4 weeks with B-scan until clear; diabetic eye screening.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Sudden floaters/vision loss", [F.s("Acuity, red reflex, fundus"), F.a, F.d("Diabetic cause clear?"), F.b([["Yes", F.e("Urgent laser/anti-VEGF")], ["No", F.e("Same-day: B-scan, tear search")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Assuming diabetic cause", "Missed tear", "Examine fellow eye"],["No B-scan when no view", "Missed detachment", "Ultrasound"],["Routine referral", "Detachment progresses", "Same day if unclear"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Three main causes?", "PDR, PVD with tear, trauma.")}
${qa("Intern/MO", "Test if fundus not visible?", "B-scan ultrasound.")}
${qa("Specialist", "Surgery for non-clearing haemorrhage?", "Pars plana vitrectomy.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">EyeWiki — Vitreous hemorrhage (via search summary). <a href="https://eyewiki.aao.org/Vitreous_Hemorrhage" target="_blank" rel="noopener">EyeWiki</a></li>
<li id="ref-2">Vitreous haemorrhage review, Indian J Ophthalmol 2022 (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9058341/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Causes, B-scan, treatment roles", "<span class='warn'>Search summary</span>", "EyeWiki, review"],["Referral urgency, advice", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "vhcalc"]], "qc")}
` }
]
});
