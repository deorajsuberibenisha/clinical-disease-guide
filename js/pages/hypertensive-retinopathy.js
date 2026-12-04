/* Hypertensive retinopathy. NEW page (batch N-20, 4 Dec 2026, session local_93502731).
   Sources read directly 4 Dec 2026: Merck Manual Professional, Hypertensive Retinopathy (last updated Jun 2026): acute rise → reversible vasoconstriction;
   crisis → optic disc oedema; prolonged → exudative changes from endothelial damage; AV nicking/wall thickening need years; smoking compounds; risk factor
   for retinal artery/vein occlusion and diabetic retinopathy; HTN + DM greatly increases risk of vision loss; high risk of other end-organ damage; symptoms
   late (blur, field defects); early arteriolar narrowing (lower artery:vein ratio); chronic: permanent narrowing, AV nicking (predisposes to branch vein
   occlusion), copper → silver wiring, occlusion; severe/malignant: flame haemorrhages, cotton-wool spots, hard exudates (macular star), disc oedema =
   hypertensive crisis; diagnosis history + funduscopy (OCT); treatment = BP control, other risks; laser or intravitreal steroid/anti-VEGF if vision loss.
   Bhutan STG 2024 hypertension: hypertensive retinopathy listed as end-organ damage; fundoscopy among investigations. Wong–Mitchell grade names = LB.exp. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "hypertensive-retinopathy",
title: "Hypertensive Retinopathy",
subtitle: "The fundus shows what high blood pressure is doing to small vessels everywhere: look in every hypertensive patient, and treat disc swelling with haemorrhages as a hypertensive emergency",
age: "Adult", specs: ["eye", "cardio", "medicine"],
keywords: ["hypertensive retinopathy", "fundoscopy", "AV nicking", "copper wiring", "silver wiring", "cotton wool spots", "flame haemorrhages", "hard exudates", "macular star", "papilloedema", "malignant hypertension", "hypertensive emergency", "retinal vein occlusion"],
related: ["htn-adult", "diabetic-retinopathy", "sudden-vision-loss", "stroke-adult", "ckd-adult", "preeclampsia-preg"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Most patients have no eye symptoms until late. The value of looking is twofold. Chronic changes tell you about long-standing damage. Haemorrhages, cotton-wool spots and a swollen disc tell you the pressure is an emergency today.</p>
<div class="glance">
<div><h4>Chronic signs</h4><p>Arteriolar narrowing, AV nicking, copper or silver wiring ${r(1)}.</p></div>
<div><h4>Severe signs</h4><p>Flame haemorrhages, cotton-wool spots, hard exudates (macular star), disc oedema ${r(1)}.</p></div>
<div><h4>Meaning</h4><p>Disc oedema = hypertensive crisis; look for heart, kidney and brain damage ${r(1)} (${P("htn-adult", "hypertension")}).</p></div>
<div><h4>Treat</h4><p>Control blood pressure; laser or intravitreal therapy if vision is lost ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>STG 2024 lists hypertensive retinopathy among signs of end-organ damage and fundoscopy among investigations for every hypertensive patient. Use a direct ophthalmoscope at least; refer to the eye unit for dilated examination when vision is affected. ${LB.bt()}</p>`)}
` },
{ id: "overview", title: "The disease in brief", html: `${tbl(["Feature", "Detail"], [["What", "Retinal vascular damage from hypertension " + r(1)], ["Speed", "Acute rise: reversible spasm; years of high BP: wall thickening and AV nicking " + r(1)], ["Worse with", "Smoking; diabetes greatly raises the risk of vision loss " + r(1)], ["Linked eye disease", "Retinal artery and vein occlusion, diabetic retinopathy " + r(1)]])}` },
{ id: "patho", title: "How the damage develops", html: `${F.chart("High blood pressure", [F.s("Arteriolar spasm (reversible)"), F.a, F.s("Wall thickening: copper → silver wiring, AV nicking"), F.a, F.d("Very high BP / malignant hypertension"), F.a, F.e("Endothelial necrosis: haemorrhages, cotton-wool spots, exudates, disc oedema")])}<p>AV nicking is a major predisposing factor for branch retinal vein occlusion ${r(1)}.</p>` },
{ id: "conflicts", title: "Grading systems", html: `${tbl(["Merck description", "Common grade name", "Action"], [["Arteriolar narrowing, AV nicking, wall changes", "Mild " + LB.exp("Wong–Mitchell"), "Routine BP control; cardiovascular risk"], ["Flame haemorrhages, cotton-wool spots, hard exudates", "Moderate " + LB.exp("Wong–Mitchell"), "Tighten control; check kidneys, heart"], ["Above + optic disc oedema", "Malignant", "Hypertensive emergency " + r(1)]])}<p>Merck describes the signs without numbered grades; the older Keith–Wagener–Barker grades I–IV map loosely onto the same signs ${LB.exp()}.</p>` },
{ id: "presentation", title: "Clinical features", html: `<ul><li>Usually none until late; then blurred vision or field defects ${r(1)}.</li><li>Sudden loss: think vein or artery occlusion (${P("sudden-vision-loss", "sudden vision loss")}).</li></ul>
<h3>The typical patient</h3><p>A 52-year-old driver in Phuentsholing has a headache and BP 230/140. Fundoscopy shows flame haemorrhages, cotton-wool spots and blurred disc margins. This is a hypertensive emergency. Admit, lower the pressure in a controlled way (see the hypertension page), and check urine, creatinine and ECG ${r(1)}.</p>` },
{ id: "ddx", title: "Differential diagnosis", html: `${tbl(["Finding", "Also think of"], [["Haemorrhages and exudates", P("diabetic-retinopathy", "Diabetic retinopathy") + " (often coexists)"], ["Disc swelling", "Raised intracranial pressure, optic neuritis — check BP first"], ["Haemorrhages in one quadrant", "Branch retinal vein occlusion"], ["Pregnancy with high BP", P("preeclampsia-preg", "Pre-eclampsia")]])}` },
{ id: "invest", title: "Investigations", html: `<ul><li>Fundoscopy (dilated if possible) ${r(1, 2)}.</li><li>Optical coherence tomography where available ${r(1)}.</li><li>End organs: creatinine, urine protein, ECG, glucose ${r(2)}.</li></ul>` },
{ id: "staging", title: "Fundus findings → action", html: `<div class="calc" data-calc="htretina"></div>` },
{ id: "manage", title: "Management", html: `<ul><li>Control blood pressure — the main treatment ${r(1)}; Bhutan first line ARB (losartan) or ACE inhibitor (enalapril) per STG ${r(2)} (${P("htn-adult", "hypertension")}).</li><li>Stop smoking; control diabetes and lipids ${r(1)}.</li><li>Vision loss from retinal oedema: laser, or intravitreal steroid or anti-VEGF (ranibizumab, bevacizumab) by the eye team ${r(1)}.</li><li>Disc oedema with severe BP: manage as hypertensive emergency ${r(1)}.</li></ul>` },
{ id: "drugs", title: "Medicines", html: `<ul><li><a href="#/fdb/losartan">Losartan</a>, <a href="#/fdb/enalapril">enalapril</a> (STG first line).</li><li>Intravitreal anti-VEGF: specialist use only.</li></ul>` },
{ id: "populations", title: "Special groups", html: `<ul><li><b>Diabetes</b>: combined risk of vision loss is much higher — annual eye screening ${r(1)}.</li><li><b>Pregnancy</b>: retinal changes with severe pre-eclampsia ${LB.exp()}.</li><li><b>Children</b>: retinopathy with hypertension suggests long-standing or secondary disease — see paediatric hypertension ${LB.exp()}.</li></ul>` },
{ id: "scenarios", title: "Clinical scenarios", html: `${tbl(["Scenario", "Action"], [["AV nicking in a newly found hypertensive", "Long-standing disease: full cardiovascular risk work-up"], ["Macular star + disc swelling, BP 220/130", "Hypertensive emergency"], ["Known HTN, sudden blur one eye, haemorrhages in one quadrant", "Branch vein occlusion — eye referral"]])}` },
{ id: "complications", title: "Complications", html: `<ul><li>Retinal vein or artery occlusion ${r(1)}.</li><li>Macular oedema, optic neuropathy, permanent vision loss.</li><li>Marker of stroke, heart and kidney damage ${r(1)}.</li></ul>` },
{ id: "followup", title: "Follow-up", html: `<ul><li>Fundoscopy at diagnosis and periodically in hypertension ${r(2)}.</li><li>After a crisis, signs resolve slowly as BP is controlled ${LB.exp()}.</li></ul>` },
{ id: "images", title: "Images", html: `` },
{ id: "flows", title: "Flowchart", html: `${F.chart("Hypertensive patient", [F.s("Fundoscopy"), F.a, F.d("Disc oedema, haemorrhages or cotton-wool spots?"), F.a, F.b([["Yes", F.e("Severe/malignant — urgent BP control, end-organ check")], ["No", F.ok("Chronic changes: routine control and risk reduction")]])])}` },
{ id: "pearls", title: "Pearls", html: `${tbl(["Mistake", "Better"], [["Skipping fundoscopy", "Look in every hypertensive"], ["Dropping BP very fast for disc oedema", "Controlled reduction per emergency protocol"], ["Treating the eye alone", "The eye is a window on the heart, kidneys and brain"]])}` },
{ id: "qbank", title: "Question bank", html: `${qa("Intern/MO", "Which fundus sign means hypertensive crisis?", "Optic disc oedema.")}${qa("Intern/MO", "What does AV nicking predispose to?", "Branch retinal vein occlusion.")}${qa("Specialist", "Treatment for macular oedema from hypertension?", "BP control; laser or intravitreal steroid or anti-VEGF.")}` },
{ id: "refs", title: "References", html: `<ol>
<li id="ref-1">Merck Manual Professional Version. Hypertensive Retinopathy, last updated Jun 2026. <a href="https://www.merckmanuals.com/professional/eye-disorders/retinal-disorders/hypertensive-retinopathy" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024, Hypertension.</li>
</ol>` },
{ id: "qc", title: "Quality check", html: `${tbl(["Check", "Result", "Note"], [["Signs and treatment", "<span class='pass'>Checked</span>", "Merck Jun 2026"], ["Bhutan", "<span class='pass'>Checked</span>", "STG hypertension"], ["Grade names", "Expert guidance", "Marked"]], "qc")}` }
]
});
})();
