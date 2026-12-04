/* Diabetic retinopathy and diabetic macular oedema. NEW disease (batch N-12, 4 Dec 2026).
   Sources read directly: Bhutan diabetes management chart (annual evaluation incl. fundoscopy — ophthalmology consultation);
   Bhutan NEML 2025 (tropicamide 1%, tropicamide–phenylephrine, cyclopentolate; no anti-VEGF agents listed);
   ADA Standards of Care 2026 section 12 (recs 12.1–12.16; PMC12690177; doi 10.2337/dc26-S012);
   Merck Manual Professional, Diabetic retinopathy (Jun 2026); AAO EyeWiki Diabetic retinopathy (Aug 2026: mild/moderate/severe
   NPDR and 4-2-1 rule; PDR high-risk characteristics); Wilkinson 2003 international scale abstract (five stages; DME present/absent). */
registerPage({
id: "diabetic-retinopathy",
title: "Diabetic Retinopathy & Diabetic Macular Oedema",
subtitle: "The commonest cause of blindness in working-age adults with diabetes — and silent until late. Examine the dilated fundus at diagnosis of type 2 diabetes and every year after, control glucose and blood pressure, and refer moderate or worse retinopathy or any macular oedema to an ophthalmologist promptly",
age: "Adults (and children with type 1 diabetes)", specs: ["eye", "endo", "medicine"],
keywords: ["diabetic retinopathy", "DR", "NPDR", "PDR", "non-proliferative diabetic retinopathy", "proliferative diabetic retinopathy", "diabetic macular oedema", "diabetic macular edema", "DME", "CSME", "maculopathy", "microaneurysm", "dot blot haemorrhage", "hard exudates", "cotton wool spots", "venous beading", "IRMA", "neovascularisation", "NVD", "NVE", "vitreous haemorrhage", "tractional retinal detachment", "neovascular glaucoma", "panretinal photocoagulation", "PRP", "anti-VEGF", "bevacizumab", "retinal screening", "fundoscopy diabetes", "4-2-1 rule"],
related: ["dm-adult", "dm-child", "htn-adult", "ckd-adult", "cataract", "sudden-vision-loss", "dm-pregnancy"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">High blood sugar slowly damages the small vessels of the retina. Most people have no symptoms until bleeding or swelling of the macula takes their sight — so the only way to find it early is to look into every dilated eye, every year.</p>
<div class="glance">
<div><h4>Who to examine</h4><p>Type 2: <b>at diagnosis</b>, then yearly. Type 1: from <b>5 years</b> after onset (ADA). Pregnancy: before and in the first trimester.</p></div>
<div><h4>How</h4><p>Dilate (tropicamide 1%) and examine the fundus, or retinal photograph; check visual acuity each eye.</p></div>
<div><h4>Stages</h4><p>No DR → mild → moderate → severe NPDR (4-2-1 rule) → proliferative DR; macular oedema present or absent.</p></div>
<div><h4>Refer promptly</h4><p><b>Any macular oedema, moderate or worse NPDR, or any PDR</b> (ADA 12.9). Same day: sudden vision loss, vitreous haemorrhage.</p></div>
<div><h4>Treatment</h4><p>Glucose, BP and lipids for all; laser (PRP), anti-VEGF injections or vitrectomy by the eye team.</p></div>
<div><h4>Aspirin</h4><p>Retinopathy is <b>not</b> a reason to stop aspirin (ADA 12.14).</p></div>
</div>
${box("bt", "Bhutan note", `<p>The Bhutan diabetes management chart asks for an annual evaluation of every person with diabetes that includes the feet, kidneys and <b>fundoscopy through an ophthalmology consultation</b>. Dilating drops (tropicamide 1%; tropicamide–phenylephrine) are on the NEML at hospitals with an ophthalmologist; anti-VEGF injections are not on the NEML 2025, so laser and injections are given at referral centres (check current availability at JDWNRH). ${LB.bt()}</p>`)}
` },

{ id: "overview", title: "What it is", html: `
<p>Diabetic retinopathy is a neurovascular complication whose risk rises with the <b>duration of diabetes</b>, <b>glucose</b> and <b>blood pressure</b> (Merck; ADA).${r(2)}${r(3)} It occurs over time in nearly all people with diabetes (Merck). Pregnancy can make it worse. <b>Macular oedema</b> — swelling at the centre of the retina — can occur at any stage and is the commonest cause of vision loss; <b>proliferative retinopathy</b> — new fragile vessels — causes bleeding, scarring and retinal detachment.</p>
` },

{ id: "patho", title: "How it damages sight", html: `
${F.chart("Chronic hyperglycaemia", [F.s("Capillary wall damage and closure"), F.a, F.b([["Leaky vessels", F.e("Microaneurysms, haemorrhages, hard exudates → macular oedema (blurred central vision)")], ["Closed vessels", F.e("Ischaemic retina makes VEGF → new vessels (PDR)")]]), F.a, F.e("New vessels bleed (vitreous haemorrhage) and scar (tractional detachment); on the iris → neovascular glaucoma"), F.a, F.e("Severe, often sudden, painless vision loss")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Bhutan", "International", "This guide"], [
["First exam in type 2", "Annual evaluation with fundoscopy", "At diagnosis, then yearly (ADA 12.4; Merck)", "Examine at diagnosis — some already have retinopathy"],
["Interval when normal", "Annually", "Every 1–2 years may be considered if no retinopathy and glucose at goal (ADA 12.5)", "Yearly in Bhutan (glucose often not at goal; easy to lose to follow-up)"],
["First-line for centre-involving macular oedema", "Referral", "Anti-VEGF injections (ADA 12.12)", "Refer; anti-VEGF where available, focal laser otherwise"]])}
` },

{ id: "presentation", title: "Symptoms and signs", html: `
${tbl(["Stage (international scale)", "What you see in the dilated fundus"], [
["<b>No apparent retinopathy</b>", "Normal"],
["<b>Mild NPDR</b>", "A few microaneurysms only"],
["<b>Moderate NPDR</b>", "More microaneurysms, dot-and-blot haemorrhages; cotton-wool spots and hard exudates may be present"],
["<b>Severe NPDR</b> — 4-2-1 rule", "Haemorrhages and microaneurysms in <b>4</b> quadrants, OR venous beading in <b>2</b> or more quadrants, OR IRMA in <b>1</b> or more quadrant"],
["<b>Proliferative DR</b>", "New vessels on the disc (NVD) or elsewhere (NVE); vitreous or preretinal haemorrhage. High-risk: NVD over ¼–⅓ disc area, or any NVD/NVE with haemorrhage"],
["<b>Macular oedema</b>", "Thickening or hard exudates near the centre of the macula — present or absent at any stage"]])}
<p>Staging: EyeWiki (AAO) and the international scale (Wilkinson 2003).${r(4)}${r(5)} Symptoms appear late: blurred vision (macular oedema), floaters, flashes, or sudden painless loss (haemorrhage, detachment) (Merck).${r(2)}</p>
<h3>The typical patient</h3>
<p>Dorji, 52, a farmer from Tsirang with type 2 diabetes for 9 years, has an HbA1c of 10.5% and BP 160/96 mmHg. He has never had an eye examination and reads well. At his annual review, after tropicamide drops, the doctor sees scattered dot-and-blot haemorrhages in all four quadrants and a ring of hard exudates close to the left fovea. <b>Severe NPDR with left macular oedema</b>: referred to the eye department within weeks, where he receives laser and intravitreal injections; his diabetes treatment is intensified gradually and amlodipine added.</p>
` },

{ id: "ddx", title: "Look-alikes", html: `
${tbl(["Condition", "Clue"], [
["Hypertensive retinopathy", "Flame haemorrhages, AV nipping, arteriolar narrowing; disc swelling in malignant hypertension"],
["Retinal vein occlusion", "Haemorrhages in one sector or whole retina of one eye, sudden onset"],
["Anaemia / leukaemia retinopathy", "Haemorrhages with pale fundus; check full blood count"],
["HIV retinopathy", "Cotton-wool spots; CD4 count"],
["Cataract", "Blurred vision but red reflex dull; fundus may be hidden — still needs DR check"]])}
` },

{ id: "invest", title: "Tests", html: `
<ul><li>Visual acuity of each eye (with glasses or pinhole).</li><li>Dilated fundoscopy or colour fundus photography (graded).</li><li>At the eye centre: optical coherence tomography (OCT) for macular oedema; fluorescein angiography (Merck).${r(2)}</li><li>Systemic: HbA1c, BP, lipids, urine albumin and eGFR (kidney disease travels with retinopathy).</li></ul>
` },

{ id: "staging", title: "Retinopathy grading and referral tool", html: `
<p>Enter the findings for the worse eye to get the stage, urgency and next screening date.</p>
<div class="calc" data-calc="drgrade"></div>
` },

{ id: "manage", title: "Management", html: `
<h3>For everyone with diabetes</h3>
<ul><li>Reach glucose, blood pressure and lipid goals to slow retinopathy (ADA 12.1–12.2).${r(3)}</li><li>Statins reduce sight-threatening retinopathy; fenofibrate may slow progression, especially early disease (ADA text).${r(3)}</li><li>When intensifying treatment fast (e.g. insulin, GLP-1 agonists), check the retina — rapid HbA1c falls can cause early worsening (ADA).${r(3)}</li><li>Keep aspirin if indicated for the heart (ADA 12.14).</li></ul>
<h3>Referral (ADA 12.9)</h3>
${tbl(["Finding", "Action"], [
["No DR / mild NPDR, no oedema", "Re-examine in 12 months"],
["Moderate NPDR", "Refer to ophthalmology (routine–soon)"],
["Severe NPDR, macular oedema, or PDR", "Refer promptly (weeks)"],
["Vitreous haemorrhage, sudden loss, retinal detachment, neovascular glaucoma (painful red eye)", "Same-day / urgent referral"]])}
<h3>Eye treatments (ophthalmologist)</h3>
<ul><li><b>Centre-involving macular oedema with reduced vision</b>: intravitreal anti-VEGF first line (ADA 12.12); focal/grid laser or intravitreal steroid if persistent or not suitable (ADA 12.13).</li><li><b>High-risk PDR</b>: panretinal laser photocoagulation (ADA 12.10); anti-VEGF is a reasonable alternative (12.11). Laser keeps protecting the retina if follow-up is lost (Merck).${r(2)}</li><li><b>Vitrectomy</b>: non-clearing vitreous haemorrhage, tractional detachment, resistant oedema.</li><li>Vision loss: low-vision rehabilitation and education (ADA 12.15–12.16).</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Medicine", "Use", "Notes"], [
["Tropicamide 1% eye drops", "Pupil dilation for fundoscopy", "1 drop, wait 15–20 min; NEML (hospitals with ophthalmologist). Warn: blurred vision for some hours — do not drive"],
[dr("atorvastatin"), "Cardiovascular risk; reduces sight-threatening DR", "Most adults with diabetes aged 40+"],
[dr("aspirin"), "Secondary prevention", "Not stopped because of retinopathy"],
["Anti-VEGF (bevacizumab, ranibizumab, aflibercept)", "Macular oedema, PDR", "Intravitreal, by ophthalmologist; not on NEML 2025"]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "What changes"], [
["<b>Pregnancy with pre-existing diabetes</b>", "Eye exam before pregnancy and in the first trimester; may need every trimester and for 1 year postpartum (ADA 12.8). Gestational diabetes alone does not need this."],
["<b>Children / adolescents with type 1</b>", "Start screening after 5 years of diabetes (ADA adults; see child diabetes page for paediatric timing)"],
["<b>Kidney disease</b>", "Higher risk; fluid overload worsens macular oedema"],
["<b>Cataract surgery planned</b>", "Treat retinopathy/oedema first where possible — surgery can worsen oedema"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["No ophthalmologist nearby; patient cannot travel", "Dilated direct fundoscopy by a trained doctor or fundus photograph sent for reading; prioritise those with long duration, poor control, high BP"],
["Cataract hides the fundus", "Refer to eye clinic — needs both cataract and retina assessment"],
["Patient says 'my vision is fine, I don't need an eye test'", "Explain that sight-threatening disease is silent and laser works best before vision falls"],
["HbA1c 13% — start insulin now?", "Yes, intensify, but arrange an eye examination as glucose falls fast"]])}
` },

{ id: "complications", title: "Complications", html: `
<ul><li>Vitreous haemorrhage; tractional retinal detachment.</li><li>Neovascular glaucoma — painful, red, blind eye.</li><li>Permanent central vision loss from chronic oedema or ischaemia.</li><li>Laser side-effects: reduced peripheral and night vision.</li></ul>
` },

{ id: "followup", title: "Follow-up", html: `
<ul><li>Screening at least yearly; more often if retinopathy is progressing (ADA 12.5).</li><li>After referral, follow the eye team's interval (often 1–6 months).</li><li>Record stage and visual acuity in the diabetes book.</li></ul>
` },

{ id: "images", title: "Images", html: `
${fig({ title: "Non-proliferative diabetic retinopathy", src: "images/dr-background.jpg", mod: "Fundus photograph", ctx: "Diabetes screening", loc: "Posterior pole", find: "Microaneurysms, blot haemorrhages and yellow hard exudates", interp: "NPDR; exudates near the fovea mean macular oedema — refer", by: "National Eye Institute, NIH", page: "https://commons.wikimedia.org/wiki/File:Fundus_retinopathy_EDA03.JPG", lic: "Public domain" })}
${fig({ title: "Proliferative diabetic retinopathy", src: "images/dr-proliferative.jpg", mod: "Fundus photograph", ctx: "Long-standing diabetes", loc: "Disc and retina", find: "Abnormal new vessels and haemorrhage", interp: "PDR — prompt referral for laser or anti-VEGF", by: "National Eye Institute, NIH", page: "https://commons.wikimedia.org/wiki/File:Fundus_Proliferative_retinopathy_EDA01.JPG", lic: "Public domain" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Person with diabetes", [F.s("Visual acuity + dilated fundus (or photo) at diagnosis (type 2) and yearly"), F.a, F.d("Sudden loss, haemorrhage, painful red eye?"), F.a, F.b([["Yes", F.e("Same-day eye referral")], ["No", F.d("Macular oedema, moderate+ NPDR or PDR?")]]), F.a, F.b([["Yes", F.e("Refer to ophthalmology promptly")], ["No", F.ok("Control glucose, BP, lipids; re-screen in 12 months")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Relying on good vision", "Severe disease can have 6/6 vision", "Dilated exam every year"],
["Undilated fundoscopy", "Misses the periphery and new vessels", "Dilate unless contraindicated"],
["Stopping aspirin for retinopathy", "More heart attacks; no eye benefit", "Continue (ADA 12.14)"],
["Rapid glucose lowering without an eye check", "Early worsening", "Check retina when intensifying"],
["Forgetting pregnancy", "Fast progression", "Exam before and in first trimester"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "When should a person with newly diagnosed type 2 diabetes have their first eye examination?", "At diagnosis (ADA 12.4).")}
${qa("Student", "What is the 4-2-1 rule?", "Severe NPDR: haemorrhages/microaneurysms in 4 quadrants, venous beading in 2+ quadrants, or IRMA in 1+ quadrant.")}
${qa("Intern/MO", "Which findings need prompt ophthalmology referral?", "Any macular oedema, moderate or worse NPDR, or any PDR (ADA 12.9).")}
${qa("Intern/MO", "Should a patient with PDR stop aspirin?", "No — aspirin does not increase retinal haemorrhage (ADA 12.14).")}
${qa("Specialist", "First-line treatment for centre-involving DME with reduced vision?", "Intravitreal anti-VEGF (ADA 12.12).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ministry of Health, Bhutan. Diabetes management chart (annual evaluation: diabetic foot, fundoscopy, proteinuria and renal function).</li>
<li id="ref-2">Mehta S. Diabetic retinopathy. Merck Manual Professional Version; Jun 2026. <a href="https://www.merckmanuals.com/professional/eye-disorders/retinal-disorders/diabetic-retinopathy" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">American Diabetes Association Professional Practice Committee. 12. Retinopathy, neuropathy, and foot care: Standards of Care in Diabetes—2026. Diabetes Care 2026;49(Suppl 1):S261–S276. <a href="https://doi.org/10.2337/dc26-S012" target="_blank" rel="noopener">doi:10.2337/dc26-S012</a></li>
<li id="ref-4">American Academy of Ophthalmology. EyeWiki: Diabetic retinopathy (updated Aug 2026). <a href="https://eyewiki.org/Diabetic_Retinopathy" target="_blank" rel="noopener">eyewiki.org</a></li>
<li id="ref-5">Wilkinson CP, Ferris FL, Klein RE, et al. Proposed international clinical diabetic retinopathy and diabetic macular edema disease severity scales. Ophthalmology 2003;110(9):1677–1682. <a href="https://doi.org/10.1016/S0161-6420(03)00475-5" target="_blank" rel="noopener">doi:10.1016/S0161-6420(03)00475-5</a></li>
<li id="ref-6">Ministry of Health, Bhutan. National Essential Medicines List 2025 — 20. Ophthalmological preparations.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Screening timing (type 2 at diagnosis, type 1 at 5 years, yearly)", "<span class='pass'>Two sources</span>", "ADA 2026 and Merck 2026"],
["Referral thresholds", "<span class='pass'>Read directly</span>", "ADA 12.9"],
["Staging, 4-2-1 rule, PDR high-risk features", "<span class='pass'>Read directly</span>", "EyeWiki (AAO); five-stage scale confirmed in Wilkinson 2003 abstract"],
["Bhutan annual fundoscopy; NEML eye drugs", "<span class='pass'>Read directly</span>", "Bhutan chart; NEML 2025"],
["Tropicamide wait time (15–20 min)", "<span class='unv'>Not read</span>", "Common practice"],
["Calculator", "<span class='pass'>Tested</span>", "drgrade"]], "qc")}` }
]
});
