/* Neonatal lupus erythematosus — NEW (batch N-418, 22 Dec 2026). Related: lupus-pregnancy, sle-adult, bradycardia-heart-block, cutaneous-lupus, sjogren-syndrome, antenatal-care, fetal-growth-restriction, neonatal-cholestasis, neonatal-thrombocytopenia, hf-child. Sources (search summaries): PMC3749830, PMC5578407 (CHB 2–5%, recurrence 12–25%); PMC12374862 (spectrum, cutaneous 16.6% of non-cardiac); PMC8113399 (PR prolongation non-predictive); PMC6099126 (provider survey — echo from 16 weeks, frequency, dexamethasone/HCQ use); PMC10166639, PMC10593915 (HCQ rationale, limited monitoring); PubMed 35410713 (novel surveillance); eScholarship; PMC3593727. Antibody timing, maternal status, critical window, mortality/pacing, rash features and course, hepatic/haematological involvement, HCQ dosing/PATCH, steroid risks, neonatal ECG, sun protection, maternal counselling recalled, marked. Calculator: nlecalc. */
registerPage({
id: "neonatal-lupus-erythematosus",
title: "Neonatal lupus erythematosus",
subtitle: "Reviews and surveys (via search summary): congenital heart block (CHB) in 2–5% of pregnancies with anti-Ro/SSA ± anti-La/SSB; recurrence 12–25% after an affected child; fetal PR (AV) prolongation does not reliably predict progression (165-fetus study); most providers start serial fetal echo at 16 weeks — every other week or weekly (weekly in 80% if prior affected child); intervals may miss transition; monitoring possibly limited to high antibody titres; hydroxychloroquine — anti-inflammatory rationale, considered for prevention; dexamethasone and HCQ have not shown reversal of first-degree block, though treatment attempted to prevent progression; spectrum — heart block, myocarditis, cardiomyopathy, valve disease, endocardial fibroelastosis; cutaneous NL ~17% of non-cardiac cases. Recalled: maternal antibodies cross placenta from ~16 weeks; mothers often asymptomatic (Sjögren/SLE later); critical window 18–24 weeks; complete heart block irreversible, mortality ~15–20%, ~60–70% need pacemaker; cutaneous — annular/periorbital (\"raccoon eyes\") erythematous scaly plaques appearing in first weeks, often after sun exposure, resolve by 6–8 months (antibody clearance), may leave telangiectasia; hepatobiliary (raised transaminases, cholestasis), haematological (thrombocytopenia, neutropenia) transient; hydroxychloroquine 400 mg/day from before 10 weeks reduces recurrence (PATCH study) — continue; fluorinated steroids for second-degree block (risks — growth restriction, oligohydramnios); neonatal ECG for all exposed babies; sun protection and mild topical steroids for rash; counsel mother — future SLE/Sjögren risk.",
age: "Fetuses and infants of anti-Ro positive mothers", specs: ["neo","paeds","obg","rheum","cardio"],
keywords: ["neonatal lupus","anti ro antibodies pregnancy","anti ssa congenital heart block","congenital complete heart block","fetal bradycardia anti ro","raccoon eyes rash infant","annular rash newborn lupus","hydroxychloroquine pregnancy heart block"],
related: ["lupus-pregnancy","sle-adult","bradycardia-heart-block","cutaneous-lupus","sjogren-syndrome","antenatal-care","fetal-growth-restriction","neonatal-cholestasis","neonatal-thrombocytopenia","hf-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Babies of mothers with anti-Ro (SSA) antibodies — whether or not the mother has lupus or Sjögren — can develop neonatal lupus: congenital heart block (fetal bradycardia from about 18–24 weeks, often permanent), and after birth a ring-shaped facial rash ("raccoon eyes"), raised liver enzymes or low blood counts that fade by 6–8 months; give mothers hydroxychloroquine, do serial fetal echocardiography from 16 weeks, ECG every exposed newborn, and pace babies with symptomatic complete block.${r(1,2)}</p>
<div class="glance">
<div><h4>Antibody</h4><p>Anti-Ro/La.</p></div>
<div><h4>Heart</h4><p>CHB 2–5%.</p></div>
<div><h4>Window</h4><p>18–24 wk.</p></div>
<div><h4>Monitor</h4><p>Fetal echo.</p></div>
<div><h4>Prevent</h4><p>HCQ.</p></div>
<div><h4>Skin</h4><p>Raccoon eyes.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, anti-Ro positive pregnant women should continue/start ${dr("hydroxychloroquine")} and have fetal heart rate/echo surveillance at JDWNRH; neonates need an ECG at birth; complete heart block with heart failure needs paediatric cardiology and pacing (may require referral) ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Cutaneous and cardiac forms most common; many mothers undiagnosed (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Maternal anti-Ro/La IgG crosses the placenta, binds fetal cardiac and skin cells, causing inflammation and fibrosis of the AV node (irreversible) and transient skin/liver/blood involvement.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Surveillance frequency and value of dexamethasone/HCQ for established block differ.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Fetal bradycardia, hydrops; neonatal heart block, cardiomyopathy.</li><li>Annular/periorbital scaly rash, photosensitive.</li><li>Hepatitis, cholestasis; thrombocytopenia, neutropenia.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Structural congenital heart block", "L-TGA, heterotaxy on echo"],["Tinea corporis", "Scraping positive"],["Seborrhoeic dermatitis", "Greasy, scalp"],["Congenital infection (TORCH)", "Hepatosplenomegaly, serology"],["Neonatal alloimmune thrombocytopenia", "Platelet antibodies"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Maternal anti-Ro/La titres.</li><li>Fetal echo (mechanical PR) from 16–26 weeks.</li><li>Neonatal ECG, echo; FBC, LFTs.</li></ul>
` },

{ id: "staging", title: "Neonatal lupus tool", html: `
<p>Enter gestation and fetal heart rate: the tool suggests surveillance/action.</p>
<div class="calc" data-calc="nlecalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Mother: ${dr("hydroxychloroquine")} 400 mg/day (start early).${r(1,2)}</li><li>Second-degree fetal block: consider ${dr("dexamethasone")} (specialist).</li><li>Complete block: delivery planning, neonatal pacing if HR &lt; 55 or heart failure.</li><li>Rash: sun protection, mild topical steroid.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Fluorinated steroids: fetal growth restriction, oligohydramnios, maternal effects.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Previous affected child: weekly echo, HCQ.</li><li>Mother: monitor for SLE/Sjögren.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Fetal HR 60 at 22 weeks", "Echo: complete block — fetal medicine, cardiology"],["Infant rash, mother well", "Check maternal anti-Ro"],["Thrombocytopenia in infant", "Usually transient; monitor"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Fetal hydrops, death, pacemaker dependence, cardiomyopathy.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Infant ECG/echo; rash and labs until 6–9 months.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Anti-Ro positive pregnancy", [F.s("HCQ; fetal echo from 16 wk"), F.a, F.d("AV block detected?"), F.b([["Yes", F.e("Fetal medicine/cardiology; plan pacing")], ["No", F.e("Continue surveillance; neonatal ECG")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["No neonatal ECG", "Missed block", "ECG all exposed"],["Steroids for complete block", "Side effects, no reversal", "Specialist decision"],["Rash called fungal", "Missed diagnosis", "Check maternal antibodies"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Maternal antibody?", "Anti-Ro (SSA).")}
${qa("Intern/MO", "Most serious feature?", "Congenital complete heart block.")}
${qa("Specialist", "Preventive drug?", "Hydroxychloroquine.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Neonatal lupus review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3749830" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Surveillance of fetuses at risk for anti-Ro AV block (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/35410713/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Block risk, recurrence, surveillance, HCQ", "<span class='warn'>Search summary</span>", "Reviews/survey"],["Rash features, pacing, dosing", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "nlecalc"]], "qc")}
` }
]
});
