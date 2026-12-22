/* Raised CRP or ESR — approach in adults — NEW (batch N-139, 22 Dec 2026). Related: pmr-gca-adult, ra-adult, myeloma-adult, tb-adult, endocarditis-adult, fever-approach, weightloss-adult, vasculitis-adult, sle-adult. Sources (search summaries): Watson J et al. Raised inflammatory markers. BMJ 2019 (and BJGP 2019 CPRD cohort: 15% diagnosed — infection 6.3%, autoimmune 5.6%, cancer 3.7%); BJGP qualitative study (mildly raised markers hard to interpret); BNSSG Remedy pathway (constitutional symptoms, bone pain; normal CRP does not exclude inflammatory arthritis; no ESR for myeloma — use immunoglobulins + SPEP; CRP preferred, ESR for PMR/GCA). Marked: thresholds, Bhutan TB emphasis. Calculator: crpwork. */
registerPage({
id: "raised-crp-esr-approach",
title: "Raised CRP or ESR — approach in adults",
subtitle: "Inflammatory markers are not good screening or rule-out tests. A raised result means infection most often, then autoimmune disease, then cancer; interpret it with symptoms. Use ESR mainly for suspected polymyalgia/giant cell arteritis, and electrophoresis (not ESR) to look for myeloma.",
age: "Adults", specs: ["medicine","rheum"],
keywords: ["raised CRP","raised ESR","inflammatory markers","C-reactive protein","erythrocyte sedimentation rate","unexplained high ESR"],
related:["pmr-gca-adult","ra-adult","myeloma-adult","tb-adult","endocarditis-adult","fever-approach","weightloss-adult","vasculitis-adult","sle-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">About 15% of people with a raised marker in primary care receive a related diagnosis — mostly infection, then autoimmune disease and cancer.${r(1)} Do not use markers to screen or to rule out disease in non-specific symptoms.${r(2)}</p>
<div class="glance">
<div><h4>CRP</h4><p>Fast, preferred.</p></div>
<div><h4>ESR</h4><p>PMR/GCA.</p></div>
<div><h4>Infection</h4><p>Commonest.</p></div>
<div><h4>Myeloma</h4><p>SPEP, not ESR.</p></div>
<div><h4>Normal CRP</h4><p>Doesn't exclude RA.</p></div>
<div><h4>TB</h4><p>Think in Bhutan.</p></div>
</div>
${box("bt", "Bhutan note", `<p>ESR is widely available in district laboratories, CRP increasingly so ${LB.loc()}. In Bhutan, TB (pulmonary and extrapulmonary) is an important cause of a persistently raised ESR with weight loss ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Causes", html: `
${tbl(["Group", "Examples"], [["Infection", "Pneumonia, UTI, abscess, TB, endocarditis, osteomyelitis"],["Autoimmune", "PMR/GCA, RA, SLE, vasculitis, IBD"],["Malignancy", "Lymphoma, myeloma, solid tumours"],["Other (ESR)", "Anaemia, pregnancy, older age, CKD, high immunoglobulins"]])}
` },

{ id: "patho", title: "Mechanism", html: `
<p>CRP is made by the liver within hours of IL-6 release and falls quickly; ESR reflects fibrinogen and immunoglobulins, changes slowly and is affected by anaemia, age and sex.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Mildly raised markers with non-specific symptoms are hard to interpret and evidence on testing strategy is limited.${r(2)} The "age/2 (men) and (age+10)/2 (women)" upper ESR limit is a rule of thumb ${LB.exp()}.</p>
` },

{ id: "presentation", title: "History and examination", html: `
<ul><li>Fever, sweats, weight loss, itch, bone pain.${r(3)}</li><li>Shoulder/hip girdle stiffness, headache, jaw claudication, visual symptoms (GCA).</li><li>Joint swelling, rash, cough, urinary symptoms, murmur.</li><li>Examine nodes, spleen, joints, breasts, chest, temporal arteries.</li></ul>
` },

{ id: "ddx", title: "Differential clues", html: `
${tbl(["Clue", "Think of"], [["Age &gt; 50, girdle stiffness", "PMR"],["New headache, jaw claudication", "GCA — urgent"],["Back pain, anaemia, high calcium, very high ESR", "Myeloma"],["Weight loss, cough, night sweats", "TB, lymphoma"],["Murmur, fever", "Endocarditis"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Repeat with FBC, film, U&amp;E, LFT, calcium, urine dipstick, CXR.</li><li>Myeloma: serum protein electrophoresis + immunoglobulins + serum free light chains.${r(3)}</li><li>Directed: cultures, sputum AFB/GeneXpert, ANA/RF/anti-CCP, imaging.</li></ul>
` },

{ id: "staging", title: "Work-up tool", html: `
<p>Enter markers and features: the tool suggests next steps (BNSSG/BMJ; thresholds expert).</p>
<div class="calc" data-calc="crpwork"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Treat cause found.</li><li>Unexplained, well, mild rise: repeat in 4–6 weeks ${LB.exp()}.</li><li>Unexplained with red flags: urgent investigation/referral.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>Do not start ${dr("prednisolone")} for "high ESR" before diagnosis, except suspected GCA with visual symptoms (start immediately, then biopsy/ultrasound) — see pmr-gca-adult.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Older adults and women: higher normal ESR.</li><li>Pregnancy, anaemia, CKD: ESR raised without disease.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Woman, 72, ESR 80, shoulder stiffness", "PMR — check for GCA symptoms"],["Man, 65, ESR 110, back pain, anaemia", "SPEP, light chains — myeloma"],["Young man, CRP 15, well, after flu", "Repeat after recovery"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Blindness in missed GCA; delayed cancer or TB diagnosis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Repeat persistently raised markers; refer if trend rising or symptoms develop.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Raised CRP/ESR", [F.s("Symptoms, examination"), F.a, F.d("Red flags (weight loss, sweats, bone pain, GCA)?"), F.b([["Yes", F.e("Targeted tests: CXR, SPEP, cultures; refer")], ["No", F.e("Repeat 4–6 weeks")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["ESR to screen for myeloma", "Missed cases", "SPEP + light chains"],["Normal CRP excludes arthritis", "Missed RA", "Clinical referral"],["Ordering markers 'just in case'", "False positives", "Test with a question"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which falls faster, CRP or ESR?", "CRP.")}
${qa("Intern/MO", "Test for myeloma?", "Serum protein electrophoresis, immunoglobulins, free light chains.")}
${qa("Specialist", "Commonest diagnosis after raised marker?", "Infection, then autoimmune, then cancer.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Watson J et al. Raised inflammatory markers. BMJ 2019; and BJGP 2019 CPRD cohort (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6582446" target="_blank" rel="noopener">PMC6582446</a></li>
<li id="ref-2">BJGP 2019. GPs' perspectives on inflammatory marker testing (via search summary). <a href="https://bjgp.org/content/69/684/e470" target="_blank" rel="noopener">bjgp.org</a></li>
<li id="ref-3">BNSSG Remedy. Inflammatory marker testing pathway (via search summary). <a href="https://remedy.bnssg.icb.nhs.uk/adults/investigations/inflammatory-marker-testing" target="_blank" rel="noopener">remedy.bnssg.icb.nhs.uk</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["BMJ/BJGP/BNSSG", "<span class='warn'>Search summary</span>", "Approach"],["ESR rule of thumb", "<span class='warn'>Expert</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "crpwork"]], "qc")}
` }
]
});
