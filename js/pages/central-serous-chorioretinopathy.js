/* Central serous chorioretinopathy (CSCR) — NEW (batch N-177, 22 Dec 2026). Related: macular-degeneration, sudden-vision-loss, long-term-steroid-therapy, anxiety-adult, osa-adult, diabetic-retinopathy, retinal-detachment, low-vision. Sources (search summaries): Reviews (PMC9843567; Eye Vis 2023 s40662-023-00349-y; Eye 2020 s41433-019-0568-y; PMC7597965; PMC7443246; Chatziralli Int J Retin Vitr 2018; PubMed 20930852; Leiden 2024 update): corticosteroids (oral, nasal, topical, IV, intravitreal) linked to onset, worsening, relapse; young men, type A, stress; most resolve spontaneously but some have lasting impairment; half-dose PDT has the strongest RCT evidence; PDT superior/safer than argon laser, micropulse laser alternative; eplerenone — two small RCTs positive (later large trials VICI/SPECTRA negative, recalled); stop steroids. OCT/FA features, pregnancy, Cushing, OSA, PDE5 inhibitors, 3–4 month observation window, chronic &gt; 6 months recalled, marked. Calculator: cscrcheck. */
registerPage({
id: "central-serous-chorioretinopathy",
title: "Central serous chorioretinopathy (CSCR)",
subtitle: "In central serous chorioretinopathy, fluid collects under the macula, causing blurred or dim central vision, distortion and a grey central spot. It typically affects one eye of a man aged 30–50. Corticosteroids in any form are the main modifiable risk factor, along with stress and a type A personality. Most acute cases resolve within 3–4 months. Stop steroids where possible. Half-dose photodynamic therapy has the best evidence for persistent or chronic cases, while mineralocorticoid antagonists have not proven effective.",
age: "Adults 30–50 years, men 6:1", specs: ["eye"],
keywords: ["central serous chorioretinopathy","central serous retinopathy","CSCR","CSC","subretinal fluid","steroid-induced maculopathy","blurred central vision young man","metamorphopsia","photodynamic therapy half-dose","eplerenone CSC","pachychoroid"],
related: ["macular-degeneration","sudden-vision-loss","long-term-steroid-therapy","anxiety-adult","osa-adult","diabetic-retinopathy","retinal-detachment"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Steroids in any form are the main risk factor;${r(1,2)} most acute cases resolve spontaneously;${r(3)} half-dose PDT has the strongest trial evidence.${r(3)}</p>
<div class="glance">
<div><h4>Who</h4><p>Men 30–50.</p></div>
<div><h4>Symptom</h4><p>Blur, distortion.</p></div>
<div><h4>Risk</h4><p>Steroids, stress.</p></div>
<div><h4>Test</h4><p>OCT.</p></div>
<div><h4>Course</h4><p>Self-limiting.</p></div>
<div><h4>Chronic</h4><p>Half-dose PDT.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Ask every patient with CSCR about steroid creams, inhalers, nasal sprays, injections and traditional or over-the-counter medicines that may contain steroids ${LB.loc()}. OCT is available at JDWNRH; PDT requires referral ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Fourth commonest non-surgical retinopathy; part of the pachychoroid spectrum ${LB.exp()}.</p>
` },

{ id: "patho", title: "Risk factors", html: `
<ul><li>Exogenous corticosteroids (all routes), Cushing syndrome.${r(2)}</li><li>Male sex, type A personality, psychological stress.${r(1)}</li><li>Pregnancy, OSA, sympathomimetics, PDE5 inhibitors, H. pylori (debated) ${LB.exp()}.</li></ul>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Eplerenone: small early RCTs positive, larger trials negative; laser choice varies.${r(3,4)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Unilateral blurred or dim central vision, micropsia, metamorphopsia, reduced colour saturation, relative central scotoma; visual acuity often mildly reduced; hyperopic shift.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Neovascular AMD (in older), polypoidal choroidal vasculopathy, Vogt–Koyanagi–Harada, optic disc pit, choroidal tumour, macular oedema.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>OCT: serous neurosensory detachment, thick choroid.</li><li>Fluorescein angiography (smokestack/inkblot leak), ICG for chronic/PDT planning ${LB.exp()}.</li><li>Amsler grid monitoring.</li></ul>
` },

{ id: "staging", title: "CSCR tool", html: `
<p>Enter duration and tick features: the tool suggests management.</p>
<div class="calc" data-calc="cscrcheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Stop or reduce corticosteroids where safe (with prescriber).${r(2)}</li><li>Acute: observe 3–4 months; stress reduction ${LB.exp()}.</li><li>Persistent (&gt; 3–4 months), recurrent or chronic: half-dose verteporfin PDT; micropulse or focal laser for extrafoveal leaks.${r(3,4)}</li><li>Secondary CNV: anti-VEGF.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>Verteporfin (specialist, plain text); avoid steroids.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: usually resolves after delivery; observe.</li><li>Patients needing steroids (transplant, autoimmune): lowest dose, discuss alternatives.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["35-year-old man using steroid nasal spray, blurred vision", "OCT; stop spray; observe"],["Fluid persisting 5 months", "Refer for half-dose PDT"],["60-year-old with subretinal fluid", "Exclude neovascular AMD/PCV"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Chronic RPE atrophy, permanent visual loss, choroidal neovascularisation; recurrence in up to 50% ${LB.exp()}.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>OCT every 4–8 weeks until resolution; advise prompt return with recurrence.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Unilateral central blur, young adult", [F.s("OCT: subretinal fluid?"), F.a, F.d("Fluid &gt; 3–4 months or recurrent?"), F.b([["Yes", F.e("Half-dose PDT / laser")], ["No", F.e("Stop steroids, observe")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Missing hidden steroid use", "Persistence", "Ask about all routes"],["Treating with steroids for 'inflammation'", "Worsens", "Avoid"],["Assuming CSCR in older patient", "Missed AMD", "Imaging"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Main drug risk factor?", "Corticosteroids.")}
${qa("Intern/MO", "Key imaging?", "OCT showing subretinal fluid.")}
${qa("Specialist", "Best-evidence treatment for chronic CSCR?", "Half-dose photodynamic therapy.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Central serous chorioretinopathy review (PMC9843567) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9843567" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">CSC: risk factors and steroids. Eye Vis 2023 (via search summary). <a href="https://link.springer.com/content/pdf/10.1186/s40662-023-00349-y.pdf" target="_blank" rel="noopener">Eye Vis</a></li>
<li id="ref-3">van Rijssen TJ, et al. CSC: treatment review. Eye 2020 (via search summary). <a href="https://www.nature.com/articles/s41433-019-0568-y.pdf" target="_blank" rel="noopener">Eye</a></li>
<li id="ref-4">Chatziralli I, et al. Eplerenone in CSC. Int J Retin Vitr 2018 (via search summary). <a href="https://dx.doi.org/10.1186/s40942-018-0137-8" target="_blank" rel="noopener">IJRV</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Steroid risk, natural history, PDT, eplerenone RCTs", "<span class='warn'>Search summary</span>", "Eye/PMC"],["Imaging, risk list, observation window, VICI", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "cscrcheck"]], "qc")}
` }
]
});
