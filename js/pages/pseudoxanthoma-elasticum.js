/* Pseudoxanthoma elasticum — NEW (batch N-402, 22 Dec 2026). Related: macular-degeneration, pad-adult, ugib-adult, marfan-ehlers-danlos, htn-adult, stroke-adult, sickle-cell-disease, beta-thalassaemia, genetic-counselling, retinal-detachment. Sources (search summaries): GeneReviews PXE (NBK1113, Terry & Uitto — ABCC6, pregnancy CNV screening, avoid aspirin/NSAIDs); MSD Manual Professional (ectopic mineralisation, lipid lowering); PMC12004504 review (AR inheritance, anti-VEGF for CNV); Orphanet J Rare Dis 2017 (s13023-017-0639-8 — angioid streaks non-specific, PAD as main vascular expression, MI rare). Skin distribution, lax skin, fundus signs, GI bleeding, hypertension, stroke, biopsy, Amsler grid and sport advice recalled, marked. Calculator: pxecalc. */
registerPage({
id: "pseudoxanthoma-elasticum",
title: "Pseudoxanthoma elasticum",
subtitle: "GeneReviews NBK1113, MSD Manual and reviews (via search summary): caused by biallelic ABCC6 variants (autosomal recessive; dominant forms reported); loss of ABCC6 transporter function leads to ectopic mineralisation; angioid streaks are breaks in Bruch's membrane, not specific (also sickle cell, thalassaemia, Paget disease of bone); choroidal neovascularisation (CNV) often along angioid streaks — treated with intravitreal anti-VEGF (bevacizumab and others); screen pregnant patients for active CNV; peripheral artery disease and claudication are the main vascular expression (monogenic model of PAD); myocardial infarction relatively rare; no cure; lipid-lowering and cardiovascular risk reduction important; patients usually advised to avoid aspirin and NSAIDs because of bleeding risk. Recalled: skin — small yellow papules coalescing into \"plucked chicken skin\" plaques on side of neck, axillae, groins, antecubital/popliteal fossae, usually from childhood/adolescence; lax redundant skin; peau d'orange fundus; GI bleeding (gastric); hypertension (renal artery); stroke; diagnosis — skin biopsy (fragmented calcified elastic fibres, von Kossa stain) and/or genetic testing; Amsler grid self-monitoring; avoid contact sports/head trauma (retinal haemorrhage); regular eye review.",
age: "Children to adults (skin signs usually in second decade)", specs: ["derm","eye","cardio"],
keywords: ["pseudoxanthoma elasticum","pxe","angioid streaks","plucked chicken skin neck","abcc6","yellow papules neck","choroidal neovascularisation young","grönblad-strandberg","peau d orange fundus"],
related: ["macular-degeneration","pad-adult","ugib-adult","marfan-ehlers-danlos","htn-adult","stroke-adult","sickle-cell-disease","beta-thalassaemia","genetic-counselling","retinal-detachment"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Small yellow bumps that join into "plucked chicken skin" plaques on the sides of the neck, armpits and elbow/knee creases, especially with angioid streaks on fundoscopy, indicate pseudoxanthoma elasticum — an inherited (ABCC6) disease that calcifies elastic tissue in skin, eyes and arteries; the major threats are sudden central vision loss from choroidal new vessels (treat urgently with anti-VEGF injections), leg claudication from arterial calcification, and GI bleeding; monitor vision with an Amsler grid, control cardiovascular risks, and avoid aspirin/NSAIDs where possible.${r(1,2)}</p>
<div class="glance">
<div><h4>Skin</h4><p>Neck papules.</p></div>
<div><h4>Eye</h4><p>Angioid streaks.</p></div>
<div><h4>Vision</h4><p>CNV → anti-VEGF.</p></div>
<div><h4>Arteries</h4><p>PAD.</p></div>
<div><h4>Gut</h4><p>Bleeding.</p></div>
<div><h4>Avoid</h4><p>NSAIDs.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, young adults with neck papules and visual distortion should have a dilated fundus examination; anti-VEGF injections for CNV are available through the JDWNRH ophthalmology department; teach Amsler grid self-checks ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>About 1 in 25,000–100,000; women diagnosed more often (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Loss of ABCC6 lowers circulating pyrophosphate, a mineralisation inhibitor, so elastic fibres in skin, Bruch's membrane and arterial walls become calcified and fragmented.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Antiplatelet use for PAD vs bleeding risk needs individual judgement.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Skin: yellow papules/plaques in flexures, lax redundant skin.</li><li>Eye: peau d'orange, angioid streaks, CNV with distortion and central vision loss.</li><li>Vascular: claudication, absent pulses, hypertension, stroke, angina (less common).</li><li>GI haemorrhage (gastric).</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Angioid streaks from sickle cell / Paget disease", "Blood film, ALP, bone signs"],["Solar elastosis", "Sun-exposed, older"],["Cutis laxa", "Generalised lax skin, no papules"],["PXE-like disorder (GGCX)", "Coagulation factor deficiency"],["Premature atherosclerosis", "Risk factors, no skin signs"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Skin biopsy (calcified fragmented elastic fibres, von Kossa stain); ABCC6 testing.</li><li>Dilated fundoscopy, OCT; ankle–brachial index.</li><li>Lipids, BP, ECG; endoscopy if GI bleeding.</li></ul>
` },

{ id: "staging", title: "PXE tool", html: `
<p>Tick the findings: the tool suggests diagnosis and monitoring.</p>
<div class="calc" data-calc="pxecalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Ophthalmology: regular review, Amsler grid; intravitreal anti-VEGF for CNV.${r(1,2)}</li><li>Cardiovascular risk: no smoking, exercise, ${dr("atorvastatin")}, BP control; ${dr("cilostazol")} for claudication.</li><li>Avoid aspirin/NSAIDs unless clearly indicated; avoid head trauma/contact sports.</li><li>Genetic counselling; plastic surgery for lax skin if desired.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Anti-VEGF injections need repeated treatment and follow-up.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: screen for active CNV; usually safe otherwise.</li><li>Children: skin signs may be subtle; eye review from adolescence.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["PXE patient notices wavy lines", "Urgent ophthalmology — CNV"],["Needs antiplatelet for stroke", "Weigh bleeding risk; specialist decision"],["Haematemesis in young adult with neck papules", "Endoscopy, consider PXE"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Legal blindness, PAD, GI bleeding, stroke.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Eye review every 6–12 months; vascular and BP checks yearly.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Neck papules ± angioid streaks", [F.s("Biopsy/ABCC6, fundoscopy, ABI"), F.a, F.d("PXE?"), F.b([["Yes", F.e("Eye monitoring, anti-VEGF if CNV, CV risk control")], ["No", F.e("Other causes of streaks/skin")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Ignoring neck papules", "Missed systemic disease", "Recognise skin pattern"],["Delayed anti-VEGF", "Permanent vision loss", "Amsler grid, urgent review"],["Routine NSAIDs", "Bleeding", "Avoid"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Gene?", "ABCC6.")}
${qa("Intern/MO", "Eye sign?", "Angioid streaks.")}
${qa("Specialist", "Treatment of CNV?", "Intravitreal anti-VEGF injections.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews. Pseudoxanthoma elasticum (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK1113/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">PXE review, Orphanet J Rare Dis 2017 (via search summary). <a href="https://link.springer.com/10.1186/s13023-017-0639-8" target="_blank" rel="noopener">Springer</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Genetics, angioid streaks, CNV, PAD, NSAIDs", "<span class='warn'>Search summary</span>", "GeneReviews/reviews"],["Skin distribution, GI bleeding, biopsy", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "pxecalc"]], "qc")}
` }
]
});
