/* Commotio cordis — NEW (batch N-276, 22 Dec 2026). Related: arrest-adult, postarrest-child, sudden-cardiac-death-young, thoracic-trauma, post-cardiac-arrest-care, athletes-heart, athlete-cardiac-screening, sports-concussion, inherited-arrhythmia-syndromes, resuscitation-decisions. Sources: no search run for this topic this batch — content recalled from Maron BJ, Estes NAM. Commotio cordis (NEJM 2010), Link MS. Commotio cordis: ventricular fibrillation triggered by chest impact (Circ Arrhythm Electrophysiol 2012), US Commotio Cordis Registry survival data, NOCSAE ND200 chest protector standard (2018), AHA/ACC eligibility recommendations for competitive athletes (2015), marked. Calculator: commotiocalc. */
registerPage({
id: "commotio-cordis",
title: "Commotio cordis",
subtitle: "Sudden cardiac arrest (ventricular fibrillation) caused by a blunt, non-penetrating blow to the chest over the heart, without structural injury to the heart or chest wall. Mostly affects boys and young men (average age about 15) in sports involving projectiles: baseball and cricket balls, hockey pucks, lacrosse, martial arts and football; also playground blows. Mechanism: the impact must land directly over the heart during a narrow vulnerable window of about 10–30 ms on the upstroke of the T wave (repolarisation), at an impact velocity of about 40 mph (65 km/h). This triggers VF. A compliant, thin chest wall in young people makes it more likely. Features: collapse immediately or within seconds of the blow (sometimes a few steps first); pulseless VF. There may be no external bruising. Survival depends almost entirely on rapid CPR and defibrillation: survival exceeded 50% in recent series, and is higher with defibrillation within 3 minutes. Historically it was under 15%. Management: Immediate recognition: treat any athlete who collapses after a chest blow as being in cardiac arrest; Call for help, start CPR, and use an AED as soon as possible (standard ALS/PALS); After resuscitation: post-cardiac arrest care; ECG, echo, troponin (to exclude myocardial contusion and structural disease), cardiac MRI. Consider screening for an underlying channelopathy or cardiomyopathy if the blow was trivial; Return to play: individual decision with sports cardiology; many survivors return to sport. An ICD is generally not needed if no underlying heart disease is found; Prevention: AEDs and trained staff at sports venues and schools; emergency action plans; Age-appropriate softer \"safety\" balls; coaching technique (avoid using the chest to block balls); Chest protectors certified to the NOCSAE ND200 standard (2018), which are designed to reduce commotio cordis risk; older protectors did not prevent it;",
age: "Children, adolescents and young adults (mostly male)", specs: ["emerg","cardio","paeds"],
keywords: ["commotio cordis","chest blow ventricular fibrillation","sudden death sport baseball cricket ball","hockey puck chest impact","vulnerable window T wave upstroke","AED sports venue","chest protector NOCSAE ND200","blunt chest impact cardiac arrest","return to play after cardiac arrest","myocardial contusion differential","young athlete collapse after impact","emergency action plan sports"],
related: ["arrest-adult","postarrest-child","sudden-cardiac-death-young","post-cardiac-arrest-care","athletes-heart","athlete-cardiac-screening","sports-concussion","inherited-arrhythmia-syndromes"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">An athlete who collapses seconds after a ball or blow to the chest is in VF (commotio cordis) until proven otherwise — start CPR and use an AED immediately (survival &gt; 50% with rapid defibrillation); after resuscitation, exclude contusion and underlying heart disease; prevent with AEDs and emergency action plans at venues, safer balls, technique coaching and NOCSAE ND200 chest protectors.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Cause</h4><p>Chest blow.</p></div>
<div><h4>Rhythm</h4><p>VF.</p></div>
<div><h4>Window</h4><p>T-wave upstroke.</p></div>
<div><h4>Key</h4><p>CPR + AED fast.</p></div>
<div><h4>Prevent</h4><p>AEDs at venues.</p></div>
<div><h4>Protector</h4><p>ND200.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Cricket, football and khuru (dart) are popular in Bhutan — schools and sports grounds should have staff trained in CPR and access to an AED; any player collapsing after a chest impact needs immediate CPR and defibrillation ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare, preventable sudden death ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Mechanical stretch of myocardium during vulnerable repolarisation → VF (stretch-activated ion channels).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Return-to-play decisions; protector efficacy.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Immediate collapse after chest impact, pulseless.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Cardiac contusion, underlying cardiomyopathy/channelopathy, concussion, tension pneumothorax.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Post-ROSC ECG, troponin, echo, MRI; genetic/channelopathy work-up if trivial impact.</li></ul>
` },

{ id: "staging", title: "Commotio cordis response tool", html: `
<p>Enter times: the tool estimates urgency and post-event steps.</p>
<div class="calc" data-calc="commotiocalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>CPR + AED; post-arrest care; prevention.${r(2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Adrenaline per ALS if refractory VF; amiodarone per ALS.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: thin compliant chest; PALS.</li><li>Martial arts: chest strikes.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Cricketer hit in chest, collapses", "CPR, AED immediately"],["ROSC, wants to return to cricket", "Echo/MRI, sports cardiology, protector"],["Trivial blow caused VF", "Look for channelopathy/cardiomyopathy"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Death, hypoxic brain injury.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Cardiology; return-to-play assessment.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Collapse after chest impact", [F.s("Unresponsive, not breathing normally?"), F.a, F.d("Yes?"), F.b([["Yes", F.e("CPR + AED now")], ["No", F.e("Assess for injury, observe")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Assuming fainting/winded", "Delayed CPR", "Treat as arrest"],["No AED at venue", "Low survival", "Venue AEDs"],["Relying on old chest protectors", "False security", "ND200 certified"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Rhythm?", "Ventricular fibrillation.")}
${qa("Intern/MO", "Key determinant of survival?", "Time to defibrillation.")}
${qa("Specialist", "Vulnerable timing?", "Upstroke of T wave.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Maron BJ, Estes NAM. Commotio cordis (NEJM 2010) (recalled, not searched). <a href="https://pubmed.ncbi.nlm.nih.gov/20220188/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Link MS. Commotio cordis (Circ Arrhythm Electrophysiol 2012) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/22511661/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">Maron BJ, et al. AHA/ACC eligibility recommendations: commotio cordis (2015) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/26542659/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Mechanism, survival, prevention", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "commotiocalc"]], "qc")}
` }
]
});
