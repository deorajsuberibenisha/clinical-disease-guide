/* Macular hole and epiretinal membrane — NEW (batch N-177, 22 Dec 2026). Related: macular-degeneration, retinal-detachment, diabetic-retinopathy, cataract, sudden-vision-loss, low-vision, retinal-vein-occlusion. Sources (search summaries): RCOphth Macular Holes Guidelines Jan 2025: closure after vitrectomy for idiopathic FTMH ~80–90% depending on factors. Goldberg/Eyewiki (AAO): OCT separates FTMH, lamellar holes and ERM ± vitreomacular adhesion; supplements Gass staging (stage 1 impending); pseudoholes/lamellar holes as mimics. Reviews (PMC8995173, PMC4716759, PMC4208342, PMC3797995): success from 58% to &gt; 90%; ILM peeling improves closure incl. &gt; 400 µm holes. PubMed 31104985: epiretinal proliferation lowers closure; ILM peeling helps. 2024 lamellar hole series (PMC10924591). IVMTS size categories (small ≤ 250, medium 250–400, large &gt; 400 µm), posturing, cataract after vitrectomy, ERM secondary causes, surgery thresholds, inverted flap for large holes, ocriplasmin recalled, marked. Calculator: mhcheck. */
registerPage({
id: "macular-hole-epiretinal-membrane",
title: "Macular hole and epiretinal membrane",
subtitle: "Macular holes and epiretinal membranes are common vitreoretinal interface disorders of older adults. They cause central blur and metamorphopsia (straight lines appearing wavy), often noticed when the other eye is covered. OCT confirms and grades both. Full-thickness macular holes are repaired by vitrectomy with internal limiting membrane peel and gas tamponade, closing 80–90% of holes, with better results when repaired early. Epiretinal membranes are observed if mild, with surgery if vision or distortion becomes troublesome.",
age: "Adults over 60, women more often (macular hole)", specs: ["eye"],
keywords: ["macular hole","full-thickness macular hole","FTMH","epiretinal membrane","macular pucker","cellophane maculopathy","vitreomacular traction","metamorphopsia","Amsler grid","vitrectomy ILM peel","lamellar hole","Watzke-Allen"],
related: ["macular-degeneration","retinal-detachment","diabetic-retinopathy","cataract","sudden-vision-loss","retinal-vein-occlusion"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">OCT distinguishes FTMH, lamellar hole and ERM;${r(2)} vitrectomy closes 80–90% of idiopathic FTMH;${r(1)} ILM peel improves closure.${r(3)}</p>
<div class="glance">
<div><h4>Symptom</h4><p>Distortion.</p></div>
<div><h4>Test</h4><p>Amsler, OCT.</p></div>
<div><h4>Hole</h4><p>Surgery early.</p></div>
<div><h4>ERM</h4><p>Observe if mild.</p></div>
<div><h4>Surgery</h4><p>Vitrectomy + peel.</p></div>
<div><h4>After</h4><p>Cataract common.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Teach older patients to check each eye with an Amsler grid or door frame; new distortion needs OCT at JDWNRH ${LB.loc()}. Vitreoretinal surgery is available at JDWNRH or by referral; posturing after gas requires family support ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Driven by abnormal posterior vitreous detachment and traction at the fovea ${LB.exp()}.</p>
` },

{ id: "patho", title: "Classification (OCT)", html: `
${tbl(["Condition", "Features"], [["Vitreomacular traction", "Vitreous attached at fovea, distorting it"],["Full-thickness macular hole", "Small ≤ 250 µm, medium 250–400, large &gt; 400"],["Lamellar hole / pseudohole", "Partial-thickness defect; often with ERM"],["Epiretinal membrane", "Hyper-reflective layer on retina, wrinkling"]])}
<p>${r(2)}${LB.exp()}</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Timing of ERM surgery and posturing duration vary.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Central blur, metamorphopsia, central scotoma (hole), micropsia/macropsia; ERM often asymptomatic; Watzke–Allen sign (broken slit beam) in FTMH.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>AMD, CSCR, cystoid macular oedema, diabetic macular oedema.</p>
<h4>Secondary causes of ERM</h4>
<p>Retinal vein occlusion, diabetic retinopathy, uveitis, previous retinal detachment surgery or laser, trauma ${LB.exp()}.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Visual acuity, Amsler grid, dilated fundus exam.</li><li>OCT for diagnosis, size and staging.${r(2)}</li></ul>
` },

{ id: "staging", title: "Macular hole tool", html: `
<p>Enter details: the tool suggests management.</p>
<div class="calc" data-calc="mhcheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>FTMH: vitrectomy, ILM peel, gas tamponade ± face-down posturing; inverted flap for large/chronic holes ${LB.exp()}.${r(1,3)}</li><li>VMT: observe (may release spontaneously) or vitrectomy.</li><li>ERM: observe if mild; vitrectomy with membrane peel for significant blur/distortion.</li><li>Cataract usually develops after vitrectomy in phakic eyes — combined or later surgery.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>Postoperative topical antibiotic/steroid drops (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Air travel/high altitude: no flying or mountain passes with intraocular gas (expansion) — relevant in Bhutan ${LB.loc()}.</li><li>Nitrous oxide anaesthesia contraindicated with gas in eye.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["70-year-old, wavy lines in right eye 2 months", "OCT; FTMH → vitrectomy"],["Mild ERM, 6/9 vision, no distortion", "Observe"],["Patient with eye gas wants to drive over Dochu La", "Avoid altitude until gas absorbed"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Non-closure, reopening, retinal detachment, cataract, raised IOP, endophthalmitis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Post-op OCT; Amsler self-monitoring of fellow eye.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("New metamorphopsia/central blur", [F.s("Amsler, OCT"), F.a, F.d("Full-thickness macular hole?"), F.b([["Yes", F.e("Vitrectomy + ILM peel + gas")], ["No", F.e("ERM/VMT: observe or surgery by symptoms")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Delaying FTMH referral", "Lower closure", "Refer promptly"],["Altitude travel with gas", "Severe pain, IOP spike", "Counsel"],["Assuming AMD without OCT", "Missed surgical cause", "OCT"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Key symptom?", "Metamorphopsia.")}
${qa("Intern/MO", "Diagnostic test?", "OCT.")}
${qa("Specialist", "Closure rate after vitrectomy?", "About 80–90%.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Royal College of Ophthalmologists. Macular holes guidelines 2025 (via search summary). <a href="https://rcophth.ac.uk/wp-content/uploads/2025/02/Macular-Holes-Guidelines-final-version-jan-2025.pdf" target="_blank" rel="noopener">RCOphth</a></li>
<li id="ref-2">AAO EyeWiki. Macular hole (via search summary). <a href="https://eyewiki.aao.org/Macular_Hole" target="_blank" rel="noopener">EyeWiki</a></li>
<li id="ref-3">Macular hole surgery review (PMC4716759) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4716759" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-4">Epiretinal proliferation in FTMH (PubMed 31104985) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/31104985/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["OCT classification, closure rates, ILM peel", "<span class='warn'>Search summary</span>", "RCOphth/EyeWiki"],["Size categories, gas/altitude, ERM causes", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "mhcheck"]], "qc")}
` }
]
});
