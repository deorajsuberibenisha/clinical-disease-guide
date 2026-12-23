/* Angina and infarction with non-obstructive coronary arteries (INOCA/ANOCA, MINOCA) — NEW (batch N-183, 22 Dec 2026). Related: angina-adult, acs-adult, takotsubo-cardiomyopathy, myocarditis, chest-pain-adult-approach, lipids-adult, tobacco-dependence, heart-disease-pregnancy, raynaud-phenomenon. Sources (search summaries): Vrints C, et al. 2024 ESC Guidelines for chronic coronary syndromes (PubMed 39210710; Eur Heart J 2024;45:3415–3537; ESC press release; ACC Ten Points): consider microvascular disease/vasospasm when obstructive CAD excluded and symptoms persist; PET preferred for absolute flow, CMR perfusion alternative; ambulatory ECG for suspected vasospastic angina (IIa); invasive coronary functional testing for persistent symptoms despite medical therapy to identify endotypes. ANOCA/INOCA dilemma review (PMC11508505): microvascular dysfunction 39–54% of non-obstructive CAD; CCBs first-line for vasospasm (secondary). EHJ Acute Cardiovasc Care 2025 (ehjacc 14/3/173), MDPI JCDD review, SGUL JCM 2025. MINOCA definition (4th UDMI, troponin + non-obstructive &lt; 50%), CMR within 2 weeks, SCAD conservative/avoid stenting, MINOCA secondary prevention (statin, ACEi, beta-blocker), microvascular beta-blocker/ranolazine, avoid beta-blockers in vasospasm recalled, marked. Calculator: inocacheck. */
registerPage({
id: "inoca-minoca",
title: "Angina and infarction with non-obstructive coronary arteries (INOCA/ANOCA, MINOCA)",
subtitle: "Many patients with angina have no obstructive coronary disease on angiography (ANOCA/INOCA), and 5–10% of myocardial infarctions occur without obstructive CAD (MINOCA). These patients are more often women. The causes are coronary microvascular dysfunction, vasospastic angina, spontaneous coronary artery dissection (SCAD), plaque disruption, thrombo-embolism and mimics (myocarditis, takotsubo). ESC 2024 recommends looking for these endotypes when symptoms persist once obstruction is excluded. Invasive functional testing is used if needed, and cardiac MRI is key in MINOCA. Treatment is tailored to the endotype.",
age: "Adults; women predominate (microvascular, SCAD)", specs: ["cardio","medicine"],
keywords: ["INOCA","ANOCA","MINOCA","non-obstructive coronary artery disease","coronary microvascular dysfunction","vasospastic angina","Prinzmetal angina","SCAD","spontaneous coronary artery dissection","myocardial infarction normal coronaries","cardiac MRI MINOCA","coronary function testing"],
related: ["angina-adult","acs-adult","takotsubo-cardiomyopathy","myocarditis","chest-pain-adult-approach","lipids-adult","tobacco-dependence","heart-disease-pregnancy","raynaud-phenomenon"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Persistent angina without obstructive CAD: consider microvascular dysfunction or vasospasm;${r(1)} invasive functional testing defines endotype (ESC 2024);${r(1)} CCBs first-line for vasospasm.${r(2)}</p>
<div class="glance">
<div><h4>Who</h4><p>Often women.</p></div>
<div><h4>Angio</h4><p>&lt; 50% stenosis.</p></div>
<div><h4>Types</h4><p>Microvascular, spasm.</p></div>
<div><h4>MINOCA</h4><p>Cardiac MRI.</p></div>
<div><h4>SCAD</h4><p>Conservative.</p></div>
<div><h4>Spasm</h4><p>CCB, nitrate.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Do not tell patients with ongoing angina and "normal coronaries" that nothing is wrong — treat risk factors and refer for further testing where symptoms persist ${LB.loc()}. Cardiac MRI and coronary function tests need referral ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Up to half of patients undergoing angiography for angina have non-obstructive arteries; they have higher risk of events and poor quality of life ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Impaired microvascular vasodilation (reduced coronary flow reserve, raised resistance), epicardial or microvascular spasm, SCAD (intramural haematoma), plaque erosion.${r(2)}</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Routine invasive testing vs empirical therapy; MINOCA definitions exclude myocarditis in some frameworks.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Exertional or rest angina, nocturnal/early-morning episodes (vasospasm), associated migraine/Raynaud; MINOCA — acute chest pain with troponin rise; SCAD — young/peripartum women, fibromuscular dysplasia.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Obstructive CAD missed, myocarditis, takotsubo, PE, aortic dissection, oesophageal spasm.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>CCTA/angiography to exclude obstruction; stress PET/CMR perfusion.${r(1)}</li><li>Invasive coronary function testing (CFR, IMR, acetylcholine provocation).${r(1)}</li><li>MINOCA: cardiac MRI early, IVUS/OCT for plaque/SCAD; ambulatory ECG for vasospasm.</li></ul>
` },

{ id: "staging", title: "Endotype tool", html: `
<p>Tick findings: the tool suggests endotype and therapy.</p>
<div class="calc" data-calc="inocacheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>All: risk factor control (smoking cessation, statin, BP, diabetes), lifestyle.</li><li>Microvascular angina: beta-blocker, ACEi, statin; ranolazine/CCB add-on ${LB.exp()}.</li><li>Vasospastic angina: CCB (high dose), long-acting nitrate; avoid non-selective beta-blockers.${r(2)}</li><li>MINOCA: treat cause; plaque disruption — DAPT + statin; SCAD — conservative, beta-blocker, avoid stenting unless ischaemia continues.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("amlodipine")}; ${dr("diltiazem")}; ${dr("nifedipine")}; ${dr("atorvastatin")}; ${dr("aspirin")}; ${dr("bisoprolol")}; ${dr("gtn")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Peripartum women: SCAD.</li><li>Cocaine/triptan use: vasospasm.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Woman, recurrent rest angina at 5 am, normal angiogram", "Vasospasm — CCB, nitrate"],["MI with normal coronaries", "MINOCA — cardiac MRI for cause"],["Postpartum woman with NSTEMI", "Suspect SCAD"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>MI, arrhythmia during spasm, recurrent SCAD, poor quality of life.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Symptom review, risk factor targets.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Angina or MI, non-obstructive coronaries", [F.s("Exclude mimics; CMR if MI"), F.a, F.d("Endotype?"), F.b([["Microvascular", F.e("BB/ACEi/statin ± ranolazine")], ["Vasospasm", F.e("CCB + nitrate")], ["SCAD", F.e("Conservative, BB")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["'Normal angiogram, reassure'", "Untreated disease", "Consider endotypes"],["Beta-blocker alone in vasospasm", "Worsens spasm", "CCB"],["Stenting SCAD routinely", "Propagation", "Conservative"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "What is MINOCA?", "MI with &lt; 50% coronary stenosis.")}
${qa("Intern/MO", "First-line for vasospastic angina?", "Calcium channel blocker.")}
${qa("Specialist", "Key MINOCA investigation?", "Cardiac MRI.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Vrints C, et al. 2024 ESC Guidelines for chronic coronary syndromes (PubMed 39210710) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/39210710/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">The ANOCA/INOCA dilemma considering the 2024 ESC CCS guidelines (PMC11508505) (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11508505/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">ACC. 2024 ESC CCS guidelines key points (via search summary). <a href="https://www.acc.org/latest-in-cardiology/ten-points-to-remember/2024/09/01/15/01/2024-esc-guidelines-for-ccs-esc-2024" target="_blank" rel="noopener">ACC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Endotype work-up, functional testing, CCB", "<span class='warn'>Search summary</span>", "ESC 2024"],["MINOCA definitions, SCAD", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "inocacheck"]], "qc")}
` }
]
});
