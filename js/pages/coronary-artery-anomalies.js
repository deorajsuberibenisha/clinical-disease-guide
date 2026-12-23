/* Coronary artery anomalies and myocardial bridging — NEW (batch N-276, 22 Dec 2026). Related: sudden-cardiac-death-young, athletes-heart, athlete-cardiac-screening, chest-pain-child, syncope-child, angina-adult, chd-child, achd-adult, cardiac-stress-testing, inoca-minoca. Sources: no search run for this topic this batch — content recalled from Stout KK, et al. 2018 AHA/ACC adult congenital heart disease guideline (AAOCA recommendations), Molossi S, et al. AAOCA consensus (Houston, 2020), Corban MT, et al. myocardial bridging (JACC 2014), Brothers JA, et al. AATS expert consensus on AAOCA (2017), marked. Calculator: coranomcalc. */
registerPage({
id: "coronary-artery-anomalies",
title: "Coronary artery anomalies and myocardial bridging",
subtitle: "Congenital variations in the origin, course or structure of the coronary arteries. Found in about 1% of angiograms or CTs. Most are benign, but some cause ischaemia, syncope or sudden cardiac death, especially in young athletes during exertion. High-risk anomalies: Anomalous aortic origin of a coronary artery (AAOCA) with an interarterial course between the aorta and pulmonary artery, particularly the left coronary from the right sinus (higher risk) or the right coronary from the left sinus. Intramural course and slit-like ostium add risk; Anomalous left coronary artery from the pulmonary artery (ALCAPA, Bland–White–Garland): presents in infancy with heart failure, mitral regurgitation and infarct pattern on the ECG; adults with collaterals may present with sudden death or angina; Large coronary artery fistulae (steal, volume overload); Myocardial bridging: a segment of a coronary artery (usually the mid left anterior descending) runs through the myocardium and is compressed in systole. Common at autopsy (up to a third) and mostly benign; occasionally causes angina, ischaemia (especially with hypertrophy or tachycardia), arrhythmias, or ACS. Presentation: exertional chest pain, syncope (especially during exercise), palpitations, sudden cardiac arrest in young people; often an incidental finding on CT. Investigations: coronary CT angiography is the test of choice to define the anatomy (origin, course, intramural segment, ostial shape); cardiac MRI; functional stress testing (stress imaging, exercise ECG); invasive angiography with IVUS or FFR in selected cases. Management (AHA/ACC 2018 adult congenital heart disease guidelines, recalled): Surgical repair (unroofing, reimplantation, or bypass) for AAOCA with an interarterial course and ischaemic symptoms, documented ischaemia, or aborted sudden death; also generally for anomalous left from the right sinus even if asymptomatic in young people (expert-centre decision); ALCAPA: surgical reimplantation once diagnosed; Myocardial bridging: beta-blockers or non-dihydropyridine calcium channel blockers (reduce heart rate and compression); avoid nitrates (worsen symptoms); surgical unroofing or bypass for refractory cases. Stenting is generally avoided (fracture, perforation); Sports participation: individual assessment by sports cardiology; restrict competitive sport in high-risk unrepaired anomalies;",
age: "Children and young adults (any age)", specs: ["cardio","paeds"],
keywords: ["coronary artery anomalies","anomalous aortic origin coronary artery AAOCA","interarterial course coronary","ALCAPA Bland White Garland","myocardial bridging LAD","sudden cardiac death young athletes coronary anomaly","coronary CT angiography anomaly","unroofing surgery coronary","exertional syncope young","coronary artery fistula","nitrates worsen myocardial bridge","sports cardiology clearance"],
related: ["sudden-cardiac-death-young","athletes-heart","athlete-cardiac-screening","chest-pain-child","syncope-child","angina-adult","chd-child","achd-adult","cardiac-stress-testing","inoca-minoca"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Most coronary anomalies are benign, but anomalous aortic origin with an interarterial course (especially left from the right sinus) and ALCAPA can cause exertional ischaemia, syncope and sudden death in the young; define anatomy with coronary CT, test for ischaemia, and refer for surgical repair when high-risk; treat symptomatic myocardial bridging with beta-blockers (avoid nitrates).${r(1,2,3)}</p>
<div class="glance">
<div><h4>Danger</h4><p>Interarterial.</p></div>
<div><h4>Worst</h4><p>Left from right.</p></div>
<div><h4>Infant</h4><p>ALCAPA.</p></div>
<div><h4>Test</h4><p>Coronary CT.</p></div>
<div><h4>Fix</h4><p>Unroofing.</p></div>
<div><h4>Bridge</h4><p>Beta-blocker.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Young Bhutanese athletes (archery, football) with exertional syncope or chest pain need ECG and echo; coronary CT is available at JDWNRH, and suspected high-risk anomalies need referral abroad for surgical assessment ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare but important cause of sudden death ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Compression of interarterial/intramural segment during exercise (aortic expansion), slit-like ostium.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Surgery for asymptomatic anomalies; sport restrictions.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Exertional chest pain, syncope, arrhythmia, sudden death; infant heart failure (ALCAPA).</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>HCM, ARVC, channelopathies, myocarditis, atherosclerotic CAD.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Coronary CT, stress imaging, MRI, invasive angiography/IVUS.</li></ul>
` },

{ id: "staging", title: "Coronary anomaly risk tool", html: `
<p>Tick findings: the tool estimates risk and next steps.</p>
<div class="calc" data-calc="coranomcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Surgery for high-risk; medical for bridging.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("bisoprolol")} (bridging); avoid nitrates in bridging; antiplatelet as indicated.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Infants: ALCAPA — heart failure, urgent surgery.</li><li>Athletes: sports cardiology assessment.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["15-year-old faints while running; CT shows left coronary from right sinus, interarterial", "Restrict sport, surgical referral"],["Incidental right from left sinus, asymptomatic adult", "Ischaemia testing; individualised"],["Angina, mid-LAD bridge on CT", "Beta-blocker; avoid nitrates"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Sudden death, MI, heart failure.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Post-surgery stress testing; return-to-sport decisions.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Exertional syncope/chest pain in young", [F.s("ECG, echo → coronary CT"), F.a, F.d("High-risk anomaly?"), F.b([["Yes", F.e("Restrict sport, surgical repair")], ["No", F.e("Other causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Normal resting ECG = reassurance", "Missed anomaly", "Image if exertional syncope"],["Nitrates for bridging", "Worse ischaemia", "Beta-blocker"],["Stenting bridges", "Fracture/perforation", "Avoid"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Highest-risk course?", "Interarterial.")}
${qa("Intern/MO", "Imaging of choice?", "Coronary CT angiography.")}
${qa("Specialist", "Infant anomaly causing heart failure?", "ALCAPA.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Stout KK, et al. 2018 AHA/ACC adult congenital heart disease guideline (recalled, not searched). <a href="https://pubmed.ncbi.nlm.nih.gov/30121239/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Brothers JA, et al. AATS expert consensus: AAOCA (2017) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/28411677/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">Corban MT, et al. Myocardial bridging (JACC 2014) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/24726611/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Anomaly types, imaging, surgery", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "coranomcalc"]], "qc")}
` }
]
});
