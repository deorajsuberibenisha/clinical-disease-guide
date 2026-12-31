/* Cortical blindness (bilateral occipital vision loss) and Anton syndrome — NEW (batch N-394, 22 Dec 2026). Related: stroke-adult, pres, cerebral-visual-impairment, functional-neurological-disorder, optic-neuritis, stroke-child, preeclampsia-preg, stroke-rehab, headinjury-adult, headache-adult. Sources (search summaries): StatPearls Cortical blindness (PubMed 32809461 — preserved pupils, misdiagnosis as non-organic, prognosis); EyeWiki Anton syndrome (denial, confabulation, stroke and head injury, younger non-vascular cases); MedLink cortical blindness; Radiopaedia; PMC9925525. Cause list (PRES, hypoxia, CVT, contrast, seizures, MELAS), work-up, acute stroke actions, OKN and Riddoch phenomenon recalled, marked. Calculator: cblcalc. */
registerPage({
id: "cortical-blindness",
title: "Cortical blindness (bilateral occipital vision loss) and Anton syndrome",
subtitle: "StatPearls cortical blindness, EyeWiki Anton syndrome, MedLink and Radiopaedia (via search summary): pupillary light reflexes are preserved because they run through the brainstem, and fundoscopy is normal — so patients may be wrongly labelled as functional vision loss; Anton syndrome (visual anosognosia) — denial of blindness with confabulation; mostly after stroke, also head injury, non-vascular causes in younger people; prognosis poor after bilateral occipital stroke or anoxia; partial recovery to cortical visual impairment more likely; some recover fully; bilateral PCA infarcts may spare a small central field. Recalled: causes — bilateral posterior cerebral artery stroke (basilar embolism, \"top of the basilar\"), PRES (hypertension, eclampsia, ciclosporin/tacrolimus, chemotherapy — often reversible), hypoxic-ischaemic injury (cardiac arrest), cerebral venous thrombosis, occipital seizures, trauma, hypoglycaemia, contrast after angiography, migraine (transient), MELAS, infections (PML, encephalitis); urgent MRI with DWI, BP control, glucose; time-critical — basilar thrombosis may need thrombolysis/thrombectomy; optokinetic nystagmus absent; Riddoch phenomenon (motion perception); children — CVI from perinatal injury (separate chapter).",
age: "All ages; acute form mainly adults (stroke, PRES, cardiac arrest)", specs: ["neuro","eye","emerg","medicine"],
keywords: ["cortical blindness","anton syndrome","sudden bilateral blindness","blind with normal pupils","occipital blindness","bilateral occipital infarct","denial of blindness","visual anosognosia","basilar artery stroke vision","cortical visual loss adult"],
related: ["stroke-adult","pres","cerebral-visual-impairment","functional-neurological-disorder","optic-neuritis","stroke-child","preeclampsia-preg","stroke-rehab","headinjury-adult","headache-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Sudden loss of sight in both eyes with normal pupil reactions and a normal-looking retina means the problem is behind the eyes — usually both occipital lobes (posterior circulation stroke, PRES with high blood pressure or eclampsia, after cardiac arrest, or after contrast or seizures); some patients deny being blind and confabulate (Anton syndrome); do not label it functional — check glucose and blood pressure, get urgent MRI, and treat a basilar stroke as a thrombolysis emergency.${r(1,2)}</p>
<div class="glance">
<div><h4>Pupils</h4><p>Normal.</p></div>
<div><h4>Fundus</h4><p>Normal.</p></div>
<div><h4>Where</h4><p>Both occipital lobes.</p></div>
<div><h4>Anton</h4><p>Denies blindness.</p></div>
<div><h4>Scan</h4><p>Urgent MRI.</p></div>
<div><h4>Reversible</h4><p>PRES.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, patients with sudden bilateral blindness should go straight to JDWNRH or a regional referral hospital with CT (MRI at JDWNRH); check glucose and blood pressure en route, think of eclampsia in pregnant or postpartum women (give ${dr("mgso4_obs")}), and do not delay stroke pathways by sending to eye clinics first ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Uncommon; stroke is the leading adult cause (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Both primary visual cortices (supplied mainly by the posterior cerebral arteries from the basilar) are damaged; the eye, optic nerve and pupillary pathway (to the midbrain) are intact, so reflexes are normal while conscious sight is lost.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Frequency of Anton syndrome among cortical blindness varies widely between reports; outcome depends strongly on the cause.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Sudden or rapid loss of vision in both eyes, normal pupils, normal fundi.</li><li>No blink to threat, absent optokinetic nystagmus; may perceive movement (Riddoch phenomenon).</li><li>Anton syndrome: denies blindness, bumps into objects, describes imaginary scenes.</li><li>Associated: headache, seizures, confusion (PRES); vertigo, diplopia, ataxia, drowsiness (basilar).</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Functional visual loss", "Normal OKN, inconsistent tests — diagnosis of exclusion"],["Bilateral optic neuropathy", "Abnormal pupils (RAPD if asymmetric), disc changes"],["Bilateral retinal artery occlusion", "Cherry-red spots"],["Pituitary apoplexy", "Headache, ophthalmoplegia, bitemporal loss"],["Hypoglycaemia", "Low glucose — corrects quickly"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Bedside glucose, blood pressure, ECG; pregnancy status.</li><li>Urgent CT/CT angiography (basilar) and MRI with diffusion (stroke vs PRES vasogenic oedema).</li><li>EEG if seizures suspected; venography for venous thrombosis; drug history (ciclosporin, tacrolimus, chemotherapy, contrast).</li></ul>
` },

{ id: "staging", title: "Cortical blindness tool", html: `
<p>Enter blood pressure, glucose and onset time: the tool points to likely causes and actions.</p>
<div class="calc" data-calc="cblcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Correct hypoglycaemia immediately.${r(1,2)}</li><li>Posterior circulation stroke within time window: stroke team — thrombolysis (${dr("alteplase")} or ${dr("tenecteplase")}) or thrombectomy for basilar occlusion.</li><li>PRES: controlled BP reduction (e.g. ${dr("labetalol")}), stop the triggering drug, treat seizures; eclampsia — magnesium and delivery.</li><li>Seizures: ${dr("levetiracetam")}.</li><li>Rehabilitation: orientation and mobility training, visual rehabilitation, safety; secondary stroke prevention.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Antiplatelets and statins after ischaemic stroke; avoid sudden large BP falls in stroke without PRES.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy/postpartum: eclampsia/PRES — urgent obstetric care.</li><li>Children: transient cortical blindness after head injury or seizures; chronic CVI after perinatal injury.</li><li>After cardiac surgery/angiography: embolism or contrast-related.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["'Pretending' to be blind, normal pupils", "Don't label functional — MRI first"],["Blind, denies it, walks into walls", "Anton syndrome — protect from injury"],["Transplant patient on tacrolimus with headache and blindness", "PRES — BP control, review drug"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Falls and injuries, depression, permanent visual impairment, recurrent stroke.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Neurology/stroke follow-up, visual field testing as vision returns, low-vision services.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Sudden bilateral blindness, normal pupils", [F.s("Glucose, BP, urgent CT/MRI"), F.a, F.d("Acute ischaemic stroke in window?"), F.b([["Yes", F.e("Stroke team: thrombolysis/thrombectomy")], ["No", F.e("PRES, hypoxia, seizures, other — treat cause")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Calling it hysterical", "Missed basilar stroke", "Imaging first"],["Sending to eye clinic only", "Delayed stroke care", "Normal pupils = brain"],["Ignoring BP in postpartum woman", "Eclampsia", "Check BP, protein"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Why are pupils normal?", "Pupillary pathway goes to the midbrain, not the occipital cortex.")}
${qa("Intern/MO", "What is Anton syndrome?", "Cortical blindness with denial and confabulation.")}
${qa("Specialist", "A reversible cause in eclampsia?", "PRES.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">StatPearls. Cortical blindness (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/32809461/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">EyeWiki. Anton syndrome (via search summary). <a href="https://eyewiki.aao.org/Anton_Syndrome" target="_blank" rel="noopener">EyeWiki</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Pupils, Anton, prognosis", "<span class='warn'>Search summary</span>", "StatPearls/EyeWiki"],["Causes, acute management", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "cblcalc"]], "qc")}
` }
]
});
