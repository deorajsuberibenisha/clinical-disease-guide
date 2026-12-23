/* Carotid artery stenosis — NEW (batch N-198, 22 Dec 2026). Related: stroke-adult, stroke-rehab, pad-adult, lipids-adult, htn-adult, dm-adult, moyamoya, retinal-artery-occlusion, acs-adult, tobacco-dependence. Sources (search summaries): Naylor R, et al. ESVS 2023 Clinical Practice Guidelines on management of atherosclerotic carotid and vertebral artery disease (esvs.org Chapter 3A PDF; French portail vasculaire copy; fragments re &gt; 50% asymptomatic and recently symptomatic 50–99%). Bonati LH, et al. European Stroke Organisation guideline on endarterectomy and stenting for carotid artery stenosis (2021; Eur Stroke J; PMC8370069 + table 7): 50–99% symptomatic — early CEA ideally within 2 weeks (high quality, strong); ≥ 60% asymptomatic at increased stroke risk on BMT — CEA; against routine stenting as alternative to medical therapy. SVS 2021 guideline: within 14 days CEA rather than stenting. Guideline Central extracranial cerebrovascular disease; Stroke Vasc Neurol; other reviews (PMC6047339). NASCET grading, greatest benefit 70–99%, high-risk features (silent infarcts, plaque progression, contralateral TIA, lucent plaque, microemboli), no population screening, BMT components, &lt; 50% no surgery, 6-month window recalled, marked. Calculator: carotidcalc. */
registerPage({
id: "carotid-artery-stenosis",
title: "Carotid artery stenosis",
subtitle: "Atherosclerotic stenosis of the internal carotid artery causes about 10–15% of ischaemic strokes. It is symptomatic when it causes ipsilateral TIA, amaurosis fugax or non-disabling stroke within the last 6 months. Diagnose with duplex ultrasound, confirmed by CTA or MRA, and grade by NASCET. For recently symptomatic 50–99% stenosis, guidelines recommend early carotid endarterectomy (CEA), ideally within 14 days of the event, in a centre with low complication rates. Benefit is greatest for 70–99% and in the first two weeks. Stenting is an alternative in selected younger patients or those with hostile necks. For asymptomatic stenosis, best medical therapy (antiplatelet, high-intensity statin, BP and diabetes control, stopping smoking) is the foundation. CEA is for ≥ 60% stenosis with features of higher stroke risk. Screening the general population is not recommended.",
age: "Adults over 50", specs: ["neuro","surg","cardio","medicine"],
keywords: ["carotid artery stenosis","carotid endarterectomy","carotid stenting","symptomatic carotid stenosis","asymptomatic carotid stenosis","carotid duplex","NASCET","amaurosis fugax","TIA carotid","carotid bruit","best medical therapy","14 days endarterectomy"],
related: ["stroke-adult","stroke-rehab","pad-adult","lipids-adult","htn-adult","dm-adult","retinal-artery-occlusion","acs-adult","tobacco-dependence"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Symptomatic 50–99%: early CEA ideally within 2 weeks;${r(2)} asymptomatic ≥ 60% with increased risk on best medical therapy: CEA;${r(2,3)} within 14 days, CEA preferred to stenting.${r(4)}</p>
<div class="glance">
<div><h4>Test</h4><p>Duplex.</p></div>
<div><h4>Symptomatic</h4><p>50–99%.</p></div>
<div><h4>Timing</h4><p>≤ 14 days.</p></div>
<div><h4>Asymptomatic</h4><p>BMT.</p></div>
<div><h4>Drugs</h4><p>Antiplatelet, statin.</p></div>
<div><h4>Alt</h4><p>Stenting.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Carotid duplex is available at JDWNRH; endarterectomy and stenting usually need referral to India, so timing within 14 days is hard — start best medical therapy immediately and expedite referral ${LB.loc()}. Do duplex after every anterior circulation TIA/minor stroke where surgery would be considered ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>≥ 50% stenosis in ~2–5% of over-65s; annual stroke risk asymptomatic ~1% on modern therapy ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Bifurcation plaque; stroke mostly from artery-to-artery embolism, occasionally haemodynamic.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Asymptomatic threshold (≥ 60% vs &gt; 50% with risk features); stenting role.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Ipsilateral TIA (weakness, dysphasia), amaurosis fugax, stroke; bruit (poor predictor); often asymptomatic.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Cardioembolism (AF), small vessel disease, dissection, vasculitis, migraine aura.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Duplex US; CTA/MRA to confirm.</li><li>Brain imaging; ECG/Holter (AF); lipids, HbA1c.</li></ul>
` },

{ id: "staging", title: "Carotid tool", html: `
<p>Enter stenosis and timing: the tool suggests management.</p>
<div class="calc" data-calc="carotidcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Best medical therapy for all: antiplatelet, high-intensity statin, BP control, diabetes, smoking cessation, exercise.</li><li>Symptomatic 50–99%: CEA within 14 days.${r(2,4)}</li><li>Stenting: younger, hostile neck, restenosis, high surgical risk.</li><li>Asymptomatic ≥ 60% + high-risk features: consider CEA.${r(2)}</li><li>&lt; 50% or near occlusion: medical.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("aspirin")}; ${dr("clopidogrel")}; ${dr("atorvastatin")}; ${dr("amlodipine")}; ${dr("losartan")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Elderly women: smaller absolute benefit; individualise.</li><li>Before cardiac surgery: selective.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["TIA 5 days ago, 80% stenosis", "Urgent CEA"],["Asymptomatic 65%, silent infarcts", "Discuss CEA"],["Total occlusion", "No revascularisation; medical"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Stroke, perioperative MI, cranial nerve injury, hyperperfusion syndrome, restenosis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Risk factor control; duplex surveillance selected.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("TIA / minor stroke (carotid territory)", [F.s("Duplex"), F.a, F.d("Stenosis 50–99%?"), F.b([["Yes", F.e("CEA ≤ 14 days + BMT")], ["No", F.e("BMT")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Delayed surgery", "Recurrent stroke", "Within 14 days"],["Bruit as screening", "Unreliable", "Duplex if indicated"],["Missing AF", "Wrong treatment", "Rhythm monitoring"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Amaurosis fugax?", "Transient monocular visual loss.")}
${qa("Intern/MO", "CEA timing?", "Within 14 days of symptoms.")}
${qa("Specialist", "Asymptomatic CEA criterion (ESO)?", "≥ 60% with increased stroke risk.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ESVS 2023 carotid and vertebral guideline (via search summary). <a href="https://www.esvs.org/wp-content/uploads/2024/03/Article-Chapter-3A-1-1.pdf" target="_blank" rel="noopener">ESVS</a></li>
<li id="ref-2">ESO guideline on endarterectomy and stenting (PMC8370069) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8370069" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">ESO guideline (Eur Stroke J) (via search summary). <a href="https://journals.sagepub.com/doi/full/10.1177/23969873211012121" target="_blank" rel="noopener">SAGE</a></li>
<li id="ref-4">Extracranial cerebrovascular disease (Guideline Central) (via search summary). <a href="https://guidelinecentral.com/guideline/2676198" target="_blank" rel="noopener">Guideline Central</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["CEA ≤ 2 weeks, asymptomatic ≥ 60%, CEA vs stent", "<span class='warn'>Search summary</span>", "ESO/SVS"],["ESVS 2023 exact wording", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "carotidcalc"]], "qc")}
` }
]
});
