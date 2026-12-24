/* Fever and petechial (non-blanching) rash in children — NEW (batch N-354, 22 Dec 2026). Related: meningitis-child, sepsis-child, itp, hsp-child, acute-lymphoblastic-leukaemia, child-abuse, fever-approach, rash-approach, easy-bruising-approach, lymphadenopathy-child. Sources (search summaries): NICE NG240 Bacterial meningitis and meningococcal disease (2024 — non-blanching petechial/purpuric rash mainly meningococcal; check whole body and conjunctivae; harder on dark skin; antipyretics mask ill appearance); NICE NG143 Fever in under 5s (consider meningococcal disease with fever + non-blanching rash; traffic light red; sepsis table); Meningitis Research Foundation GP booklet (most petechial rashes not meningococcal but need careful assessment); Arch Dis Child 2011 (petechial rash review); PMC1885352. Danger features, ceftriaxone timing, other causes, observation of low-risk well child recalled, marked. Calculator: petechcalc. */
registerPage({
id: "petechial-rash-child",
title: "Fever and petechial (non-blanching) rash in children",
subtitle: "A non-blanching rash with fever is \"red\" in the NICE traffic-light system, and meningococcal disease must be considered (NICE NG240, NG143). Check the whole body and the conjunctivae; the rash is harder to see on dark skin, and antipyretics can mask illness (via search summary). Recalled: Danger features: spreading rash, purpura over 2 mm, ill appearance, CRT over 3 s, high or low WBC, raised CRP; Give IV ceftriaxone without delay if any danger feature is present; Other causes: viral illness, forceful coughing or vomiting (petechiae in SVC distribution only), HSP, ITP, leukaemia, non-accidental injury; A well child with petechiae above the nipple line only and normal bloods may be observed for 4–6 hours by a senior;",
age: "Children and infants", specs: ["paeds","emerg","id"],
keywords: ["petechial rash child","non-blanching rash","meningococcal disease","purpura fever","NICE NG240","traffic light red","ceftriaxone meningococcal","glass test","SVC distribution petechiae","ITP child","HSP","leukaemia petechiae"],
related: ["meningitis-child","sepsis-child","itp","hsp-child","acute-lymphoblastic-leukaemia","child-abuse","fever-approach","rash-approach","easy-bruising-approach","lymphadenopathy-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A feverish child with a non-blanching rash has meningococcal disease until proven otherwise: if the rash is spreading or purpuric, or the child looks ill, has poor perfusion or abnormal blood tests, give IV/IM ceftriaxone immediately and escalate — only a well child with a few petechiae confined above the nipple line (e.g. after coughing or vomiting) and normal blood count and CRP may be observed for several hours by a senior clinician before discharge.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Status</h4><p>Red flag.</p></div>
<div><h4>Check</h4><p>Whole body, eyes.</p></div>
<div><h4>Ill/purpura</h4><p>Ceftriaxone now.</p></div>
<div><h4>Bloods</h4><p>FBC, CRP, culture.</p></div>
<div><h4>Low risk</h4><p>SVC only, well.</p></div>
<div><h4>Other</h4><p>ITP, HSP, ALL.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, give the first dose of ceftriaxone (or benzylpenicillin) at the BHU or hospital before referral if meningococcal disease is suspected — do not delay for transport ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Most children with petechiae do not have meningococcal disease (via search summary) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Endothelial damage and coagulopathy (meningococcal) vs low platelets vs mechanical.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Observation criteria.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Fever, rash, cold peripheries, leg pain, drowsiness, neck stiffness (late).</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Viral, mechanical (cough/vomit), HSP, ITP, leukaemia, NAI, other sepsis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FBC, CRP, blood culture, meningococcal PCR, coagulation, gas, glucose.</li></ul>
` },

{ id: "staging", title: "Petechial rash tool", html: `
<p>Enter findings: the tool estimates risk.</p>
<div class="calc" data-calc="petechcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Antibiotics, fluids, escalation; or observation if low risk.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("ceftriaxone")} (or ${dr("cefotaxime")} in neonates); ${dr("benzylpenicillin")} in community before transfer.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Infants under 3 months: lower threshold; add amoxicillin per local protocol.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Purpura + shock", "Ceftriaxone, fluid bolus, PICU"],["Petechiae, low platelets, well", "ITP vs leukaemia — film"],["Unexplained bruising pattern", "Safeguarding"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Septic shock, DIC, limb loss, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Public health notification; contact prophylaxis.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Fever + non-blanching rash", [F.s("Ill? spreading? purpura?"), F.a, F.d("Any danger feature?"), F.b([["Yes", F.e("Ceftriaxone now, escalate")], ["No", F.e("Bloods, senior observation 4–6 h")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Waiting for bloods", "Delay kills", "Antibiotics first if ill"],["Missing rash on dark skin", "Delay", "Check conjunctivae"],["Reassured by antipyretic response", "False comfort", "Reassess"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Traffic light colour?", "Red.")}
${qa("Intern/MO", "First antibiotic?", "Ceftriaxone.")}
${qa("Specialist", "Low-risk pattern?", "Well, SVC-distribution only, normal bloods.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NICE NG240 meningitis and meningococcal disease (via search summary). <a href="https://nice.org.uk/guidance/NG240/chapter/recommendations" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-2">NICE NG143 fever under 5s (via search summary). <a href="https://www.nice.org.uk/Guidance/Ng143/Chapter/Recommendations" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-3">Petechial rash in children review (via search summary). <a href="https://ep.bmj.com/content/early/2011/10/27/archdischild-2011-301019.full.pdf" target="_blank" rel="noopener">BMJ</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Recognition", "<span class='warn'>Search summary</span>", "NICE"],["Observation criteria", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "petechcalc"]], "qc")}
` }
]
});
