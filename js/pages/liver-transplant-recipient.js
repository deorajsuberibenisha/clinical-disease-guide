/* Care of the liver transplant recipient — NEW (batch N-176, 22 Dec 2026). Related: cirrhosis-adult, hcc-adult, masld-adult, kidney-transplant-adult, cytomegalovirus, ckd-adult, dm-adult, skin-cancer, immunisation-schedule, alcohol-adult, therapeutic-drug-monitoring, hepatitis-adult. Sources (search summaries): AASLD/AST Long-Term Management of the Successful Adult Liver Transplant 2012 (Lucey et al.): review immunosuppression at least every 6 months to minimise toxicity; operational tolerance rare. AASLD/AST 2026 guideline (Sharma P, et al. Liver Transpl; DOI 10.1097/LVT.0000000000000785; ACG EBGI summary June 2026): recipients beyond 90 days; 87 recommendations across 9 domains — tailored immunosuppression, lifestyle, cancer screening, vaccination; metabolic syndrome, CKD; GLP-1 RA/SGLT2i first-line in high-risk recipients; evidence largely retrospective/extrapolated. Tacrolimus trough targets, interacting drugs (azoles, macrolides, rifampicin, phenytoin, grapefruit), live vaccine avoidance, PTLD/EBV, skin cancer surveillance, alcohol relapse, bone density, CKD in 20%+ recalled, marked. Calculator: ltxcheck. */
registerPage({
id: "liver-transplant-recipient",
title: "Care of the liver transplant recipient",
subtitle: "Adults who have had a liver transplant need lifelong shared care. The main issues are immunosuppression (usually tacrolimus-based, with drug-level monitoring and interaction checks), infection risk (CMV, PCP, opportunistic infections), rejection, recurrence of the original disease (HBV, HCV, alcohol, MASLD, autoimmune), calcineurin inhibitor kidney disease, metabolic syndrome, diabetes and cardiovascular disease, bone disease, skin and other cancers, and vaccination.",
age: "Adults (children under specialist care)", specs: ["gi","medicine"],
keywords: ["liver transplant recipient","post liver transplant care","tacrolimus monitoring","calcineurin inhibitor nephrotoxicity","transplant rejection liver","immunosuppressed patient drug interactions","post-transplant diabetes","post-transplant lymphoproliferative disorder","PTLD","transplant vaccination"],
related: ["cirrhosis-adult","hcc-adult","masld-adult","kidney-transplant-adult","cytomegalovirus","ckd-adult","dm-adult","skin-cancer","immunisation-schedule","alcohol-adult","therapeutic-drug-monitoring","hepatitis-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Review immunosuppression at least every 6 months;${r(1)} 2026 AASLD/AST guidance covers metabolic, renal, cancer screening and vaccination;${r(2)} check every new drug for interactions.</p>
<div class="glance">
<div><h4>Drug</h4><p>Tacrolimus levels.</p></div>
<div><h4>Interact</h4><p>Azoles, macrolides.</p></div>
<div><h4>Infect</h4><p>CMV, PCP.</p></div>
<div><h4>Kidney</h4><p>CNI toxicity.</p></div>
<div><h4>Metabolic</h4><p>DM, lipids, BP.</p></div>
<div><h4>Cancer</h4><p>Skin, PTLD.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Liver transplants are done abroad (India); returning patients need reliable tacrolimus supply and levels — coordinate with JDWNRH lab and the transplant centre ${LB.loc()}. Never start clarithromycin, fluconazole or rifampicin without checking interactions ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>1-year survival &gt; 90%; long-term deaths are mostly from cardiovascular disease, cancer, renal failure and disease recurrence ${LB.exp()}.</p>
` },

{ id: "patho", title: "Immunosuppression", html: `
${tbl(["Drug", "Key toxicities"], [["Tacrolimus/ciclosporin", "Nephrotoxicity, hypertension, diabetes, tremor, hyperkalaemia, hypomagnesaemia"],["Mycophenolate", "Diarrhoea, cytopenias, teratogenic"],["mTOR inhibitors (everolimus, sirolimus)", "Proteinuria, poor wound healing, mouth ulcers; renal-sparing"],["Steroids", "Diabetes, bone loss — usually weaned"]])}
<p>${r(1)}${LB.exp()}</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Most long-term recommendations rest on retrospective data and general-population extrapolation.${r(2)}</p>
` },

{ id: "presentation", title: "Common problems", html: `
<ul><li>Abnormal LFTs: rejection, biliary stricture, hepatic artery thrombosis, recurrence, drug injury, CMV.</li><li>Infection: CMV, PCP, fungal, community infections presenting atypically.</li><li>Fever: low threshold for cultures and admission.</li></ul>
` },

{ id: "ddx", title: "Differential of raised LFTs post-transplant", html: `
<p>Acute cellular rejection, biliary complications, vascular thrombosis, recurrent HCV/HBV/autoimmune/MASLD, alcohol, drug hepatotoxicity, viral hepatitis (CMV, EBV, HEV).</p>
` },

{ id: "invest", title: "Monitoring", html: `
<ul><li>Tacrolimus trough, creatinine/eGFR, potassium, magnesium, LFTs, FBC.</li><li>Annually: HbA1c, lipids, BP, urine ACR, bone density (per risk), skin check, age-appropriate cancer screening.${r(2)}</li><li>HBV: lifelong prophylaxis per centre; HCC recurrence surveillance if transplanted for HCC.</li></ul>
` },

{ id: "staging", title: "Transplant recipient checker", html: `
<p>Enter values and tick issues: the tool lists actions.</p>
<div class="calc" data-calc="ltxcheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Keep levels in target; minimise CNI where CKD develops (with mTOR inhibitor/mycophenolate) — transplant centre decision.${r(1)}</li><li>Metabolic: weight, BP (calcium channel blocker — note amlodipine safe; diltiazem raises tacrolimus), statin (pravastatin/atorvastatin low dose), diabetes (GLP-1 RA/SGLT2i in high-risk).${r(2)}</li><li>Vaccinate: inactivated vaccines (influenza, pneumococcal, HBV, COVID, zoster recombinant); avoid live vaccines.${r(2)}</li><li>Alcohol relapse prevention; smoking cessation.</li><li>Sun protection, annual skin check.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("ciclosporin")}; ${dr("prednisolone")}; ${dr("cotrimoxazole")}; ${dr("amlodipine")}; ${dr("atorvastatin")}; tacrolimus, mycophenolate, valganciclovir (specialist, plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: possible after 1 year stable; stop mycophenolate (teratogenic) before conception.</li><li>Older recipients: cardiovascular and cancer burden.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Fever, cough in recipient 3 months post-transplant", "Admit; cultures, CXR, consider PCP/CMV"],["Creatinine rising, tacrolimus trough 15", "Toxicity — reduce dose with transplant team"],["Prescribed clarithromycin for chest infection", "Interaction — use alternative or monitor levels"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Rejection, infections, CKD, diabetes, cardiovascular disease, PTLD, skin cancer, bone fractures, recurrence.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Shared care: transplant centre plus local physician; regular levels and labs.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Liver transplant recipient — new problem", [F.s("Check tacrolimus level, LFT, creatinine"), F.a, F.d("Fever, jaundice or rising LFT?"), F.b([["Yes", F.e("Contact transplant centre; cultures, Doppler US")], ["No", F.e("Routine: metabolic, cancer, vaccine review")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Adding macrolide/azole without check", "Tacrolimus toxicity", "Interaction check"],["Live vaccines", "Disseminated infection", "Inactivated only"],["NSAIDs for pain", "AKI with CNI", "Paracetamol"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Main long-term immunosuppressant?", "Tacrolimus.")}
${qa("Intern/MO", "Antibiotic class that raises tacrolimus?", "Macrolides (clarithromycin, erythromycin).")}
${qa("Specialist", "How often review immunosuppression?", "At least every 6 months.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Lucey MR, et al. AASLD/AST Long-term management of the successful adult liver transplant 2012 (via search summary). <a href="https://aasld.org/sites/default/files/2022-07/Long-Term%20Management%20of%20the%20Successful%20Adult%20Liver%20Transplant.pdf" target="_blank" rel="noopener">AASLD</a></li>
<li id="ref-2">AASLD/AST guideline: adult liver transplantation — non-graft complications 2026; ACG EBGI summary (via search summary). <a href="https://gi.org/journals-publications/ebgi/sierra_duong_jun2026/" target="_blank" rel="noopener">ACG EBGI</a></li>
<li id="ref-3">AASLD practice guideline page: Long-term management of the adult liver transplant (via search summary). <a href="https://www.aasld.org/practice-guidelines/Long-term-management-adult-liver-transplant" target="_blank" rel="noopener">AASLD</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["6-monthly review, 2026 domains, GLP-1/SGLT2", "<span class='warn'>Search summary</span>", "AASLD/AST"],["Drug toxicities, interactions, vaccine list", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "ltxcheck"]], "qc")}
` }
]
});
