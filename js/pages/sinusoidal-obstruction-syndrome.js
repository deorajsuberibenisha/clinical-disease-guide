/* Hepatic sinusoidal obstruction syndrome (veno-occlusive disease) — NEW (batch N-317, 22 Dec 2026). Related: acute-liver-failure-adult, ascites-approach, dili-adult, portal-vein-thrombosis, leukaemia-lymphoma, hepatomegaly-approach, hepatorenal-syndrome, porto-sinusoidal-vascular-disorder, budd-chiari-syndrome, herbal-traditional-medicine. Sources (search summaries): EBMT revised adult diagnosis and severity criteria (Mohty et al., Bone Marrow Transplant 2016; summarised PMC7051913, PMC6171967 — classical ≤ 21 days bilirubin ≥ 2 + 2 features; late onset; 4 severity grades on 5 parameters); EBMT paediatric criteria (weight gain 3 consecutive days; diuretic refractoriness); EBMT position statement on prophylactic, pre-emptive and curative treatment in adults (s41409-022-01900-6); defibrotide prophylaxis meta-analysis (RR 0.30); 2025/26 EBMT paediatric consensus (s41409-025-02793-x — weighted risk score for prophylactic defibrotide). Triggers, UDCA, supportive care, Doppler recalled, marked. Calculator: soscalc. */
registerPage({
id: "sinusoidal-obstruction-syndrome",
title: "Hepatic sinusoidal obstruction syndrome (veno-occlusive disease)",
subtitle: "Damage to sinusoidal endothelium causing post-sinusoidal portal hypertension, most often after haematopoietic stem cell transplant (myeloablative conditioning), inotuzumab/gemtuzumab, or pyrrolizidine alkaloid herbal teas (recalled triggers). EBMT adult diagnosis (via search summary): Classical (within 21 days): bilirubin ≥ 2 mg/dL plus two of painful hepatomegaly, weight gain over 5%, ascites; Late onset (after day 21): bilirubin not required, but haemodynamic or ultrasound evidence is; Other causes must be excluded; Severity is graded mild to very severe on five parameters. Paediatric EBMT criteria use weight gain on 3 consecutive days and diuretic refractoriness. Treatment and prophylaxis (via search summary): defibrotide is the treatment; defibrotide prophylaxis roughly reduced risk (RR 0.30), with risk-based scoring in children. Recalled: ursodeoxycholic acid prophylaxis widely used; fluid/sodium restriction, diuretics, paracentesis; avoid hepatotoxins; Doppler shows reversed portal flow.",
age: "Any age (post-HSCT, chemotherapy)", specs: ["gi","onc","medicine"],
keywords: ["sinusoidal obstruction syndrome","veno-occlusive disease liver","post stem cell transplant jaundice","EBMT criteria SOS VOD","painful hepatomegaly weight gain ascites","defibrotide","ursodeoxycholic acid prophylaxis","inotuzumab gemtuzumab hepatotoxicity","pyrrolizidine alkaloid herbal tea","reversed portal flow Doppler","multiorgan failure VOD","busulfan conditioning"],
related: ["acute-liver-failure-adult","ascites-approach","dili-adult","portal-vein-thrombosis","leukaemia-lymphoma","hepatomegaly-approach","hepatorenal-syndrome","porto-sinusoidal-vascular-disorder","budd-chiari-syndrome","herbal-traditional-medicine"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Jaundice, painful hepatomegaly, fluid gain and ascites in the weeks after a stem cell transplant (or after inotuzumab or pyrrolizidine herbal tea) suggest sinusoidal obstruction syndrome — apply EBMT criteria, grade severity, start defibrotide early for moderate-severe disease, manage fluid with diuretics and paracentesis, avoid hepatotoxins, and use ursodeoxycholic acid/defibrotide prophylaxis in high-risk patients.${r(1,2,3)}</p>
<div class="glance">
<div><h4>When</h4><p>Post-HSCT.</p></div>
<div><h4>Triad</h4><p>Jaundice, RUQ pain, weight.</p></div>
<div><h4>Criteria</h4><p>EBMT.</p></div>
<div><h4>Rx</h4><p>Defibrotide.</p></div>
<div><h4>Prevent</h4><p>UDCA.</p></div>
<div><h4>Herbal</h4><p>Pyrrolizidine.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, stem cell transplants are done abroad — returning patients and those using traditional herbal remedies with new ascites and jaundice need Doppler ultrasound and specialist contact ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Severe VOD with multiorgan failure has high mortality (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Glutathione depletion → endothelial injury → sinusoidal obstruction.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Prophylactic defibrotide indications.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>RUQ pain, hepatomegaly, ascites, oedema, jaundice, refractory thrombocytopenia.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>GVHD, drug hepatitis, sepsis cholestasis, Budd-Chiari, heart failure.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Bilirubin, weight daily, Doppler US (hepatic flow, ascites), HVPG if uncertain.</li></ul>
` },

{ id: "staging", title: "SOS tool", html: `
<p>Enter values: the tool checks EBMT criteria.</p>
<div class="calc" data-calc="soscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Defibrotide; supportive.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Defibrotide (specialist); ursodeoxycholic acid; ${dr("furosemide")}; ${dr("spironolactone")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: paediatric EBMT criteria.</li><li>Herbal: stop product.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Day 14 HSCT, bilirubin 3, ascites", "EBMT classical SOS — defibrotide"],["Day 30, ascites, normal bilirubin", "Late-onset: Doppler"],["Renal failure + hypoxia", "Very severe — ICU"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Multiorgan failure, hepatorenal, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Daily weight, bilirubin; transplant team.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Post-HSCT jaundice/fluid gain", [F.s("EBMT criteria + Doppler"), F.a, F.d("SOS?"), F.b([["Yes", F.e("Grade; defibrotide; fluid management")], ["No", F.e("GVHD/sepsis/drug")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Waiting for bilirubin late", "Late diagnosis", "Late-onset criteria"],["Over-hydration", "Worse ascites", "Daily weights"],["Missing herbal tea", "Ongoing toxin", "Ask"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Main setting?", "After stem cell transplant.")}
${qa("Intern/MO", "Classical bilirubin threshold?", "≥ 2 mg/dL.")}
${qa("Specialist", "Treatment?", "Defibrotide.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">EBMT SOS/VOD criteria review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7051913/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">EBMT adult SOS/VOD treatment position statement (via search summary). <a href="https://www.nature.com/articles/s41409-022-01900-6.pdf" target="_blank" rel="noopener">BMT</a></li>
<li id="ref-3">Paediatric SOS consensus (via search summary). <a href="https://epub.uni-regensburg.de/78428/1/s41409-025-02793-x.pdf" target="_blank" rel="noopener">BMT</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Criteria, defibrotide", "<span class='warn'>Search summary</span>", "EBMT"],["UDCA, triggers", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "soscalc"]], "qc")}
` }
]
});
