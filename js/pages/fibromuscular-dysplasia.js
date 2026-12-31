/* Fibromuscular dysplasia — NEW (batch N-401, 22 Dec 2026). Related: renal-artery-stenosis, secondary-hypertension-approach, cervical-artery-dissection, htn-adult, sah-adult, stroke-adult, tinnitus, acs-adult, htn-child, headache-adult. Sources (search summaries): Gornik HL, Persu A, Adlam D et al. First International Consensus on FMD, Vasc Med 2019;24:164–189 (PubMed 30648921 — diagnostic definition, string of beads, brain-to-pelvis imaging, renal angiography protocol, aspirin 75–100 mg); MSD/Merck Manual Professional. Demographics, presentations, SCAD link, focal form in children, angioplasty without stent, carotid medical care and follow-up recalled, marked. Calculator: fmdcalc. */
registerPage({
id: "fibromuscular-dysplasia",
title: "Fibromuscular dysplasia",
subtitle: "First International Consensus on FMD (Gornik et al., Vasc Med 2019 / J Hypertens 2019) (via search summary): diagnosis requires at least one focal or multifocal arterial lesion on imaging — aneurysm, dissection or tortuosity alone is insufficient; multifocal FMD is the classic \"string of beads\" (alternating stenosis and dilatation) in mid–distal arteries; image brain to pelvis at least once (CTA or contrast MRA) to find other sites, aneurysms and dissections; standardised renal angiography with translesional pressure gradients; low-dose aspirin 75–100 mg/day reasonable. Recalled: mostly women aged 40–60; renal arteries (hypertension, often young, renovascular) and carotid/vertebral (headache, pulsatile tinnitus, dissection, TIA/stroke, SAH from aneurysm); also SCAD (spontaneous coronary artery dissection) association; focal FMD more in children; renal angioplasty without stent for hypertension with significant lesion — good cure rates in young; carotid FMD usually medical; BP control with ACEi/ARB; avoid smoking; follow-up imaging for aneurysm.",
age: "Adults (mostly women 40–60); children (focal form)", specs: ["cardio","neuro","neph","medicine"],
keywords: ["fibromuscular dysplasia","fmd","string of beads artery","renovascular hypertension young woman","carotid fmd","pulsatile tinnitus young woman","fmd dissection","non atherosclerotic renal artery stenosis"],
related: ["renal-artery-stenosis","secondary-hypertension-approach","cervical-artery-dissection","htn-adult","sah-adult","stroke-adult","tinnitus","acs-adult","htn-child","headache-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">High blood pressure in a young person (especially a woman), pulsating noise in the ear, neck artery dissection, a brain aneurysm or a spontaneous heart artery tear may be due to fibromuscular dysplasia — a non-atherosclerotic disease that makes arteries look like a "string of beads"; diagnosis needs a beaded or focal narrowing on imaging, and everyone should have one scan from brain to pelvis to find aneurysms and dissections; treatment is aspirin, blood pressure control and renal angioplasty (without stent) for renovascular hypertension.${r(1,2)}</p>
<div class="glance">
<div><h4>Who</h4><p>Women 40–60.</p></div>
<div><h4>Renal</h4><p>Hypertension.</p></div>
<div><h4>Neck</h4><p>Dissection, tinnitus.</p></div>
<div><h4>Image</h4><p>Brain to pelvis.</p></div>
<div><h4>Drug</h4><p>Aspirin.</p></div>
<div><h4>Renal PTA</h4><p>No stent.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, young adults with hypertension (especially resistant or new-onset under 30) should be evaluated for secondary causes including renal artery disease; CT angiography is available at JDWNRH; renal angioplasty usually requires referral abroad ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Under-recognised; found incidentally in a few percent of potential kidney donors (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Idiopathic, non-inflammatory, non-atherosclerotic disease of the arterial wall (usually medial fibroplasia) causing stenosis, aneurysm, dissection and tortuosity of medium arteries.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Need for carotid screening in renal FMD and indications for intervention vary; the consensus recommends imaging once from head to pelvis.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Hypertension (young, resistant, abrupt), renal bruit, flank pain (renal infarct/dissection).</li><li>Headache, pulsatile tinnitus, neck pain, Horner syndrome, TIA/stroke.</li><li>Subarachnoid haemorrhage (aneurysm); SCAD.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Atherosclerotic renal artery stenosis", "Older, ostial lesion, vascular risk factors"],["Takayasu arteritis", "Raised ESR, aortic arch disease"],["Ehlers–Danlos (vascular)", "Thin skin, family history, rupture"],["Segmental arterial mediolysis", "Abdominal arteries, older"],["Primary hyperaldosteronism", "Low potassium, aldosterone/renin"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>CTA or contrast MRA brain to pelvis (at least once).</li><li>Renal duplex ultrasound; catheter angiography with pressure gradient before intervention.</li><li>Creatinine, potassium, aldosterone/renin as part of secondary hypertension work-up.</li></ul>
` },

{ id: "staging", title: "FMD tool", html: `
<p>Enter BP and findings: the tool suggests next steps.</p>
<div class="calc" data-calc="fmdcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Low-dose ${dr("aspirin")} 75–100 mg/day unless contraindicated.${r(1,2)}</li><li>Blood pressure control (${dr("enalapril")}/${dr("losartan")}, watch creatinine).</li><li>Renal angioplasty (balloon, usually no stent) for renovascular hypertension with significant lesion.</li><li>Aneurysm repair by size/site; dissection — antiplatelet, BP control.</li><li>No smoking; follow-up imaging.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>ACEi/ARB in bilateral renal FMD may raise creatinine — check 1–2 weeks after starting.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: higher risk of dissection and hypertension — specialist care.</li><li>Children: focal FMD, renovascular hypertension — paediatric nephrology.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["25-year-old woman, BP 170/100", "Renal duplex/CTA for FMD"],["Cervical dissection in middle-aged woman", "Image brain to pelvis"],["SCAD survivor", "Screen for FMD elsewhere"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Stroke, dissection, aneurysm rupture, renal infarction, kidney impairment.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>BP, creatinine, repeat duplex after angioplasty; aneurysm surveillance.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Suspected FMD", [F.s("CTA/MRA brain to pelvis"), F.a, F.d("Beaded or focal stenosis?"), F.b([["Yes", F.e("Aspirin, BP control, PTA if renovascular")], ["No", F.e("Other causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Imaging only one territory", "Missed aneurysm", "Head-to-pelvis scan"],["Stenting renal FMD routinely", "Unneeded", "Balloon angioplasty"],["Labelling young HTN as essential", "Missed curable cause", "Secondary work-up"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classic angiographic look?", "String of beads.")}
${qa("Intern/MO", "Imaging extent recommended?", "Brain to pelvis at least once.")}
${qa("Specialist", "Antiplatelet dose?", "Aspirin 75–100 mg daily.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Gornik HL et al. First International Consensus on FMD (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/30648921/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">MSD Manual Professional. Fibromuscular dysplasia (via search summary). <a href="https://www.msdmanuals.com/professional/cardiovascular-disorders/peripheral-artery-disorders/fibromuscular-dysplasia" target="_blank" rel="noopener">MSD</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Diagnostic definition, imaging, aspirin", "<span class='warn'>Search summary</span>", "Consensus 2019"],["Presentations, angioplasty, follow-up", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "fmdcalc"]], "qc")}
` }
]
});
