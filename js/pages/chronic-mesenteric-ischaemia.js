/* Chronic mesenteric ischaemia (intestinal angina) — NEW (batch N-272, 22 Dec 2026). Related: mesenteric-ischaemia, pad-adult, weightloss-adult, acute-abdomen-adult, tobacco-dependence, vasculitis-adult, parenteral-nutrition, antiplatelet-therapy, lipids-adult, abdominal-mass-adult. Sources (search summaries): European guideline on chronic mesenteric ischaemia (Terlouw LG, et al. United European Gastroenterol J 2020; PMC7226699): CTA (≤ 1 mm, arterial + portal venous phase) first, CE-MRA if CTA contraindicated, experienced duplex as screening to exclude proximal stenosis; CMI = post-prandial pain, fear of eating and weight loss; consensus-diagnosed atherosclerotic CMI preferably treated endovascularly; ESVS 2017 mesenteric guideline (Björck M, et al.) and ESVS 2025 update (102 recommendations on chronic arterial mesenteric ischaemia; content not retrieved). Epidemiology, causes, antiplatelet/statin and surveillance recalled, marked. Calculator: cmicalc. */
registerPage({
id: "chronic-mesenteric-ischaemia",
title: "Chronic mesenteric ischaemia (intestinal angina)",
subtitle: "Recurrent gut ischaemia from narrowing of the mesenteric arteries (coeliac trunk, superior mesenteric artery (SMA), inferior mesenteric artery), usually caused by atherosclerosis. Because of rich collaterals, significant symptoms usually need two or more vessels involved, though severe single-vessel SMA disease can also cause them. Classic triad: post-prandial abdominal pain (15–60 minutes after eating, lasting 1–2 hours), fear of eating (sitophobia), and weight loss. Also nausea, diarrhoea, early satiety. Abdominal bruit in some. Typical patient: older smoker (more often women) with other atherosclerosis (coronary, carotid, peripheral arterial disease), hypertension, diabetes, dyslipidaemia, CKD. Often misdiagnosed for months as malignancy, peptic ulcer, gallstones or functional pain after extensive negative GI tests. Other causes: median arcuate ligament syndrome (coeliac trunk compression; young, thin people; diagnosis of exclusion), vasculitis (Takayasu, polyarteritis nodosa), fibromuscular dysplasia, aortic dissection, radiation. Important: CMI can progress to acute-on-chronic mesenteric ischaemia with bowel infarction (high mortality), so patients with typical symptoms and significant stenosis need prompt revascularisation and should not be left untreated. Diagnosis (European consensus, search-based): CT angiography (thin slices of 1 mm or less, arterial and portal venous phases) is the first test. MR angiography if CTA is contraindicated; Duplex ultrasound by an experienced operator can screen to exclude proximal stenosis; a positive duplex needs CTA or MRA; Functional testing (tonometry, visible light spectroscopy) in specialist centres; A multidisciplinary consensus (vascular surgeon, interventional radiologist, gastroenterologist) on whether symptoms are due to stenosis; Exclude other causes: endoscopy, CT for malignancy; Treatment: Endovascular revascularisation (balloon-expandable covered or bare-metal stent, mainly to the SMA) is preferred first-line for atherosclerotic CMI. It has lower early morbidity than open surgery but more restenosis; Open surgical bypass or endarterectomy for young fit patients, long occlusions, failed stents, or non-atherosclerotic causes; Nutritional support (parenteral nutrition if severely malnourished before revascularisation); Secondary prevention: stop smoking, antiplatelet (aspirin or clopidogrel; dual antiplatelet therapy for some months after stenting), high-intensity statin, BP and diabetes control; Stent surveillance (duplex); symptom recurrence suggests restenosis;",
age: "Older adults (median arcuate ligament syndrome: young adults)", specs: ["surg","gi","cardio"],
keywords: ["chronic mesenteric ischaemia","intestinal angina","postprandial abdominal pain fear of eating weight loss","superior mesenteric artery stenosis","coeliac artery stenosis","CT angiography mesenteric","mesenteric duplex ultrasound","mesenteric artery stenting","acute on chronic mesenteric ischaemia","median arcuate ligament syndrome","ESVS mesenteric guideline","atherosclerosis gut ischaemia"],
related: ["mesenteric-ischaemia","pad-adult","weightloss-adult","acute-abdomen-adult","tobacco-dependence","vasculitis-adult","parenteral-nutrition","antiplatelet-therapy","lipids-adult","abdominal-mass-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Post-prandial pain, fear of eating and weight loss in an older smoker with vascular disease = chronic mesenteric ischaemia until proven otherwise; get CT angiography (duplex only to screen), decide by multidisciplinary consensus, and revascularise promptly (endovascular SMA stenting first line) to prevent acute bowel infarction; add smoking cessation, antiplatelet and statin.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Triad</h4><p>Pain, fear, weight loss.</p></div>
<div><h4>Who</h4><p>Vasculopath.</p></div>
<div><h4>Test</h4><p>CTA.</p></div>
<div><h4>Treat</h4><p>Stent SMA.</p></div>
<div><h4>Risk</h4><p>Acute-on-chronic.</p></div>
<div><h4>Prevent</h4><p>Statin, antiplatelet.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, an older smoker losing weight with pain after meals is usually investigated for cancer or ulcer first — consider CMI if endoscopy and imaging are negative; CT angiography is available at JDWNRH, but mesenteric stenting usually needs referral abroad ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare, under-recognised, treatable ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Increased post-prandial gut oxygen demand exceeds supply through stenosed arteries ("intestinal angina").</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Stent type; role of functional testing; single-vessel disease.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Post-prandial pain, sitophobia, weight loss, bruit.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Gastric/pancreatic cancer, peptic ulcer, gallstones, chronic pancreatitis, functional dyspepsia.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>CTA; duplex screening; endoscopy; nutrition bloods.</li></ul>
` },

{ id: "staging", title: "CMI suspicion tool", html: `
<p>Tick features: the tool estimates suspicion and next steps.</p>
<div class="calc" data-calc="cmicalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Revascularise; secondary prevention; nutrition.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("aspirin")} or ${dr("clopidogrel")}; ${dr("atorvastatin")} high-intensity; smoking cessation.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Young thin patient: median arcuate ligament syndrome — specialist.</li><li>Vasculitis: immunosuppression before revascularisation.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["70-year-old smoker, 10 kg loss, normal OGD", "CTA mesenteric"],["Known CMI, now constant pain + raised lactate", "Acute-on-chronic — emergency revascularisation"],["Asymptomatic SMA stenosis on CT", "Risk factor control; no stent"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Bowel infarction, malnutrition, stent restenosis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Duplex surveillance; symptom review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Post-prandial pain + weight loss", [F.s("Exclude malignancy; CTA"), F.a, F.d("Significant stenosis?"), F.b([["Yes", F.e("MDT → endovascular stent")], ["No", F.e("Other causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelling functional", "Bowel infarction", "Think vascular in vasculopaths"],["Relying on normal duplex alone", "Missed disease", "CTA if suspicion high"],["Forgetting secondary prevention", "Restenosis, MI", "Statin, antiplatelet"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classic triad?", "Post-prandial pain, food fear, weight loss.")}
${qa("Intern/MO", "First imaging?", "CT angiography.")}
${qa("Specialist", "Preferred treatment?", "Endovascular SMA stenting.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Terlouw LG, et al. European guidelines on chronic mesenteric ischaemia (2020) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7226699" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Björck M, et al. ESVS guidelines: diseases of mesenteric arteries and veins (2017) (via search summary). <a href="https://angiolsurgery.org/society/organisations/esvs/guidelines/Disease-of-Mesenteric-Arteries-and-Veins-2017.pdf" target="_blank" rel="noopener">PDF</a></li>
<li id="ref-3">CMI guideline summary (Guideline Central) (via search summary). <a href="https://guidelinecentral.com/guideline/309734" target="_blank" rel="noopener">Guideline Central</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Imaging, endovascular first", "<span class='warn'>Search summary</span>", "European 2020"],["Causes, drugs, surveillance", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "cmicalc"]], "qc")}
` }
]
});
