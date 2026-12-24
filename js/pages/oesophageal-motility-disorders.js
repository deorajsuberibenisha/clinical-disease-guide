/* Oesophageal motility disorders (spasm, hypercontractile oesophagus, ineffective motility) — NEW (batch N-328, 22 Dec 2026). Related: achalasia-dysphagia, oropharyngeal-dysphagia, eosinophilic-oesophagitis, gerd-adult, chest-pain-adult-approach, systemic-sclerosis, oesophageal-cancer-adult, globus-sensation, functional-dyspepsia, hiatus-hernia. Sources (search summaries): Yadlapati R et al. Chicago Classification v4.0 (Neurogastroenterol Motil 2021; PubMed 33373111 — 52 experts; OGJ outflow vs peristalsis disorders; no major/minor distinction; reduce overdiagnosis); Herbella 2021 commentary (may reduce POEM overtreatment); Sharma & Yadlapati review (PMC9380285 — management table); spastic disorder treatment uncertainty (PMC8098672). Symptoms, exclusions, opioid effect, drugs, botulinum/POEM, IEM-scleroderma recalled, marked. Calculator: oesmotcalc. */
registerPage({
id: "oesophageal-motility-disorders",
title: "Oesophageal motility disorders (spasm, hypercontractile oesophagus, ineffective motility)",
subtitle: "Disorders of oesophageal peristalsis or outflow diagnosed by high-resolution manometry (HRM) (via search summary). Chicago Classification v4.0 (2021; via search summary): Two groups: disorders of OGJ outflow (achalasia, OGJ outflow obstruction) and disorders of peristalsis (absent contractility, distal oesophageal spasm, hypercontractile/jackhammer oesophagus, ineffective motility); Aims to reduce over-diagnosis and over-treatment (e.g. POEM for manometric patterns alone); Recalled: Presentation: intermittent dysphagia to solids and liquids, chest pain mimicking angina, regurgitation; Always exclude cardiac disease, an obstructing lesion and eosinophilic oesophagitis (OGD with biopsies), and opioid-induced dysmotility; Treat reflux (PPI); Smooth-muscle relaxants (nifedipine, diltiazem, nitrates) and neuromodulators (amitriptyline, low-dose antidepressants); Botulinum injection or POEM for refractory spastic disorders; Ineffective motility: reflux control and posture; often linked to systemic sclerosis;",
age: "Adults (40+)", specs: ["gi","medicine"],
keywords: ["oesophageal motility disorder","distal oesophageal spasm","jackhammer oesophagus","hypercontractile oesophagus","ineffective oesophageal motility","high resolution manometry","Chicago classification v4","non-cardiac chest pain","dysphagia solids and liquids","opioid induced oesophageal dysfunction","POEM spastic","systemic sclerosis oesophagus"],
related: ["achalasia-dysphagia","oropharyngeal-dysphagia","eosinophilic-oesophagitis","gerd-adult","chest-pain-adult-approach","systemic-sclerosis","oesophageal-cancer-adult","globus-sensation","functional-dyspepsia","hiatus-hernia"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Intermittent dysphagia or angina-like chest pain with a normal heart and normal gastroscopy may be an oesophageal motility disorder — confirm with high-resolution manometry (Chicago v4.0), exclude eosinophilic oesophagitis, reflux and opioid effects, then use PPI, smooth-muscle relaxants or low-dose neuromodulators, reserving botulinum or POEM for refractory spastic disease.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Symptom</h4><p>Dysphagia, chest pain.</p></div>
<div><h4>Exclude</h4><p>Heart, EoE, lesion.</p></div>
<div><h4>Test</h4><p>HRM.</p></div>
<div><h4>Groups</h4><p>Outflow vs peristalsis.</p></div>
<div><h4>Drugs</h4><p>PPI, relaxant, TCA.</p></div>
<div><h4>Refractory</h4><p>Botox/POEM.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, endoscopy is available at JDWNRH and regional hospitals; manometry requires referral; rule out cardiac pain first ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Spastic disorders uncommon; ineffective motility common with reflux (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Imbalance of inhibitory (NO) and excitatory (cholinergic) innervation.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Which spastic patterns need invasive treatment.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Dysphagia, chest pain, regurgitation, heartburn.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Angina, achalasia, EoE, GORD, stricture, cancer.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>ECG/troponin as indicated, OGD + biopsies, barium swallow, HRM, pH study.</li></ul>
` },

{ id: "staging", title: "Motility tool", html: `
<p>Enter details: the tool suggests next steps.</p>
<div class="calc" data-calc="oesmotcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Pattern-directed, conservative first.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("omeprazole")}; ${dr("nifedipine")}; ${dr("diltiazem")}; ${dr("amitriptyline")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Chronic opioids: opioid-induced oesophageal dysfunction — reduce opioids.</li><li>Systemic sclerosis: aggressive reflux control.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Chest pain, normal angiogram", "OGD, HRM"],["Jackhammer with severe pain", "Relaxants/neuromodulator; consider POEM"],["Weak peristalsis with reflux", "PPI, posture"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Weight loss, aspiration, impaired quality of life.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Symptom review 2–3 months.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Dysphagia/chest pain, normal heart", [F.s("OGD + biopsies"), F.a, F.d("Structural/EoE?"), F.b([["Yes", F.e("Treat cause")], ["No", F.e("HRM → pattern-based care")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Missing cardiac pain", "MI", "Cardiac workup first"],["No biopsies", "Missed EoE", "Biopsy"],["POEM on pattern alone", "Overtreatment", "Correlate symptoms"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Gold-standard test?", "High-resolution manometry.")}
${qa("Intern/MO", "Must exclude?", "Cardiac pain, EoE.")}
${qa("Specialist", "Classification?", "Chicago v4.0.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Chicago Classification v4.0 (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/33373111/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Motility disorders review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9380285/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Spastic disorders review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8098672/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Classification", "<span class='warn'>Search summary</span>", "CCv4.0"],["Treatment", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "oesmotcalc"]], "qc")}
` }
]
});
