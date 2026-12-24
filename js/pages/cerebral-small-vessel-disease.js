/* Cerebral small vessel disease (white matter hyperintensities) — NEW (batch N-358, 22 Dec 2026). Related: stroke-adult, transient-ischaemic-attack, dementia-adult, mild-cognitive-impairment, cadasil, htn-adult, lipids-adult, falls-older-adults, cardiovascular-risk-assessment, ct-head-interpretation. Sources (search summaries): European Stroke Organisation guideline on covert cerebral small vessel disease (2021; PMC8370079 — little direct, mostly low-quality evidence; BP control recommended for covert SVD with hypertension; lower targets may slow progression; prioritised stroke, cognition, dementia, death); BP variability meta-analysis (OR 1.26 WMH); WMH and dementia meta-analyses (PMC9389939, PMC10357466); modified Fazekas mild 0–1 / moderate 2 / severe 3 cohort (PMC10543241); Wardlaw et al. Nat Rev Neurol 2015. Risk factors, no routine antiplatelet, cognitive/gait screen, genetic/mimics, microbleeds recalled, marked. Calculator: csvdcalc. */
registerPage({
id: "cerebral-small-vessel-disease",
title: "Cerebral small vessel disease (white matter hyperintensities)",
subtitle: "Covert small vessel disease (white matter hyperintensities, lacunes, microbleeds, often incidental on MRI) is linked to later stroke, cognitive decline, dementia, dependency and death (via search summary). ESO guideline (low-quality evidence): control BP in covert SVD with hypertension; lower targets may slow progression. Fazekas grades: 0–1 mild, 2 moderate, 3 severe. Recalled: Address vascular risk factors (smoking, diabetes, lipids, activity); No routine antiplatelet for covert SVD without stroke; Screen cognition, gait and mood; Young or severe disease: consider CADASIL or other genetic causes, and inflammatory mimics (MS); Microbleeds increase bleeding risk with antithrombotics;",
age: "Older adults", specs: ["neuro","medicine","rehab"],
keywords: ["cerebral small vessel disease","white matter hyperintensities","leukoaraiosis","Fazekas scale","lacunes","cerebral microbleeds","covert SVD","vascular cognitive impairment","incidental MRI brain","blood pressure control","CADASIL","gait disorder elderly"],
related: ["stroke-adult","transient-ischaemic-attack","dementia-adult","mild-cognitive-impairment","cadasil","htn-adult","lipids-adult","falls-older-adults","cardiovascular-risk-assessment","ct-head-interpretation"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">White matter hyperintensities, lacunes and microbleeds on brain MRI — often found incidentally in older people — mark cerebral small vessel disease, which raises the risk of stroke, cognitive decline, falls and dementia: treat blood pressure carefully (lower targets may slow progression), stop smoking, manage diabetes and lipids, encourage activity, check cognition, gait and mood, avoid starting antiplatelets just for the scan finding, and think of genetic causes (CADASIL) or MS when the disease is severe or the patient is young.${r(1,2,3)}</p>
<div class="glance">
<div><h4>MRI</h4><p>WMH, lacunes.</p></div>
<div><h4>Risk</h4><p>Stroke, dementia.</p></div>
<div><h4>Key</h4><p>BP control.</p></div>
<div><h4>Grade</h4><p>Fazekas 0–3.</p></div>
<div><h4>No</h4><p>Routine aspirin.</p></div>
<div><h4>Young</h4><p>CADASIL, MS.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, uncontrolled hypertension is common and salt intake (suja, preserved foods) high — an incidental small vessel disease finding is a strong reason to control BP and reduce salt ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>WMH increase with age and hypertension (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Arteriolosclerosis, endothelial dysfunction, hypoperfusion, blood-brain barrier leak; amyloid angiopathy (lobar microbleeds).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Optimal BP target.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Often silent; slowed processing, executive dysfunction, gait apraxia, urinary urgency, depression.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>MS, CADASIL, vasculitis, migraine-related, radiation change.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>BP (ambulatory), glucose, lipids; cognitive testing; genetics if young/family history.</li></ul>
` },

{ id: "staging", title: "SVD tool", html: `
<p>Enter findings: the tool suggests priorities.</p>
<div class="calc" data-calc="csvdcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Vascular risk control.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Antihypertensives (e.g. ${dr("amlodipine")}); ${dr("atorvastatin")} per CV risk; antiplatelet (${dr("aspirin")}) only after ischaemic stroke/TIA.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Many microbleeds + AF: weigh anticoagulation bleeding risk.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Age 40, confluent WMH, migraine", "Consider CADASIL (NOTCH3)"],["Patient anxious after report", "Explain, risk-factor plan"],["Lobar microbleeds", "Amyloid angiopathy — caution antithrombotics"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Stroke, dementia, falls, depression.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>BP and cognition reviews.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("WMH on MRI", [F.s("Grade, age, symptoms"), F.a, F.d("Young or atypical?"), F.b([["Yes", F.e("Genetic/inflammatory work-up")], ["No", F.e("Vascular risk control; cognition, gait")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Starting aspirin for WMH", "Bleeding", "Only after stroke/TIA"],["Ignoring BP", "Progression", "Treat"],["Missing CADASIL", "Family risk", "Age/pattern"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Grading scale?", "Fazekas.")}
${qa("Intern/MO", "Key treatment?", "BP control.")}
${qa("Specialist", "Young + temporal pole WMH?", "CADASIL.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ESO covert SVD guideline (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8370079/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">WMH and dementia meta-analysis (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9389939/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Small vessel disease review (via search summary). <a href="https://link.springer.com/10.1038/nrneurol.2015.10" target="_blank" rel="noopener">Nat Rev Neurol</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["BP, outcomes", "<span class='warn'>Search summary</span>", "ESO"],["Antiplatelet, genetics", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "csvdcalc"]], "qc")}
` }
]
});
