/* Retinal vein occlusion (central and branch). NEW disease (batch N-83, 9 Dec 2026).
   Sources read: Bhutan STG 2024 (no section). AAO EyeWiki, Central retinal vein occlusion (Nov 2026: > 90% over 55; hypertension
   in up to 73% of those > 50 and 25% of younger; hyperlipidaemia 35%; diabetes ~10% of > 50; oral contraceptive pill commonest
   association in young women; raised IOP; polycythaemia, myeloma/Waldenström; sudden unilateral blur, worse on waking if
   non-ischaemic; non-ischaemic ~75% — haemorrhages in all 4 quadrants, disc and macular oedema; ischaemic — severe engorgement,
   extensive haemorrhage, acuity < 20/200, RAPD; conversion to ischaemic 15% in 4 months, 34% in 3 years; ~50% of non-ischaemic
   regain normal or near-normal vision; rubeosis in ~50% of ischaemic eyes at 2–4 months ('90-day glaucoma'); work-up for all: BP,
   ESR, FBC, glucose, cholesterol, protein electrophoresis, renal function, thyroid, ECG; under 50/bilateral/thrombosis history:
   thrombophilia, autoantibodies, ACE, homocysteine, syphilis serology, carotid duplex; macular oedema — anti-VEGF first line
   (bevacizumab, ranibizumab, aflibercept, faricimab), dexamethasone implant/triamcinolone second; grid laser not recommended in
   CRVO; follow-up 4–6 weeks if non-ischaemic without oedema, monthly OCT on anti-VEGF, ischaemic monthly × 6 months with
   gonioscopy, up to 2 years). EyeWiki, Branch retinal vein occlusion (Sept 2026: commonest RVO; age, hypertension, hyperlipidaemia,
   ocular hypertension, glaucoma; no association with diabetes in meta-analysis; sudden painless loss or field defect; wedge-shaped
   haemorrhage; ischaemic > 5 disc diameters non-perfusion; grid laser for perfused macular oedema with VA ≤ 20/40 not improving
   for 3 months; scatter laser once neovascularisation develops; BRAVO ranibizumab +16.6/+18.3 letters vs +7.3 sham). */
registerPage({
id: "retinal-vein-occlusion",
title: "Retinal Vein Occlusion (CRVO and BRVO)",
subtitle: "A clot blocks a vein draining the retina, so blood and fluid leak into it — like a 'stroke of the eye'. Vision in one eye blurs suddenly and painlessly. Most patients are over 55 with high blood pressure. Treatment is for the leaking macula (eye injections) and for new vessels, and above all for the blood pressure, cholesterol and sugar that caused it.",
age: "Mostly over 55; hypertension, diabetes, glaucoma", specs: ["eye", "medicine"],
keywords: ["retinal vein occlusion", "RVO", "central retinal vein occlusion", "CRVO", "branch retinal vein occlusion", "BRVO", "blood and thunder fundus", "flame haemorrhages", "macular oedema", "90-day glaucoma", "neovascular glaucoma", "rubeosis iridis", "anti-VEGF", "sudden painless vision loss"],
related: ["sudden-vision-loss", "hypertensive-retinopathy", "diabetic-retinopathy", "glaucoma", "retinal-artery-occlusion", "htn-adult"],
updated: "9 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Sudden painless blur in one eye in an older hypertensive, with haemorrhages scattered across the retina, is a retinal vein occlusion. Check the blood pressure the same day (EyeWiki).${r(1)}</p>
<div class="glance">
<div><h4>Who</h4><p>&gt; 90% of CRVO over 55 (EyeWiki).</p></div>
<div><h4>Main risk</h4><p>Hypertension — up to 73% (EyeWiki).</p></div>
<div><h4>Fundus</h4><p>Haemorrhages in 4 quadrants (CRVO) or a wedge (BRVO).</p></div>
<div><h4>Danger</h4><p>Ischaemic CRVO → new vessels, '90-day glaucoma'.</p></div>
<div><h4>Treat</h4><p>Anti-VEGF for macular oedema (EyeWiki).</p></div>
<div><h4>Medical</h4><p>BP, glucose, lipids, ESR, FBC (EyeWiki).</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section. Hypertension, the main risk factor, is common in Bhutan — the eye is often where it is first discovered, so send every RVO patient for a full NCD check (see the hypertension page). Bevacizumab injections and laser are given by retina specialists at the national referral hospital. Ischaemic CRVO needs monthly eye checks for 6 months because painful neovascular glaucoma can follow (EyeWiki).</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Type", "Detail (EyeWiki)"], [
["BRVO", "Commonest RVO; one branch, wedge of haemorrhage"],
["CRVO non-ischaemic", "~75%; milder"],
["CRVO ischaemic", "Acuity &lt; 20/200, RAPD; high neovascular glaucoma risk"],
["Risks", "Age, hypertension, lipids, diabetes (CRVO), glaucoma/raised IOP, hyperviscosity, OCP in young women"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("RVO", [F.s("Artery hardens and compresses vein"), F.a, F.e("Thrombosis — venous blockage"), F.a, F.e("Haemorrhage, macular oedema"), F.a, F.b([["Ischaemia", F.e("VEGF → new vessels, glaucoma")], ["Perfused", F.ok("Slow recovery")]])])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "CRVO (EyeWiki)", "BRVO (EyeWiki)", "This guide"], [
["Grid laser for oedema", "Not recommended", "Option if VA ≤ 20/40 not improving at 3 months", "Anti-VEGF first in both"],
["Diabetes as risk", "~10% of over-50s", "No association", "Screen anyway"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Detail (EyeWiki)"], [
["Symptom", "Sudden painless unilateral blur or field defect; worse on waking (non-ischaemic)"],
["CRVO fundus", "Tortuous dilated veins, flame and blot haemorrhages all quadrants, disc oedema"],
["BRVO fundus", "Wedge-shaped haemorrhages along one vein"],
["Ischaemic signs", "Acuity &lt; 20/200, RAPD"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Diabetic retinopathy", "Both eyes, scattered dots"],
["Hypertensive retinopathy", "Both eyes, very high BP"],
["Retinal artery occlusion", "Pale retina, cherry-red spot"],
["Papilloedema", "Both discs, headache"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Who (EyeWiki)"], [
["BP, glucose, lipids, FBC, ESR, renal, thyroid, protein electrophoresis, ECG", "All"],
["Intraocular pressure", "All (raised IOP is a risk)"],
["OCT, fluorescein angiography", "Oedema, non-perfusion"],
["Thrombophilia, autoantibodies, homocysteine, syphilis, carotid duplex", "Under 50, bilateral, or thrombosis history"]])}
` },

{ id: "staging", title: "RVO work-up helper", html: `
<p>Choose the type and tick the features; the tool lists the tests and follow-up interval (EyeWiki).</p>
<div class="calc" data-calc="rvoplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Treat the cause</b>: blood pressure, lipids, diabetes, raised eye pressure; stop the oral contraceptive pill in young women with CRVO (EyeWiki).${r(1)}</li>
<li><b>Macular oedema</b>: anti-VEGF injections (bevacizumab, ranibizumab, aflibercept, faricimab) first; dexamethasone implant second (EyeWiki).</li>
<li><b>BRVO</b>: grid laser if perfused oedema, VA ≤ 20/40, not improving at 3 months; scatter laser once new vessels appear (EyeWiki).</li>
<li><b>Ischaemic CRVO</b>: monthly review for 6 months with gonioscopy; treat new vessels promptly (EyeWiki).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use", "Notes"], [
["Bevacizumab / ranibizumab / aflibercept", "Intravitreal, macular oedema (EyeWiki)", "Specialist"],
["Dexamethasone implant 0.7 mg", "Second line (EyeWiki — GENEVA)", "Specialist"],
["Antihypertensives, statin", "Risk factors", "See hypertension page"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Under 50", "Thrombophilia and wider screen (EyeWiki)"],
["Young women on the pill", "Commonest association (EyeWiki)"],
["Glaucoma patients", "Raised IOP raises risk"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["64-year-old, BP 190/110, sudden right-eye blur, haemorrhages everywhere", "CRVO — BP control, eye referral, NCD work-up"],
["CRVO 3 months ago, now painful red eye", "Neovascular glaucoma — urgent"],
["32-year-old with CRVO", "Thrombophilia and wider screen (EyeWiki)"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note (EyeWiki)"], [
["Macular oedema", "Main cause of poor vision"],
["Rubeosis / neovascular glaucoma", "~50% of ischaemic CRVO at 2–4 months"],
["Conversion to ischaemic", "15% at 4 months, 34% at 3 years"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Non-ischaemic without oedema: 4–6 weeks. On anti-VEGF: monthly OCT. Ischaemic: monthly for 6 months, then up to 2 years (EyeWiki).</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Central retinal vein occlusion", src: "images/crvo-fundus.png", mod: "(a) Colour fundus photograph; (b) fluorescein angiogram", ctx: "Retinal vein occlusion study", loc: "Fundus", find: "(a) Haemorrhages throughout the retina; (b) dark patches where haemorrhage blocks the dye", interp: "Haemorrhages in all quadrants = CRVO; angiography maps non-perfusion (ischaemic type) (EyeWiki)", by: "Werner JU et al., PLoS ONE 2019", page: "https://commons.wikimedia.org/wiki/File:Fondo_de_ojo_Ostrucci%C3%B3n_Vena_central.png", lic: "CC BY 4.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Sudden painless blur + retinal haemorrhages", [F.e("BP, glucose, IOP; refer eye"), F.a, F.d("Macular oedema?"), F.a, F.b([["Yes", F.e("Anti-VEGF")], ["No", F.ok("Observe 4–6 weeks")]]), F.a, F.d("Ischaemic?"), F.a, F.e("Monthly × 6 months; laser new vessels")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Treating eye, ignoring BP", "Other eye and stroke risk", "NCD work-up"],
["No follow-up for ischaemic CRVO", "90-day glaucoma", "Monthly × 6"],
["Missing young-patient causes", "Thrombophilia", "Extended screen"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest systemic risk?", "Hypertension (EyeWiki).")}
${qa("Intern/MO", "What is '90-day glaucoma'?", "Neovascular glaucoma after ischaemic CRVO at 2–4 months (EyeWiki).")}
${qa("Specialist", "First-line for macular oedema?", "Intravitreal anti-VEGF (EyeWiki).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">American Academy of Ophthalmology EyeWiki. Central retinal vein occlusion (Nov 2026) and Branch retinal vein occlusion (Sept 2026). <a href="https://eyewiki.org/Central_Retinal_Vein_Occlusion" target="_blank" rel="noopener">eyewiki.org</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section"],
["EyeWiki CRVO, BRVO", "<span class='pass'>Read directly</span>", "2026"],
["Merck RVO", "<span class='unv'>Not read</span>", "Page not found"],
["All facts", "<span class='unv'>1 source</span>", "EyeWiki"],
["Calculator", "<span class='pass'>Tested</span>", "rvoplan"]], "qc")}` }
]
});
