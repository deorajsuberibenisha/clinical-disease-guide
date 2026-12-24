/* Acquired haemophilia A — NEW (batch N-310, 22 Dec 2026). Related: haemophilia-vwd, bleeding-adult, coagulation-tests, rare-bleeding-disorders, pph-preg, thrombocytopenia-approach, sle-adult, heparin-induced-thrombocytopenia, itp, periprocedural-anticoagulation. Sources (search summaries): Tiede A et al. International recommendations on the diagnosis and treatment of acquired hemophilia A. Haematologica 2020 (PMC7327664 — consider AHA with bleeding + unexplained prolonged APTT, GRADE 1B; LA does not exclude; bypassing agents or rpFVIII); 2010 consensus (PMC2896368 — immunosuppression as soon as diagnosis confirmed); Italian consensus (PMC9068356). Epidemiology, bleeding pattern, mixing study, agents, emicizumab, mortality recalled, marked. Calculator: ahacalc. */
registerPage({
id: "acquired-haemophilia-a",
title: "Acquired haemophilia A",
subtitle: "A rare, life-threatening bleeding disorder caused by autoantibodies (inhibitors) against factor VIII, mostly in older adults (median age about 70) and postpartum women (recalled). Associations (recalled): about half idiopathic; the rest with autoimmune disease, malignancy, pregnancy or drugs. Bleeding pattern (recalled): unlike congenital haemophilia, it is extensive skin and soft-tissue bleeding, muscle haematomas and mucosal bleeding, rarely haemarthrosis. Diagnosis (via search summary; international recommendations, Tiede 2020): consider AHA whenever acute or recent bleeding comes with an unexplained prolonged APTT. Low FVIII with an inhibitor (Bethesda assay) confirms it. Lupus anticoagulant does not exclude AHA. Recalled: the mixing study fails to correct, especially after incubation; PT and platelets are normal. Treatment (via search summary): Bleeding: bypassing agents (rFVIIa, aPCC) or recombinant porcine FVIII; Start immunosuppression as soon as diagnosed to eradicate the inhibitor; Recalled: steroids ± cyclophosphamide or rituximab; emicizumab prophylaxis is increasingly used; Recalled: avoid invasive procedures and IM injections; tranexamic acid for mucosal bleeding; Recalled: screen for underlying malignancy; mortality is about 20%, often from infection on immunosuppression;",
age: "Older adults; postpartum women", specs: ["onc","medicine"],
keywords: ["acquired haemophilia A","factor VIII inhibitor autoantibody","isolated prolonged APTT bleeding","extensive bruising elderly","postpartum acquired haemophilia","Bethesda assay inhibitor titre","mixing study fails to correct","bypassing agents rFVIIa aPCC","recombinant porcine FVIII","emicizumab acquired","steroids cyclophosphamide rituximab inhibitor","soft tissue muscle haematoma"],
related: ["haemophilia-vwd","bleeding-adult","coagulation-tests","rare-bleeding-disorders","pph-preg","thrombocytopenia-approach","sle-adult","heparin-induced-thrombocytopenia","itp","periprocedural-anticoagulation"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">An older adult or postpartum woman with new extensive bruising or muscle bleeding and an isolated prolonged APTT has acquired haemophilia A until proven otherwise — measure FVIII and inhibitor titre, call haematology urgently, treat bleeding with bypassing agents (rFVIIa, aPCC) or porcine FVIII, start immunosuppression immediately, avoid invasive procedures, and search for an underlying cause.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Who</h4><p>Elderly, postpartum.</p></div>
<div><h4>Bleeds</h4><p>Skin, muscle.</p></div>
<div><h4>Lab</h4><p>Isolated ↑APTT.</p></div>
<div><h4>Confirm</h4><p>Low FVIII + inhibitor.</p></div>
<div><h4>Bleed Rx</h4><p>Bypassing agents.</p></div>
<div><h4>Eradicate</h4><p>Immunosuppression.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, FVIII assay and Bethesda testing may need referral; bypassing agents are scarce — discuss urgently with JDWNRH haematology, avoid IM injections and procedures, use tranexamic acid and start steroids ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>~1–1.5 per million/year (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>IgG autoantibody inhibits FVIII (non-linear type 2 kinetics); FVIII level underestimates bleeding risk.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Emicizumab vs bypassing agents; first-line immunosuppression choice.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Large bruises, compartment syndrome, haematuria, GI bleeding, post-procedural bleeding.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Anticoagulants, VWD, lupus anticoagulant, DIC, congenital haemophilia.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>APTT, PT, FBC, mixing study, FVIII, Bethesda titre, LA, malignancy screen.</li></ul>
` },

{ id: "staging", title: "AHA tool", html: `
<p>Enter results: the tool interprets.</p>
<div class="calc" data-calc="ahacalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Haemostasis + inhibitor eradication.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("prednisolone")}; ${dr("cyclophosphamide")}; ${dr("tranexamic_acid")}; rFVIIa/aPCC (specialist).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Postpartum: often remits; avoid cyclophosphamide if breastfeeding.</li><li>Elderly: infection risk on immunosuppression.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["APTT 80 s, bruising, on no drugs", "FVIII + inhibitor urgently"],["Planned surgery", "Delay; haemostatic cover"],["Thigh haematoma", "Bypassing agent; watch compartment"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Fatal haemorrhage, compartment syndrome, infection, thrombosis from bypassing agents.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>APTT/FVIII weekly until remission; relapse monitoring.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Bleeding + isolated prolonged APTT", [F.s("Mixing study, FVIII, inhibitor"), F.a, F.d("Low FVIII + inhibitor?"), F.b([["Yes", F.e("Bypassing agent + immunosuppression")], ["No", F.e("Other cause (VWD, LA, drugs)")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Ignoring isolated APTT", "Delayed diagnosis", "Always investigate"],["Procedures/IM injections", "Major bleeding", "Avoid"],["Using FVIII level for risk", "Unreliable", "Treat bleeding clinically"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Key lab?", "Isolated prolonged APTT.")}
${qa("Intern/MO", "Confirmatory test?", "FVIII level + Bethesda inhibitor.")}
${qa("Specialist", "Bleed treatment?", "rFVIIa, aPCC or porcine FVIII.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Tiede A et al. International recommendations on AHA (2020) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7327664/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Consensus recommendations AHA (2010) (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC2896368/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Italian consensus AHA (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9068356/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Diagnosis, bypassing", "<span class='warn'>Search summary</span>", "Tiede 2020"],["Epidemiology, regimens", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "ahacalc"]], "qc")}
` }
]
});
