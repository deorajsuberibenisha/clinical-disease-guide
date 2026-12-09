/* Renal artery stenosis / renovascular hypertension. NEW disease (batch N-87, 9 Dec 2026). Related: htn-adult, endocrine-htn.
   Sources read: Bhutan STG 2024 (no section). NEML 2025: amlodipine, losartan, enalapril, atorvastatin, aspirin.
   Merck Manual Professional, Renovascular hypertension (Dec 2025: ~80% atherosclerosis, ~20% fibromuscular dysplasia; clues —
   abrupt onset or worsening hypertension, diastolic hypertension, SBP > 180 mmHg, resistant hypertension, kidney size asymmetry
   > 1 cm, flash pulmonary oedema; abdominal bruit in ~50% of FMD; imaging — duplex ultrasound (85–90% sensitive), CT angiography
   (~95%), MR angiography; treatment — medical (ACE inhibitor/ARB, statin, antiplatelet); FMD — angioplasty, cure ~90%; CORAL trial —
   stenting atherosclerotic RAS added no benefit to medical therapy). Merck Renal artery stenosis and occlusion (Sept 2025: hypertension
   onset < 30 or > 50 years; creatinine rise ≥ 50% after ACE inhibitor/ARB suggests bilateral RAS; revascularisation for selected
   patients; surgery cures or improves hypertension in 60–70%). */
registerPage({
id: "renal-artery-stenosis",
title: "Renal Artery Stenosis (Renovascular Hypertension)",
subtitle: "Narrowing of the artery to a kidney raises blood pressure and can damage the kidney. In older people it is cholesterol plaque (atherosclerosis); in young women it is usually fibromuscular dysplasia. Suspect it when blood pressure becomes high suddenly, is very hard to control, or kidney function drops after starting an ACE inhibitor. Older patients are treated with medicines; young people with fibromuscular dysplasia are often cured by balloon angioplasty.",
age: "Adults (FMD: young women; atherosclerosis: over 50)", specs: ["neph", "cardio", "medicine"],
keywords: ["renal artery stenosis", "renovascular hypertension", "fibromuscular dysplasia", "FMD", "resistant hypertension", "flash pulmonary oedema", "creatinine rise ACE inhibitor", "renal bruit", "renal angioplasty", "CORAL trial", "string of beads"],
related: ["htn-adult", "endocrine-htn", "ckd-adult", "aki-adult", "hf-adult"],
updated: "9 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Suspect renovascular hypertension when blood pressure is abrupt in onset, resistant, over 180 systolic, starts before 30 or after 50, comes with flash pulmonary oedema, or creatinine rises ≥ 50% after an ACE inhibitor/ARB (Merck).${r(1)}${r(2)} Atherosclerotic stenosis: medical therapy (stenting added no benefit in CORAL); FMD: angioplasty cures ~90% (Merck).</p>
<div class="glance">
<div><h4>Causes</h4><p>Atherosclerosis 80%, FMD 20% (Merck).</p></div>
<div><h4>Clues</h4><p>Abrupt, resistant BP; flash oedema (Merck).</p></div>
<div><h4>ACEi</h4><p>Creatinine ↑ ≥ 50% → think bilateral RAS (Merck).</p></div>
<div><h4>Scan</h4><p>Duplex, CTA, MRA (Merck).</p></div>
<div><h4>Atherosclerotic</h4><p>Medical treatment (Merck).</p></div>
<div><h4>FMD</h4><p>Angioplasty — cure ~90% (Merck).</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section. Renal Doppler ultrasound is available at referral hospitals; CT angiography and angioplasty may need referral abroad. NEML has amlodipine, losartan, enalapril, atorvastatin and aspirin — enough for medical therapy. Recheck creatinine after starting an ACE inhibitor or ARB — a rise of 50% or more suggests bilateral stenosis (Merck).</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Type", "Who", "Source"], [
["Atherosclerotic (~80%)", "Older, vascular risk factors", "Merck"],
["Fibromuscular dysplasia (~20%)", "Younger, often women", "Merck"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Renovascular hypertension", [F.s("Renal artery narrowed"), F.a, F.e("Kidney underperfused → renin release"), F.a, F.e("Hypertension, kidney damage")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck", "This guide"], [
["Stenting atherosclerotic RAS", "CORAL: no added benefit; revascularise selected patients", "Medical first; specialist for flash oedema or rapid decline"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Clue", "Source"], [
["Abrupt onset or worsening hypertension", "Merck"],
["Onset &lt; 30 or &gt; 50 years", "Merck"],
["SBP &gt; 180, resistant hypertension", "Merck"],
["Flash pulmonary oedema", "Merck"],
["Kidney size difference &gt; 1 cm", "Merck"],
["Abdominal bruit (~50% of FMD)", "Merck"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Primary aldosteronism", "Low potassium (see endocrine hypertension)"],
["Phaeochromocytoma", "Episodes of headache, sweating"],
["Non-adherence", "Common cause of 'resistant' hypertension"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Sensitivity (Merck)"], [
["Duplex ultrasound", "85–90%"],
["CT angiography", "~95%"],
["MR angiography", "Alternative"],
["Creatinine before and after ACEi/ARB", "Rise ≥ 50% suggests bilateral RAS"]])}
` },

{ id: "staging", title: "Renovascular clue counter", html: `
<p>Tick the clinical clues; the tool estimates suspicion and next step (Merck).</p>
<div class="calc" data-calc="rasclue"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Atherosclerotic</b>: blood pressure control (e.g. ${dr("amlodipine")}, ${dr("losartan")} with creatinine monitoring), ${dr("atorvastatin")}, ${dr("aspirin")}, stop smoking (Merck).${r(1)}</li>
<li>Stenting added no benefit to medical therapy in CORAL (Merck); revascularisation for selected patients (Merck).${r(2)}</li>
<li><b>FMD</b>: angioplasty — cure ~90% (Merck).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use", "Notes"], [
[dr("losartan") + " / " + dr("enalapril"), "BP", "Recheck creatinine after starting (Merck)"],
[dr("amlodipine"), "BP", "NEML"],
[dr("atorvastatin"), "Atherosclerosis", "NEML"],
[dr("aspirin"), "Antiplatelet", "NEML"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Young women with hypertension", "Think FMD (Merck)"],
["Older with vascular disease", "Atherosclerotic RAS"],
["Single functioning kidney", "ACEi/ARB can cause AKI"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["28-year-old woman, new BP 170/110, bruit", "Duplex/CTA — FMD; angioplasty"],
["68-year-old smoker, creatinine up 60% after enalapril", "Stop ACEi, imaging; medical therapy"],
["Recurrent flash pulmonary oedema", "Specialist — consider revascularisation"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Chronic kidney disease", "Merck"],
["Flash pulmonary oedema", "Merck"],
["AKI with ACEi/ARB", "Merck"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>BP, creatinine and potassium regularly; duplex surveillance after angioplasty.</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Fibromuscular dysplasia — 'string of beads'", src: "images/fmd-renal-angio.jpg", mod: "Renal angiogram", ctx: "35-year-old woman with unexplained hypertension", loc: "Lower left (accessory) renal artery", find: "Alternating narrowing and dilatation (arrows) with a small saccular aneurysm (arrowhead)", interp: "Beaded appearance is typical of FMD, which responds well to angioplasty (Merck)", by: "Zeina AR, Vladimir W, Barmeir E", page: "https://commons.wikimedia.org/wiki/File:Renal_artery_angiography_in_a_patient_with_fibromuscular_dysplasia_(1).jpg", lic: "CC BY 2.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Suspicious hypertension", [F.e("Duplex / CTA"), F.a, F.d("Stenosis type?"), F.a, F.b([["FMD", F.ok("Angioplasty")], ["Atherosclerotic", F.e("Medical therapy; selected revascularisation")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Not rechecking creatinine after ACEi", "AKI missed", "Recheck creatinine"],
["Stenting every atherosclerotic lesion", "No benefit (CORAL)", "Medical first"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Two main causes?", "Atherosclerosis (~80%) and FMD (~20%) (Merck).")}
${qa("Intern/MO", "Creatinine rise after ACEi that suggests bilateral RAS?", "≥ 50% (Merck).")}
${qa("Specialist", "CORAL trial result?", "Stenting added no benefit to medical therapy (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Renovascular hypertension. Dec 2025. <a href="https://www.merckmanuals.com/professional/cardiovascular-disorders/hypertension/renovascular-hypertension" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional. Renal artery stenosis and occlusion. Sept 2025. <a href="https://www.merckmanuals.com/professional/genitourinary-disorders/renovascular-disorders/renal-artery-stenosis-and-occlusion" target="_blank" rel="noopener">merckmanuals.com</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section; NEML drugs"],
["Merck (2 pages)", "<span class='pass'>Read directly</span>", "2025"],
["Independent second source", "<span class='unv'>1 source</span>", "Merck only"],
["Calculator", "<span class='pass'>Tested</span>", "rasclue"]], "qc")}` }
]
});
