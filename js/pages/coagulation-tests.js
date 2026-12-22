/* Coagulation tests (PT/INR, APTT, fibrinogen) interpretation — NEW (batch N-158, 22 Dec 2026). Related: bleeding-adult, dic-adult, warfarin-inr-management, doac-management, heparin-induced-thrombocytopenia, antiphospholipid-syndrome, vitamin-k-deficiency-bleeding, cirrhosis-adult, fbc-interpretation, thrombocytopenia-approach. Sources (search summaries): Mixing study reviews (PMC9986643; Semin Thromb Hemost 2023;49:571; Labcorp abnormal screening results; ACP MKSAP 2024): correction = factor deficiency, non-correction = inhibitor; lupus anticoagulant — prolonged APTT not correcting, confirm with low-phospholipid tests; immediate correction then prolongation after incubation = factor VIII inhibitor; factor XI deficiency — sustained correction; isolated long APTT = heparin, inhibitor or intrinsic deficiency; fibrinogen/dysfibrinogenaemia prolongs APTT; no standard definition of correction. Pattern table and normal ranges recalled, marked. Calculator: coagcalc. */
registerPage({
id: "coagulation-tests",
title: "Coagulation tests (PT/INR, APTT, fibrinogen) interpretation",
subtitle: "Use the pattern of prothrombin time (PT/INR), activated partial thromboplastin time (APTT), fibrinogen and platelets to narrow the cause: warfarin, liver disease or vitamin K deficiency (long PT), heparin, haemophilia or lupus anticoagulant (long APTT), DIC or massive bleeding (both long, low fibrinogen). A mixing study separates factor deficiency from an inhibitor.",
age: "Adults and children", specs: ["medicine","emerg","onc"],
keywords: ["coagulation screen","clotting screen","PT","INR","APTT","prolonged APTT","mixing study","fibrinogen","lupus anticoagulant","clotting tests","coagulopathy"],
related: ["bleeding-adult","dic-adult","warfarin-inr-management","doac-management","heparin-induced-thrombocytopenia","antiphospholipid-syndrome","vitamin-k-deficiency-bleeding","cirrhosis-adult","fbc-interpretation","thrombocytopenia-approach"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Isolated long APTT: heparin, inhibitor (lupus anticoagulant, factor VIII inhibitor) or intrinsic factor deficiency (VIII, IX, XI, XII).${r(1,3)} Mixing: corrects → deficiency; does not correct → inhibitor.${r(1,2)}</p>
<div class="glance">
<div><h4>PT/INR</h4><p>Extrinsic (VII).</p></div>
<div><h4>APTT</h4><p>Intrinsic.</p></div>
<div><h4>Both</h4><p>Common/DIC/liver.</p></div>
<div><h4>Fibrinogen</h4><p>Low in DIC.</p></div>
<div><h4>Mix</h4><p>Deficiency vs inhibitor.</p></div>
<div><h4>Sample</h4><p>Citrate, filled.</p></div>
</div>
${box("bt", "Bhutan note", `<p>PT/INR and APTT are available at district and regional hospitals; fibrinogen, mixing studies and factor assays mainly at JDWNRH ${LB.loc()}. Snakebite coagulopathy — use the 20-minute whole blood clotting test where labs are limited ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Normal values", html: `
${tbl(["Test", "Typical normal"], [["PT", "11–14 s (INR 0.8–1.2)"],["APTT", "25–35 s"],["Fibrinogen", "1.5–4 g/L"],["Platelets", "150–400 × 10⁹/L"]])}
<p>Ranges ${LB.exp("LAB-DEPENDENT")}.</p>
` },

{ id: "patho", title: "Mechanism", html: `
<p>PT tests factors VII, X, V, II and fibrinogen; APTT tests XII, XI, IX, VIII, X, V, II and fibrinogen. Factor XII deficiency and lupus anticoagulant prolong APTT without bleeding ${LB.exp()}.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>No standard definition of a 'corrected' mix; labs use different indices.${r(2)}</p>
` },

{ id: "presentation", title: "Patterns", html: `
${tbl(["PT", "APTT", "Fibrinogen / platelets", "Think of"], [["Long", "Normal", "Normal", "Warfarin, vitamin K deficiency, early liver disease, factor VII deficiency"],["Normal", "Long", "Normal", "Heparin, haemophilia A/B, factor XI/XII deficiency, lupus anticoagulant, von Willebrand (sometimes)"],["Long", "Long", "Normal", "Liver disease, vitamin K deficiency (severe), DOACs, factor X/V/II deficiency"],["Long", "Long", "Low fibrinogen, low platelets, high D-dimer", "DIC, massive transfusion, snake venom"],["Normal", "Normal", "Normal", "Platelet function, von Willebrand, factor XIII, vascular"]])}
<p>Patterns ${LB.exp("STANDARD")}; isolated APTT causes per reviews.${r(1,3)}</p>
` },

{ id: "ddx", title: "When to test", html: `
<ul><li>Bleeding, before invasive procedures with bleeding history, liver disease, sepsis/DIC, anticoagulant monitoring, snakebite.</li><li>Routine pre-operative screening without history has little value ${LB.exp()}.</li></ul>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Repeat on a correctly filled citrate tube (not from heparinised line).</li><li>Mixing study 1:1 immediate and after incubation.${r(2)}</li><li>Lupus anticoagulant (dRVVT), factor assays, von Willebrand screen, D-dimer, anti-Xa level for heparin/DOAC.</li></ul>
` },

{ id: "staging", title: "Coag tool", html: `
<p>Enter results: the tool gives the pattern and next test.</p>
<div class="calc" data-calc="coagcalc"></div>
` },

{ id: "manage", title: "Management link", html: `
<ul><li>Bleeding on warfarin: vitamin K + PCC; DOAC: see doac-management.</li><li>DIC: treat cause; platelets, cryoprecipitate (fibrinogen &lt; 1.5 g/L), FFP if bleeding ${LB.exp()}.</li><li>Liver disease: INR does not predict bleeding well; viscoelastic testing if available.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("vitamin_k")}; ${dr("tranexamic_acid")}; ${dr("desmopressin")} (mild haemophilia A, von Willebrand type 1).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Neonates: physiological low vitamin K factors; vitamin K at birth.</li><li>Pregnancy: fibrinogen rises (4–6 g/L) — a 'normal' 2 g/L at delivery is low.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Isolated long APTT before surgery, no bleeding history", "Mix: no correction → lupus anticoagulant (thrombosis, not bleeding risk)"],["Bleeding boy, long APTT, corrects", "Factor VIII/IX assays — haemophilia"],["Sepsis, low platelets, low fibrinogen", "DIC"]])}
` },

{ id: "complications", title: "Pitfalls", html: `
<p>Under-filled citrate tube (falsely long); heparin contamination; reading APTT on DOACs as reliable.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Refer unexplained factor deficiency or inhibitor to haematology.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Prolonged clotting test", [F.s("Repeat, check drugs/heparin"), F.a, F.d("Which test is long?"), F.b([["APTT alone", F.e("Mix: corrects → factor assays; not → lupus anticoagulant/inhibitor")], ["PT ± APTT", F.e("Warfarin, liver, vitamin K, DIC (fibrinogen, platelets)")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["FFP for long APTT from lupus anticoagulant", "Unneeded transfusion", "Mixing study"],["Sample from heparinised line", "False result", "Peripheral venepuncture"],["Ignoring low fibrinogen", "Uncontrolled bleeding", "Measure fibrinogen in bleeding"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which test monitors warfarin?", "PT/INR.")}
${qa("Intern/MO", "Isolated long APTT causes?", "Heparin, haemophilia, factor XI/XII deficiency, lupus anticoagulant.")}
${qa("Specialist", "Mix corrects then prolongs after incubation?", "Time-dependent inhibitor — factor VIII inhibitor.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Mixing studies in coagulation (PMC9986643) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9986643" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Mixing studies review. Semin Thromb Hemost 2023;49:571–579 (via search summary). <a href="https://thieme-connect.com/products/ejournals/html/10.1055/s-0042-1756196" target="_blank" rel="noopener">Thieme</a></li>
<li id="ref-3">Labcorp. Abnormal coagulation screening results (via search summary). <a href="https://www.labcorp.com/test-menu/resources/abnormal-screening-results" target="_blank" rel="noopener">Labcorp</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Mixing logic", "<span class='warn'>Search summary</span>", "Reviews"],["Pattern table, ranges", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "coagcalc"]], "qc")}
` }
]
});
