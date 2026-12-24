/* Inherited platelet function disorders (Glanzmann, Bernard–Soulier) — NEW (batch N-295, 22 Dec 2026). Related: haemophilia-vwd, bleeding-adult, coagulation-tests, itp, thrombocytopenia-approach, heavy-menstrual-bleeding-adolescent, epistaxis-child, transfusion-adult, antiplatelet-therapy, periprocedural-anticoagulation. Sources (search summaries): Glanzmann thrombasthenia reviews (PubMed 32139434 — AR αIIbβ3 defect; PMC7109743 — aggregation pattern, glycoprotein expression, molecular confirmation; rFVIIa ± platelets + antifibrinolytics; refractory bleeding, alloimmunisation); UKHCDO platelet disorder guideline (BSS genes; evidence mostly case series); PMC7707908 (BSS large rounded platelets); Haematologica (closure time > 300 s not specific); Thieme 2024 (HLA typing, baseline antibodies, placental transfer); PMC8205616 (pregnancy, surgery, trauma challenges). Other disorders and desmopressin recalled, marked. Calculator: ipfdcalc. */
registerPage({
id: "inherited-platelet-disorders",
title: "Inherited platelet function disorders (Glanzmann, Bernard–Soulier)",
subtitle: "Inherited defects causing mucocutaneous bleeding with normal coagulation tests: epistaxis, gum bleeding, easy bruising, menorrhagia, and bleeding after surgery or delivery. Glanzmann thrombasthenia (GT): autosomal recessive defect of the αIIbβ3 integrin (GPIIb/IIIa), more common with consanguinity. Normal platelet count and size. Absent aggregation to all agonists except ristocetin (via search summary); Bernard–Soulier syndrome (BSS): GPIb-IX-V deficiency (GP1BA, GP1BB, GP9). Giant platelets on the film, mild to moderate thrombocytopenia, and absent ristocetin aggregation not corrected by normal plasma (via search summary). Often misdiagnosed as ITP; Others: storage pool (δ-granule) disorders, Hermansky–Pudlak (with albinism), grey platelet syndrome, MYH9-related disorders, and the commonest group, mild secretion defects; Diagnosis: ISTH bleeding assessment tool; FBC and film (platelet size); PFA-100 closure time (very prolonged in GT, but not specific); light transmission aggregometry; flow cytometry for glycoproteins; genetics. Exclude VWD and drugs (aspirin, NSAIDs). Management (via search summary): Local measures and tranexamic acid; Recombinant factor VIIa with or without platelet transfusion for significant bleeding in GT. Platelet alloimmunisation (anti-αIIbβ3 or HLA) and refractory bleeding are common complications. HLA type and screen baseline antibodies at diagnosis; anti-αIIbβ3 antibodies can cross the placenta; BSS: platelets, desmopressin (variable response), rFVIIa; Hormonal control of menorrhagia; iron supplementation; Planned care for surgery and delivery with a haemophilia centre; avoid antiplatelet drugs and intramuscular injections; medical alert; HSCT for severe refractory GT (rare);",
age: "All ages (presents in childhood)", specs: ["medicine","paeds"],
keywords: ["inherited platelet function disorder","Glanzmann thrombasthenia GPIIb IIIa","Bernard-Soulier giant platelets GPIb","mucocutaneous bleeding normal coagulation","platelet aggregometry ristocetin","flow cytometry platelet glycoproteins","recombinant factor VIIa Glanzmann","platelet alloimmunisation HLA","tranexamic acid epistaxis menorrhagia","misdiagnosed ITP giant platelets","PFA-100 closure time","storage pool disorder Hermansky-Pudlak"],
related: ["haemophilia-vwd","bleeding-adult","coagulation-tests","itp","thrombocytopenia-approach","heavy-menstrual-bleeding-adolescent","epistaxis-child","transfusion-adult","antiplatelet-therapy","periprocedural-anticoagulation"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Lifelong mucocutaneous bleeding with normal PT/APTT suggests a platelet function disorder — check the film for giant platelets (Bernard–Soulier, often misdiagnosed as ITP), test aggregation and flow cytometry (Glanzmann: no aggregation except ristocetin), manage with tranexamic acid, rFVIIa ± platelets (HLA-matched where possible), hormonal menorrhagia control, and planned care for surgery and childbirth.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Bleeding</h4><p>Mucocutaneous.</p></div>
<div><h4>Coag</h4><p>Normal.</p></div>
<div><h4>GT</h4><p>No aggregation.</p></div>
<div><h4>BSS</h4><p>Giant platelets.</p></div>
<div><h4>Treat</h4><p>TXA, rFVIIa.</p></div>
<div><h4>Risk</h4><p>Alloimmunisation.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Platelet aggregometry and flow cytometry are not available in Bhutan — refer suspected cases for diagnosis abroad; tranexamic acid and platelet transfusions are the mainstays locally, and rFVIIa must be procured for planned surgery ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare but serious; consanguinity increases GT ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>GT: no fibrinogen bridging; BSS: no VWF adhesion.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>rFVIIa vs platelets first-line.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Epistaxis, gum bleeding, bruising, menorrhagia, post-procedural bleeding.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>VWD, ITP, drug effect, scurvy, connective tissue disorders.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FBC, film, PT/APTT, fibrinogen, VWF studies, PFA, aggregometry, flow cytometry, genetics.</li></ul>
` },

{ id: "staging", title: "Platelet disorder tool", html: `
<p>Enter values: the tool suggests diagnosis and plan.</p>
<div class="calc" data-calc="ipfdcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>TXA, rFVIIa, platelets, planned care.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("tranexamic_acid")}; ${dr("desmopressin")} (BSS, variable); rFVIIa; hormonal contraception.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: antibody screen, delivery plan.</li><li>Adolescent girls: menorrhagia management.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["'ITP' not responding, large platelets", "Consider BSS — film, flow cytometry"],["GT needing dental extraction", "TXA, rFVIIa, local measures"],["Refractory to platelets in GT", "Alloantibodies — rFVIIa"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Haemorrhage, iron deficiency, alloimmunisation.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Haemophilia centre; annual review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Mucocutaneous bleeding, normal PT/APTT", [F.s("Platelet count + film"), F.a, F.d("Giant platelets?"), F.b([["Yes", F.e("BSS/MYH9 — flow cytometry")], ["No", F.e("VWD screen, aggregometry (GT, storage pool)")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Steroids for 'ITP' in BSS", "Harm", "Check film"],["Random-donor platelets repeatedly", "Alloimmunisation", "HLA-matched, rFVIIa"],["NSAIDs", "Worse bleeding", "Avoid"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "GT receptor defect?", "αIIbβ3 (GPIIb/IIIa).")}
${qa("Intern/MO", "BSS film?", "Giant platelets.")}
${qa("Specialist", "Agent for GT bleeding with antibodies?", "Recombinant FVIIa.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Glanzmann thrombasthenia review (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/32139434/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">GT diagnosis and management (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7109743/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">UKHCDO. Inherited platelet disorders guideline (via search summary). <a href="https://www.birmingham.ac.uk/Documents/college-mds/research/plategapdocs/UKHCDOplateletguidelines.pdf" target="_blank" rel="noopener">UKHCDO</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["GT/BSS diagnosis and treatment", "<span class='warn'>Search summary</span>", "Reviews, UKHCDO"],["Other disorders, desmopressin", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "ipfdcalc"]], "qc")}
` }
]
});
