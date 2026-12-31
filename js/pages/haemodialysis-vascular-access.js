/* Haemodialysis vascular access problems — NEW (batch N-373, 22 Dec 2026). Related: dialysis-adult, ckd-adult, peritoneal-dialysis-peritonitis, sepsis-adult, endocarditis-adult, potassium-adult, upper-extremity-dvt, ckd-child, aki-adult, central-line-infection. Sources (search summaries): KDOQI Clinical Practice Guideline for Vascular Access 2019 (Lok et al. AJKD 2020;75:S1; NKF release — ESKD Life-Plan, AV access over CVC for lower infection); PMC8579021, PMC6556719 reviews (rule of 6s from 2006; AVF vs AVG infection trade-off). Maturation time, vein preservation, thrombosis/stenosis/CRBSI/steal/aneurysm management recalled, marked. Calculator: hdvacalc. */
registerPage({
id: "haemodialysis-vascular-access",
title: "Haemodialysis vascular access problems",
subtitle: "KDOQI 2019 vascular access guideline (via search summary): plan access as part of an individual \"ESKD Life-Plan\" rather than \"Fistula First\"; AV access (fistula or graft) preferred over central venous catheter in most patients because of lower infection risk; fistula's lower infection rate is offset by catheter infections before it matures; 2006 \"rule of 6s\" (diameter > 6 mm, flow > 600 mL/min, depth < 6 mm) replaced by clinical judgement. Recalled: protect the non-dominant arm veins (no cannulas/BP) in CKD 4–5; fistula takes 6–12 weeks to mature; check thrill and bruit daily; thrombosis — loss of thrill, refer within 24–48 h for thrombectomy/angioplasty; stenosis — prolonged bleeding, high venous pressures, arm swelling, falling Kt/V; catheter-related bloodstream infection — blood cultures from catheter and periphery, empirical vancomycin + Gram-negative cover, remove catheter if S. aureus, Pseudomonas, fungi or tunnel infection; lock solutions; steal syndrome; aneurysm with skin thinning/bleeding is an emergency;",
age: "Adults and children on haemodialysis", specs: ["neph","surg"],
keywords: ["AV fistula","arteriovenous fistula problems","dialysis access","fistula thrombosis","no thrill fistula","AV graft","dialysis catheter infection","CRBSI","steal syndrome","fistula aneurysm bleeding","rule of 6s","tunneled dialysis catheter"],
related: ["dialysis-adult","ckd-adult","peritoneal-dialysis-peritonitis","sepsis-adult","endocarditis-adult","potassium-adult","upper-extremity-dvt","ckd-child","aki-adult","central-line-infection"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A dialysis patient's fistula, graft or catheter is their lifeline: check every day for a buzzing thrill; loss of thrill means clotting and needs a same-day call to the access surgeon or radiologist; prolonged bleeding after needling or arm swelling suggests a narrowing; fever or rigors during dialysis with a catheter is a catheter bloodstream infection until proven otherwise — take blood cultures from the catheter and a vein, start vancomycin plus Gram-negative cover; a bleeding or shiny, thin-skinned aneurysm is an emergency.${r(1,2)}</p>
<div class="glance">
<div><h4>Check</h4><p>Thrill daily.</p></div>
<div><h4>No thrill</h4><p>Clot — same day.</p></div>
<div><h4>Bleeding</h4><p>Stenosis.</p></div>
<div><h4>Fever</h4><p>CRBSI.</p></div>
<div><h4>Prefer</h4><p>Fistula/graft.</p></div>
<div><h4>Protect</h4><p>Arm veins.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, haemodialysis is at JDWNRH and regional hospitals and many patients start with catheters; refer early for fistula creation when eGFR falls below about 15–20, and teach patients to check the thrill and avoid BP cuffs or cannulas on the fistula arm ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Access dysfunction and infection are leading causes of admission in haemodialysis patients (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Neointimal hyperplasia at anastomosis or outflow vein causes stenosis → thrombosis; catheters provide a biofilm route for bacteraemia.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>"Fistula First" versus individualised access planning.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Thrombosis: no thrill/bruit, firm cord.</li><li>Stenosis: high-pitched bruit, pulsatile, prolonged bleeding, arm/face swelling (central).</li><li>Infection: fever, rigors on dialysis, exit-site pus.</li><li>Steal: cold, painful, numb hand on dialysis.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Hypotension causing low flow, haematoma, DVT, cellulitis, endocarditis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Doppler ultrasound/fistulogram for stenosis or thrombosis.</li><li>Blood cultures (catheter + peripheral), FBC, CRP; echo if S. aureus.</li><li>Access flow, recirculation, Kt/V.</li></ul>
` },

{ id: "staging", title: "Access tool", html: `
<p>Enter findings: the tool gives the likely problem and urgency.</p>
<div class="calc" data-calc="hdvacalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Thrombosis: urgent thrombectomy/angioplasty within 24–48 h; bridging catheter if needed.${r(1,2)}</li><li>Stenosis: angioplasty.</li><li>CRBSI: empirical vancomycin + Gram-negative cover; remove catheter for S. aureus, Pseudomonas, Candida, tunnel infection or persistent fever at 48–72 h; antibiotic lock otherwise.</li><li>Bleeding aneurysm: pressure, elevate, urgent surgery.</li><li>Steal: surgical review.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("vancomycin")}; ${dr("gentamicin")}; ${dr("heparin_ufh")} or citrate lock; ${dr("alteplase")} for catheter occlusion.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Elderly/diabetic: higher steal and failure; graft or catheter may be better.</li><li>Children: catheters common; vein preservation vital.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Woke with no thrill", "Same-day access team"],["Rigors 30 min into dialysis via catheter", "Cultures, vancomycin + gentamicin"],["Spurting from fistula", "Firm pressure, elevate, emergency surgery"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Access loss, endocarditis, haemorrhage, central venous stenosis, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Monthly access surveillance at dialysis; teach daily thrill check.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Dialysis access problem", [F.s("Thrill? Fever? Bleeding?"), F.a, F.d("No thrill?"), F.b([["Yes", F.e("Thrombosis — urgent salvage")], ["No", F.e("Fever → CRBSI; bleeding → stenosis")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["BP cuff or cannula on fistula arm", "Thrombosis", "Label the arm"],["Delaying thrombectomy", "Access lost", "Same-day referral"],["Treating CRBSI without cultures", "Wrong duration", "Paired cultures first"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Daily check of a fistula?", "Feel for thrill.")}
${qa("Intern/MO", "Empirical CRBSI cover?", "Vancomycin + Gram-negative agent.")}
${qa("Specialist", "Old 'rule of 6s'?", "Diameter > 6 mm, flow > 600 mL/min, depth < 6 mm.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">KDOQI vascular access guideline 2019 summary (via search summary). <a href="https://www.kidney.org/news/national-kidney-foundation-releases-comprehensive-guideline-vascular-access-dialysis-patients" target="_blank" rel="noopener">NKF</a></li>
<li id="ref-2">Vascular access review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8579021/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Access choice, rule of 6s", "<span class='warn'>Search summary</span>", "KDOQI 2019"],["Complication management", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "hdvacalc"]], "qc")}
` }
]
});
