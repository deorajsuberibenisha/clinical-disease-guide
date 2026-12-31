/* Blunt traumatic aortic injury — NEW (batch N-380, 22 Dec 2026). Related: thoracic-trauma, aortic-aneurysm-dissection, trauma-adult, rib-fractures, haemothorax, blunt-cardiac-injury, shock-adult, chest-xray-interpretation, tracheobronchial-injury, pulmonary-contusion. Sources (search summaries): SVS clinical practice guidelines for BTAI 2011 (expectant grade I, urgent TEVAR II–IV; PMC6434345, PMC8043807); Endovascular Today Nov 2026 panel on the new SVS BTAI guideline (no TEVAR for grade 2, delayed TEVAR > 24 h for stable grade 3, expedite if unstable); UTHealth initial management (BP control). Mechanism, site, CXR signs, CTA, grades, beta-blocker targets, follow-up recalled, marked. Calculator: btaicalc. */
registerPage({
id: "traumatic-aortic-injury",
title: "Blunt traumatic aortic injury",
subtitle: "SVS guidance (via search summary): grade I (intimal tear) — expectant management with blood pressure control, most heal; 2011 SVS — urgent TEVAR for grades II–IV; newer SVS guideline (reported Nov 2026) — TEVAR no longer supported for grade 2; for stable grade 3, delay TEVAR beyond 24 hours to treat other injuries, timing by patient condition; expedite repair if unstable from the aortic injury; treatment begins with blood pressure control. Recalled: high-speed deceleration (head-on/side crashes, falls); most at aortic isthmus distal to left subclavian; most die at scene; CXR — widened mediastinum, loss of aortic knob, left apical cap, tracheal/NG deviation to right, left haemothorax, first rib fracture; CT angiography diagnostic; SVS grades — I intimal tear, II intramural haematoma, III pseudoaneurysm, IV rupture; anti-impulse therapy — beta-blocker (esmolol/labetalol) to heart rate < 100 and SBP about 100–120 if other injuries allow; avoid hypertension; TEVAR preferred over open repair; follow-up CT;",
age: "Adults (and adolescents) after high-energy trauma", specs: ["surg","emerg","cardio"],
keywords: ["traumatic aortic injury","blunt aortic injury","BTAI","aortic transection","aortic isthmus injury","widened mediastinum trauma","TEVAR trauma","aortic pseudoaneurysm trauma","deceleration injury aorta","aortic rupture trauma"],
related: ["thoracic-trauma","aortic-aneurysm-dissection","trauma-adult","rib-fractures","haemothorax","blunt-cardiac-injury","shock-adult","chest-xray-interpretation","tracheobronchial-injury","pulmonary-contusion"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">After a high-speed crash or fall, a torn aorta (usually just beyond the left subclavian artery) kills most victims at the scene; survivors may show a widened mediastinum on chest X-ray — get CT angiography, control heart rate and blood pressure with a beta-blocker unless bleeding elsewhere prevents it, observe minor intimal tears, and repair larger injuries with an endovascular stent graft (TEVAR), urgently if unstable and often after other injuries are treated if stable.${r(1,2)}</p>
<div class="glance">
<div><h4>Mechanism</h4><p>Deceleration.</p></div>
<div><h4>CXR</h4><p>Wide mediastinum.</p></div>
<div><h4>Diagnose</h4><p>CT angiography.</p></div>
<div><h4>First</h4><p>Control HR/BP.</p></div>
<div><h4>Grade I</h4><p>Observe.</p></div>
<div><h4>Repair</h4><p>TEVAR.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, TEVAR is not available in-country; for a suspected aortic injury, start anti-impulse therapy when bleeding is controlled and arrange urgent referral abroad through the medical referral system while treating other injuries ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Second commonest cause of death in blunt trauma; about 80% die before hospital (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Mobile arch and fixed descending aorta shear at the ligamentum arteriosum during deceleration.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Treatment of grade 2 and timing of TEVAR for grade 3 (new SVS guidance).${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Often masked; chest/back pain, dyspnoea.</li><li>Upper-limb hypertension or pulse differential, interscapular murmur.</li><li>Shock if rupture.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Mediastinal venous haematoma, sternal fracture haematoma, aortic dissection (non-traumatic), cardiac injury.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>CXR: widened mediastinum, obscured knob, apical cap, tracheal shift.</li><li>CT angiography (definitive).</li><li>TOE if CT unavailable/unstable in theatre.</li></ul>
` },

{ id: "staging", title: "Aorta tool", html: `
<p>Enter grade and status: the tool suggests management.</p>
<div class="calc" data-calc="btaicalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Resuscitate; avoid hypertension.${r(1,2)}</li><li>Anti-impulse: esmolol/labetalol to HR &lt; 100, SBP ≈ 100–120 (if no TBI/bleeding contraindication).</li><li>Grade I: medical, repeat CT.</li><li>Grade III: TEVAR (often delayed &gt; 24 h if stable).</li><li>Grade IV/unstable: emergency TEVAR.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("labetalol")}; ${dr("metoprolol")}; analgesia.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>TBI: balance BP control against cerebral perfusion.</li><li>Young patients: long-term graft surveillance.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Grade III with splenic bleeding", "Control haemorrhage first, then anti-impulse, TEVAR when stable"],["Grade I tear", "BP control, repeat CTA"],["Free rupture, shock", "Emergency TEVAR/open"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Rupture, paraplegia, stroke, left arm ischaemia (subclavian coverage), endoleak.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>CT surveillance after TEVAR or medical management.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("High-energy chest trauma", [F.s("CXR, CTA"), F.a, F.d("Aortic injury grade?"), F.b([["I", F.e("BP control, repeat CT")], ["III–IV", F.e("TEVAR (timing by stability)")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Normal supine CXR reassures", "Missed injury", "CTA for mechanism"],["Uncontrolled hypertension", "Rupture", "Anti-impulse therapy"],["Beta-blocker in haemorrhagic shock", "Collapse", "Control bleeding first"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest site?", "Aortic isthmus.")}
${qa("Intern/MO", "Diagnostic test?", "CT angiography.")}
${qa("Specialist", "Grade I management?", "Blood pressure control, observation.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">SVS BTAI guideline panel, Endovascular Today 2026 (via search summary). <a href="https://evtoday.com/articles/2026-nov/panel-discussion-applying-the-svs-blunt-thoracic-aortic-injury-guidelines-in-practice" target="_blank" rel="noopener">EVT</a></li>
<li id="ref-2">Blunt thoracic aortic injury review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6434345/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Grade-based management, TEVAR timing", "<span class='warn'>Search summary</span>", "SVS 2011, 2026"],["CXR signs, BP targets", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "btaicalc"]], "qc")}
` }
]
});
