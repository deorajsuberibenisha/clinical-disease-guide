/* Acute renal infarction — NEW (batch N-174, 22 Dec 2026). Related: af-adult, stones-adult, aki-adult, renal-vein-thrombosis, endocarditis-adult, antiphospholipid-syndrome, vasculitis-adult, mesenteric-ischaemia, renal-artery-stenosis, uti-adult. Sources (search summaries): Renal infarction reviews (PMC8544645, PMC10923261, PMC11633822; StatPearls 35881744): consider with sudden flank/abdominal pain, reduced renal function, raised LDH, haematuria/proteinuria without urolithiasis; AF the main risk factor; CT with IV contrast diagnostic (83/94 confirmed by CT in one series); treatments — intravascular or systemic thrombolysis, anticoagulation, antiplatelets; early diagnosis allows revascularisation; many AF patients subtherapeutic. Case reports: LDH ~5× normal, also raised in haemolysis/MI/mesenteric ischaemia; LDH high in 90.5%. Wedge-shaped defects, cortical rim sign, time window, DOAC choice, thrombophilia screen, renal artery dissection recalled, marked. Calculator: richeck. */
registerPage({
id: "renal-infarction",
title: "Acute renal infarction",
subtitle: "Acute renal infarction is an uncommon cause of sudden flank or abdominal pain, and it is often misdiagnosed as renal colic or pyelonephritis. Most cases are embolic, usually from atrial fibrillation, with others from dissection, thrombophilia or vasculitis. Suspect it when LDH is very high, there is haematuria, and kidney function is falling with no stone on imaging. Confirm on contrast CT. Treat early with anticoagulation, and consider endovascular therapy, to save kidney function.",
age: "Adults", specs: ["neph","medicine","emerg"],
keywords: ["renal infarction","kidney infarct","renal artery embolism","renal artery thrombosis","flank pain atrial fibrillation","LDH flank pain","wedge-shaped perfusion defect","renal artery dissection","cortical rim sign"],
related: ["af-adult","stones-adult","aki-adult","renal-vein-thrombosis","endocarditis-adult","antiphospholipid-syndrome","vasculitis-adult","mesenteric-ischaemia","renal-artery-stenosis","uti-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Think of it with flank pain + high LDH + haematuria and no stone;${r(1)} AF is the main risk factor;${r(2)} contrast CT diagnoses; anticoagulate early.${r(1,3)}</p>
<div class="glance">
<div><h4>Pain</h4><p>Sudden flank.</p></div>
<div><h4>LDH</h4><p>Markedly high.</p></div>
<div><h4>Cause</h4><p>AF embolism.</p></div>
<div><h4>CT</h4><p>Wedge defects.</p></div>
<div><h4>Treat</h4><p>Anticoagulate.</p></div>
<div><h4>Early</h4><p>Revascularise.</p></div>
</div>
${box("bt", "Bhutan note", `<p>CT with contrast is at JDWNRH and regional referral hospitals; in AF patients with flank pain and no stone on ultrasound, ask for contrast CT rather than non-contrast KUB ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Probably underdiagnosed; delays are common because it mimics stones and infection.${r(1)}</p>
` },

{ id: "patho", title: "Causes", html: `
<ul><li>Cardioembolic: AF (commonest), endocarditis, LV thrombus, valve disease.${r(2)}</li><li>Renal artery thrombosis/dissection: atherosclerosis, fibromuscular dysplasia, trauma.</li><li>Hypercoagulable: antiphospholipid syndrome, cancer; vasculitis (PAN); cocaine.</li></ul>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Thrombolysis vs anticoagulation alone lacks comparative trials.${r(1)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Constant flank/abdominal pain, nausea, fever, haematuria, new hypertension, AKI (especially bilateral or single kidney).</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Renal colic, pyelonephritis, renal vein thrombosis, mesenteric ischaemia, aortic dissection, biliary disease.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>LDH (very high), creatinine, urinalysis (haematuria), WBC, CRP.${r(3)}</li><li>Contrast CT (wedge-shaped perfusion defects, cortical rim sign) or CT angiography.${r(1)}</li><li>ECG/Holter for AF, echo (thrombus, endocarditis), thrombophilia/APS screen if no source.</li></ul>
` },

{ id: "staging", title: "Renal infarction checker", html: `
<p>Tick features: the tool estimates likelihood and next steps.</p>
<div class="calc" data-calc="richeck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Anticoagulation (heparin then warfarin/DOAC), long-term if AF/thrombophilia.${r(1)}</li><li>Endovascular thrombectomy/catheter thrombolysis if early and large territory or single kidney ${LB.exp()}.</li><li>Analgesia, BP control, monitor renal function.</li><li>Dissection: antiplatelet/anticoagulation, stenting in selected cases.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("heparin_ufh")}; ${dr("enoxaparin")}; ${dr("apixaban")} or ${dr("warfarin")}; ${dr("morphine")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Single kidney/bilateral infarcts: urgent revascularisation.</li><li>Young patients: dissection, FMD, APS, cocaine.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["AF off anticoagulation, flank pain, LDH 1200, no stone", "Contrast CT — renal infarction; anticoagulate"],["Single kidney, anuria, infarct on CT", "Emergency endovascular therapy"],["Young woman, no AF, infarct", "APS, dissection, FMD screen"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>CKD, hypertension (renin-mediated), recurrent emboli (stroke).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Renal function, BP, anticoagulation adherence.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Flank pain, no stone", [F.s("LDH, urinalysis, ECG"), F.a, F.d("High LDH ± AF/haematuria?"), F.b([["Yes", F.e("Contrast CT — if infarct: anticoagulate, consider revascularisation")], ["No", F.e("Other causes (infection, RVT)")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelling as renal colic", "Lost kidney", "No stone → think infarct"],["Non-contrast CT only", "Missed infarct", "Contrast CT"],["No source search", "Recurrent emboli", "ECG, echo"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest cause?", "Cardioembolism from atrial fibrillation.")}
${qa("Intern/MO", "Lab clue?", "Markedly raised LDH.")}
${qa("Specialist", "CT sign?", "Wedge-shaped perfusion defect (cortical rim sign).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Renal infarction review (PMC8544645) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8544645" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">StatPearls. Renal infarction (via search summary). <a href="https://www.statpearls.com/articlelibrary/viewarticle/143520" target="_blank" rel="noopener">StatPearls</a></li>
<li id="ref-3">Renal infarction case series and LDH (PMC10923261) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10923261/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Clues, AF, CT, treatment options", "<span class='warn'>Search summary</span>", "PMC/StatPearls"],["CT signs, revascularisation window", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "richeck"]], "qc")}
` }
]
});
