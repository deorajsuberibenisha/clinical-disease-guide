/* Blunt cardiac injury — NEW (batch N-378, 22 Dec 2026). Related: thoracic-trauma, rib-fractures, cardiac-tamponade, trauma-adult, arrhythmia-adult, aortic-aneurysm-dissection, haemothorax, pneumothorax-adult, shock-adult, chest-pain-adult-approach. Sources (search summaries): EAST practice management guideline — Screening for blunt cardiac injury (J Trauma Acute Care Surg 2012; PubMed 23114485 — ECG + troponin I, both normal rules out, echo for instability/arrhythmia, monitoring, sternal fracture, CT/MRI). Mechanisms, injury spectrum, signs, tamponade and arrhythmia management recalled, marked. Calculator: bcicalc. */
registerPage({
id: "blunt-cardiac-injury",
title: "Blunt cardiac injury",
subtitle: "EAST 2012 screening guideline (via search summary): admission ECG and troponin I for every patient with suspected blunt cardiac injury; BCI is ruled out only if both ECG and troponin I are normal — ECG alone is not enough; echocardiography is not a screening test but is indicated for haemodynamic instability or persistent new arrhythmia; new ECG abnormality — admit for continuous ECG monitoring; normal ECG with raised troponin — admit to monitored bed with serial troponin; isolated sternal fracture with normal ECG and troponin needs no monitoring; cardiac CT/MRI can separate acute MI from BCI. Recalled: mechanism — steering wheel, high-speed deceleration, falls, crush, kicks; spectrum — myocardial contusion, arrhythmias (sinus tachycardia, ectopics, AF, RBBB, VT/VF), valve or septal rupture, free wall rupture with tamponade, coronary artery dissection (LAD), commotio cordis; signs — chest wall bruising, sternal tenderness, unexplained hypotension, raised JVP; FAST for pericardial fluid; tamponade — pericardiocentesis/thoracotomy; treat arrhythmias per ACLS; monitor 24 h;",
age: "Adults and older children after chest trauma", specs: ["emerg","surg","cardio"],
keywords: ["blunt cardiac injury","BCI","myocardial contusion","cardiac contusion","steering wheel injury","sternal fracture heart","commotio cordis","troponin chest trauma","traumatic cardiac arrhythmia","cardiac rupture"],
related: ["thoracic-trauma","rib-fractures","cardiac-tamponade","trauma-adult","arrhythmia-adult","aortic-aneurysm-dissection","haemothorax","pneumothorax-adult","shock-adult","chest-pain-adult-approach"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">After a hard blow to the chest — steering wheel, fall, kick — any patient may have bruised or damaged heart muscle; get an ECG and troponin on arrival: if both are normal, significant cardiac injury is ruled out, but a new ECG change or raised troponin means 24 hours of heart monitoring with repeat troponin, and low blood pressure or a new persistent arrhythmia needs an echocardiogram and a look for tamponade or valve or wall rupture.${r(1,2)}</p>
<div class="glance">
<div><h4>Test</h4><p>ECG + troponin.</p></div>
<div><h4>Both normal</h4><p>Ruled out.</p></div>
<div><h4>Abnormal</h4><p>Monitor 24 h.</p></div>
<div><h4>Unstable</h4><p>Echo, FAST.</p></div>
<div><h4>Watch</h4><p>Arrhythmia.</p></div>
<div><h4>Sternal fracture</h4><p>Alone: no monitoring.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, mountain-road vehicle crashes are a common mechanism; ECG and troponin are available at district and referral hospitals — monitor abnormal cases and refer unstable patients to JDWNRH for echo and cardiothoracic input ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Reported in up to 20% of severe blunt chest trauma; most are minor contusions (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Compression between sternum and spine, deceleration and pressure surge cause myocardial bruising, conduction disturbance and structural rupture.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Choice and timing of troponin assay (high-sensitivity) and observation duration.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Chest pain, bruising, sternal tenderness.</li><li>Tachycardia, arrhythmias, hypotension out of proportion.</li><li>Tamponade — Beck triad; new murmur (valve rupture).</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Acute MI (cause of crash), tamponade, tension pneumothorax, aortic injury, haemorrhagic shock.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>12-lead ECG and troponin I on arrival.</li><li>FAST (pericardial view); CXR; CT chest.</li><li>Echo if unstable or persistent arrhythmia.</li></ul>
` },

{ id: "staging", title: "BCI tool", html: `
<p>Enter findings: the tool gives the disposition.</p>
<div class="calc" data-calc="bcicalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Both normal: no further cardiac work-up.${r(1,2)}</li><li>Abnormal ECG/troponin: continuous monitoring, serial troponin.</li><li>Arrhythmias: treat per ACLS; correct K/Mg.</li><li>Pump failure: inotropes; structural injury — cardiothoracic surgery.</li><li>Tamponade: pericardiocentesis as bridge, surgery.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("amiodarone_iv")} for ventricular arrhythmias; ${dr("adrenaline_arrest")} in arrest.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: commotio cordis — immediate CPR and defibrillation.</li><li>Elderly: consider primary MI causing crash.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Sternal fracture, normal ECG and troponin", "No monitoring needed for heart"],["New RBBB, troponin rising", "Monitor 24 h, echo if unstable"],["Hypotension, distended neck veins", "FAST — tamponade"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Arrhythmia, heart failure, tamponade, valve dysfunction, aneurysm.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Echo follow-up if structural injury.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Blunt chest trauma", [F.s("ECG + troponin"), F.a, F.d("Both normal?"), F.b([["Yes", F.e("BCI excluded")], ["No", F.e("Monitor; echo if unstable")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["ECG alone to clear", "Missed BCI", "Add troponin"],["Routine echo for all", "Low yield", "Echo for instability"],["Ignoring MI as cause of crash", "Missed ACS", "Consider"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Screening tests?", "ECG and troponin I.")}
${qa("Intern/MO", "When is echo indicated?", "Instability or persistent new arrhythmia.")}
${qa("Specialist", "Isolated sternal fracture with normal tests?", "No cardiac monitoring.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">EAST — Screening for blunt cardiac injury (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/23114485/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">EAST guideline page (via search summary). <a href="https://www.east.org/education-resources/practice-management-guidelines/details/blunt-cardiac-injury%2C-screening-for" target="_blank" rel="noopener">EAST</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Screening, echo, monitoring", "<span class='warn'>Search summary</span>", "EAST 2012"],["Spectrum, treatment", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "bcicalc"]], "qc")}
` }
]
});
