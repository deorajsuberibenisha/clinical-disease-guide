/* Graft-versus-host disease (after stem cell transplant) — NEW (batch N-176, 22 Dec 2026). Related: leukaemia-lymphoma, febrile-neutropenia, cytomegalovirus, dry-eye, lichen-planus, oral-mucositis, pneumocystis-pneumonia, immunisation-schedule, scleroderma-ctd, bronchiolitis-obliterans. Sources (search summaries): Reviews (PMC8791180, PMC8944207, PMC7011641, PMC9177119), JCO 2024/2025 GVHD articles, NCI 2020 (REACH2): aGVHD grading well established for skin, liver, gut (MAGIC); cGVHD 2005 NIH criteria revised 2014 (used for regulatory approvals); methylprednisolone first-line for grade II–IV aGVHD; steroids first-line for cGVHD; up to 50–60% steroid-refractory; ruxolitinib FDA 2019 for SR-aGVHD (≥ 12 years), REACH2 superiority, EBMT recommends for SR/SD aGVHD and cGVHD; belumosudil/ibrutinib later lines. MAGIC staging thresholds (skin %BSA, bilirubin 34/51/103/255, stool volume 500/1000/1500 mL), 2 mg/kg MP, topical therapy for grade I, transfusion-associated GVHD prevention by irradiation, cGVHD organ list recalled, marked. Calculator: gvhdcalc. */
registerPage({
id: "graft-versus-host-disease",
title: "Graft-versus-host disease (after stem cell transplant)",
subtitle: "Graft-versus-host disease happens when donor immune cells attack the recipient after allogeneic haematopoietic stem cell transplant, or rarely after transfusion or solid organ transplant. Acute GVHD affects the skin (rash), liver (cholestasis) and gut (diarrhoea) and is graded by MAGIC criteria. Chronic GVHD resembles autoimmune disease, involving the skin (sclerosis, lichen planus-like changes), mouth, eyes, lungs (bronchiolitis obliterans), liver and joints, and is scored by the 2014 NIH criteria. Steroids are first-line, and ruxolitinib is used for steroid-refractory disease. Infection prophylaxis is essential.",
age: "Allogeneic transplant recipients, all ages", specs: ["onc","medicine","derm"],
keywords: ["graft-versus-host disease","GVHD","acute GVHD","chronic GVHD","MAGIC criteria","NIH consensus chronic GVHD","allogeneic stem cell transplant complication","transfusion-associated GVHD","ruxolitinib GVHD","steroid-refractory GVHD","HSCT survivorship"],
related: ["leukaemia-lymphoma","febrile-neutropenia","cytomegalovirus","dry-eye","lichen-planus","oral-mucositis","pneumocystis-pneumonia","immunisation-schedule","scleroderma-ctd","bronchiolitis-obliterans"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Acute GVHD: skin, liver, gut (MAGIC grading);${r(1)} chronic GVHD: NIH 2014 criteria;${r(1)} steroids first-line, ruxolitinib for steroid-refractory.${r(2,3)}</p>
<div class="glance">
<div><h4>Acute</h4><p>Rash, LFT, diarrhoea.</p></div>
<div><h4>Chronic</h4><p>Sclerosis, sicca, BO.</p></div>
<div><h4>Grade</h4><p>MAGIC / NIH.</p></div>
<div><h4>First</h4><p>Steroids.</p></div>
<div><h4>Refractory</h4><p>Ruxolitinib.</p></div>
<div><h4>Protect</h4><p>Infection prophylaxis.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Allogeneic transplants are performed abroad; returning patients need shared care with the transplant centre for immunosuppression levels and GVHD flares ${LB.loc()}. Use irradiated blood products for transplant recipients and immunocompromised patients to prevent transfusion-associated GVHD ${LB.exp()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Major cause of non-relapse mortality after allogeneic HSCT; risk higher with mismatched/unrelated donors, peripheral blood grafts, older age ${LB.exp()}.</p>
` },

{ id: "patho", title: "Acute GVHD staging (MAGIC)", html: `
${tbl(["Stage", "Skin (rash % BSA)", "Liver (bilirubin µmol/L)", "Lower gut (stool mL/day)"], [["1", "&lt; 25%", "34–50", "500–999"],["2", "25–50%", "51–102", "1000–1500"],["3", "&gt; 50%", "103–255", "&gt; 1500"],["4", "Bullae/desquamation", "&gt; 255", "Pain ± ileus or bloody stool"]])}
<p>Overall grade I–IV from organ stages.${r(1)}${LB.exp()}</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Proportion steroid-refractory 50–60%; first-line combinations under study.${r(2,4)}</p>
` },

{ id: "presentation", title: "Chronic GVHD features", html: `
<p>Skin sclerosis, poikiloderma, lichen planus-like lesions; oral lichenoid changes, dry mouth; dry eyes; bronchiolitis obliterans; oesophageal webs; fasciitis, joint contractures; cholestatic liver disease; genital involvement.${r(1)}</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Drug rash, viral infection (CMV, HHV-6, adenovirus), engraftment syndrome, C. difficile, veno-occlusive disease, TPN cholestasis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Skin, gut or liver biopsy when unclear.</li><li>Stool cultures/C. difficile, CMV PCR, LFTs, drug levels (ciclosporin/tacrolimus).</li><li>cGVHD: PFTs (FEV1), Schirmer test, oral exam.</li></ul>
` },

{ id: "staging", title: "GVHD grading tool", html: `
<p>Enter organ data: the tool gives stage and grade.</p>
<div class="calc" data-calc="gvhdcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Grade I: topical steroids, optimise calcineurin inhibitor.</li><li>Grade II–IV: methylprednisolone 1–2 mg/kg/day.${r(2)}</li><li>Steroid-refractory: ruxolitinib (REACH2); other options per centre.${r(3)}</li><li>Chronic: prednisolone ± calcineurin inhibitor; ruxolitinib, belumosudil, ibrutinib for refractory; organ-specific care (eye drops, oral rinses, physiotherapy).</li><li>Prophylaxis: PCP (co-trimoxazole), antiviral, antifungal, encapsulated bacteria (penicillin in cGVHD), revaccination.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("methylprednisolone")}; ${dr("prednisolone")}; ${dr("ciclosporin")}; ruxolitinib (specialist, plain text); ${dr("cotrimoxazole")}; ${dr("aciclovir")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: growth, endocrine and school issues.</li><li>Transfusion-associated GVHD: nearly always fatal; prevent with irradiated products.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Day 25 rash on palms, diarrhoea 1.2 L", "Acute GVHD grade III — IV methylprednisolone"],["No response after 5 days of steroids", "Steroid-refractory — ruxolitinib"],["Breathless 1 year post-HSCT, FEV1 falling", "Bronchiolitis obliterans (cGVHD lung)"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Infections (main cause of death), steroid toxicity, organ failure, contractures, blindness.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Transplant centre schedule; annual survivorship screening (bone, eyes, endocrine, cancers).</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Post-HSCT rash/diarrhoea/jaundice", [F.s("Exclude infection, drugs"), F.a, F.d("Grade II or higher?"), F.b([["Yes", F.e("Methylprednisolone; ruxolitinib if refractory")], ["No", F.e("Topical therapy, monitor")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Missing CMV/C. difficile in diarrhoea", "Wrong treatment", "Test first"],["Non-irradiated blood in HSCT patient", "TA-GVHD", "Irradiate"],["Stopping prophylaxis on steroids", "PCP, fungal infection", "Continue"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Three organs of acute GVHD?", "Skin, liver, gut.")}
${qa("Intern/MO", "First-line treatment?", "Corticosteroids (methylprednisolone).")}
${qa("Specialist", "Steroid-refractory acute GVHD drug?", "Ruxolitinib.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GVHD grading and staging review (PMC8791180) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8791180" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Corticosteroids in GVHD (PMC8944207) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8944207" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">NCI. Ruxolitinib for graft-versus-host disease (REACH2) (via search summary). <a href="https://www.cancer.gov/news-events/cancer-currents-blog/2020/ruxolitinib-graft-versus-host-disease" target="_blank" rel="noopener">NCI</a></li>
<li id="ref-4">Steroid-refractory GVHD (PMC7011641) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7011641" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["MAGIC/NIH, steroids, ruxolitinib, refractory rate", "<span class='warn'>Search summary</span>", "PMC/NCI"],["Staging thresholds, prophylaxis details", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "gvhdcalc"]], "qc")}
` }
]
});
