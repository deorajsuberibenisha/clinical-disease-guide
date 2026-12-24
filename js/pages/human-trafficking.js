/* Human trafficking: recognition and response in health care — NEW (batch N-347, 22 Dec 2026). Related: intimate-partner-violence, child-abuse, assault-medicolegal, ptsd-adult, sti-adult, tb-adult, substance-use-adult, depression-adult, occupational-health, travel-medicine. Sources (search summaries): AAFP 2019 Human trafficking: how family physicians can recognize and assist victims (afp/2019/0815/p202 — risk factors; behaviours; recruited by known person; rarely disclose); National Human Trafficking Hotline medical exam indicators (unexplained injuries, foreign bodies, genital trauma, substance use; non-exhaustive); Baylor HEAR toolkit (patient, non-judgemental; avoid companion interpreter); Massachusetts Medical Society guidebook; NLADA indicators; PMC10265360; reporting varies for adults. Safety approach, health needs, child safeguarding recalled, marked. Calculator: traffickcalc. */
registerPage({
id: "human-trafficking",
title: "Human trafficking: recognition and response in health care",
subtitle: "People trafficked for labour or sexual exploitation often contact health services but rarely disclose (via search summary). Via search summary: Indicators: unexplained injuries, genital trauma, retained foreign bodies, substance use, a companion who controls money, documents or talking, recent migration, homeless youth, clothing unsuitable for the setting; Response: trauma-informed, non-judgemental; see the patient alone with a professional interpreter (never the companion); Know local referral pathways; Recalled: Safety first; don't push for disclosure; offer information discreetly; Treat STIs, TB, malnutrition, mental health (PTSD, depression); pregnancy care; Children under 18: always a safeguarding referral;",
age: "Adults and children (any sex; migrants and young people at higher risk)", specs: ["medicine","emerg","psych","ph"],
keywords: ["human trafficking","modern slavery","labour exploitation","sex trafficking","controlling companion","trauma-informed care","professional interpreter","safeguarding child trafficking","red flags trafficking","migrant worker health","PTSD survivor","referral pathway trafficking"],
related: ["intimate-partner-violence","child-abuse","assault-medicolegal","ptsd-adult","sti-adult","tb-adult","substance-use-adult","depression-adult","occupational-health","travel-medicine"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A patient accompanied by someone who answers for them, holds their documents, or will not leave the room — with unexplained injuries, repeated STIs or pregnancies, or work-related injuries and poor living conditions — may be trafficked: find a way to see them alone with a professional interpreter, ask gentle open questions without pressing for disclosure, treat their health needs, discreetly offer help and contacts, follow your local referral pathway, and always make a safeguarding referral for children.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Clue</h4><p>Controlling companion.</p></div>
<div><h4>See</h4><p>Alone.</p></div>
<div><h4>Interpreter</h4><p>Professional.</p></div>
<div><h4>Approach</h4><p>Trauma-informed.</p></div>
<div><h4>Child</h4><p>Safeguard always.</p></div>
<div><h4>Know</h4><p>Referral pathway.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, young people recruited for overseas jobs and migrant labourers can be exploited; the RENEW and police women and child protection units and the NCWC are referral points ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Most victims are recruited by someone they know (via search summary) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Control by debt, threats, document confiscation; chronic trauma.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Mandatory reporting for adults varies.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Injuries, STIs, pregnancy, malnutrition, occupational injury, PTSD, substance use.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Intimate partner violence, labour dispute, smuggling (consensual).</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>As clinically indicated: STI/HIV, pregnancy, TB, nutrition, injuries documented.</li></ul>
` },

{ id: "staging", title: "Trafficking indicator tool", html: `
<p>Tick indicators: the tool suggests a response.</p>
<div class="calc" data-calc="traffickcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Safety, care, referral.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Treat findings; emergency contraception and PEP after sexual assault.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: mandatory safeguarding.</li><li>Pregnant patients: antenatal care, safety.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Imminent danger", "Police/emergency services"],["Companion refuses to leave", "Use routine 'private exam' policy"],["Adult declines help", "Respect; give discreet contacts"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>PTSD, chronic illness, re-trafficking.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Trauma-informed continuity; mental health care.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Concerning indicators", [F.s("See alone; interpreter"), F.a, F.d("Child or imminent danger?"), F.b([["Yes", F.e("Safeguarding / police")], ["No", F.e("Care, discreet info, referral if consents")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Companion interpreting", "Silencing", "Professional interpreter"],["Pressing disclosure", "Danger, mistrust", "Trauma-informed"],["No pathway knowledge", "Missed help", "Know contacts"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Key red flag?", "Controlling companion.")}
${qa("Intern/MO", "Interpreter?", "Professional, not companion.")}
${qa("Specialist", "Child victim?", "Always safeguarding.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">AAFP human trafficking (via search summary). <a href="https://www.aafp.org/pubs/afp/issues/2019/0815/p202.html" target="_blank" rel="noopener">AAFP</a></li>
<li id="ref-2">HEAR toolkit (via search summary). <a href="https://www.bcm.edu/sites/default/files/2021-03/hear-toolkit.pdf" target="_blank" rel="noopener">Baylor</a></li>
<li id="ref-3">Massachusetts Medical Society guidebook (via search summary). <a href="https://www.massmed.org/Patient-Care/Health-Topics/Violence-Intervention-and-Prevention/Human-Trafficking-(pdf)/" target="_blank" rel="noopener">MMS</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Indicators, approach", "<span class='warn'>Search summary</span>", "AAFP/toolkits"],["Health needs, Bhutan contacts", "<span class='warn'>Recalled</span>", "Verify locally"],["Calculator", "<span class='pass'>Tested</span>", "traffickcalc"]], "qc")}
` }
]
});
