/* Lupus and antiphospholipid antibodies in pregnancy — NEW (batch N-194, 22 Dec 2026). Related: sle-adult, lupus-nephritis, antiphospholipid-syndrome, preeclampsia-preg, cutaneous-lupus, recurrent-miscarriage, fetal-growth-restriction, pretermlabour-preg, contraception-adult, miscarriage-preg. Sources (search summaries): Andreoli L, et al. EULAR recommendations for women's health and management of family planning, assisted reproduction, pregnancy and menopause in SLE and/or APS (Ann Rheum Dis 2017;76:476; PMC5446003 table 1; PubMed 27457513; BMJ Rheum summaries 2018; EULAR slide deck; review PMC11034817; mp.pl; Barcelona): HCQ before conception and throughout pregnancy (2/B); discontinuation linked to flares; low-dose aspirin for high pre-eclampsia risk esp. nephritis or aPL (2/C); APS — LDA + heparin (1/A); aPL positive — anticoagulation and/or LDA (3/D); anti-Ro/La risk factor for neonatal lupus incl. CHB (2/C); assisted reproduction/hormonal contraception/MHT in stable/inactive disease. 6-month quiescence, ACR 2020 reproductive health guideline, drugs to stop (MMF ≥ 6 weeks pre-conception, cyclophosphamide, methotrexate 1–3 months), prednisolone ≤ 7.5 mg, fetal echo/PR weekly 16–26 weeks, complement/dsDNA monitoring, LMWH 6 weeks postpartum, nephritis vs PE features recalled, marked. Calculator: slepregcalc. */
registerPage({
id: "lupus-pregnancy",
title: "Lupus and antiphospholipid antibodies in pregnancy",
subtitle: "Pregnancy in SLE carries higher risks of flare, pre-eclampsia, miscarriage, fetal growth restriction, preterm birth and neonatal lupus. Outcomes are best when disease has been quiescent for at least 6 months before conception on pregnancy-compatible drugs. EULAR 2017 advises pre-conception counselling and continuing hydroxychloroquine throughout pregnancy (stopping it increases flares). Give low-dose aspirin to women at high pre-eclampsia risk (lupus nephritis, antiphospholipid antibodies). Use aspirin plus heparin in antiphospholipid syndrome. Screen for anti-Ro/La, which carry a risk of congenital heart block (fetal PR monitoring weeks 16–26; hydroxychloroquine lowers recurrence). Switch mycophenolate, cyclophosphamide and methotrexate to azathioprine, tacrolimus or ciclosporin. Distinguish lupus nephritis flare from pre-eclampsia.",
age: "Women of reproductive age with SLE/APS", specs: ["obg","rheum","neph"],
keywords: ["lupus pregnancy","SLE pregnancy","antiphospholipid syndrome pregnancy","hydroxychloroquine pregnancy","low-dose aspirin lupus","anti-Ro congenital heart block","neonatal lupus","lupus nephritis vs pre-eclampsia","preconception counselling SLE","heparin APS pregnancy","recurrent miscarriage APS","pregnancy-compatible immunosuppression"],
related: ["sle-adult","lupus-nephritis","antiphospholipid-syndrome","preeclampsia-preg","cutaneous-lupus","recurrent-miscarriage","fetal-growth-restriction","pretermlabour-preg","contraception-adult","miscarriage-preg"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Continue hydroxychloroquine through pregnancy;${r(1)} low-dose aspirin if high pre-eclampsia risk (nephritis, aPL);${r(1,2)} APS: aspirin + heparin; anti-Ro/La → neonatal lupus/heart block risk.${r(1)}</p>
<div class="glance">
<div><h4>Plan</h4><p>Quiescent ≥ 6 m.</p></div>
<div><h4>HCQ</h4><p>Continue.</p></div>
<div><h4>Aspirin</h4><p>From 12 wk.</p></div>
<div><h4>APS</h4><p>+ Heparin.</p></div>
<div><h4>Anti-Ro</h4><p>Fetal PR checks.</p></div>
<div><h4>Switch</h4><p>MMF → AZA.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Women with lupus should plan pregnancy with the physician and obstetrician at JDWNRH; hydroxychloroquine and aspirin are available and should not be stopped when pregnancy is found ${LB.loc()}. Fetal echocardiography for anti-Ro positive women may require referral ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Live birth rates now ~85–90% with planning; active nephritis at conception is the strongest predictor of poor outcome ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Placental insufficiency (aPL-mediated thrombosis/inflammation), immune complex flares, transplacental anti-Ro/La damaging fetal conduction tissue.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Heparin dosing in obstetric-only APS; prophylactic HCQ for anti-Ro positive women without SLE.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Flares: rash, arthritis, serositis, nephritis, cytopenias; pregnancy complications: hypertension, proteinuria, reduced fetal growth.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Pre-eclampsia/HELLP vs lupus nephritis flare (active sediment, low complement, rising dsDNA favour lupus; high sFlt-1/PlGF favours PE).</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Pre-conception: disease activity, renal function, urine PCR, complement, dsDNA, aPL, anti-Ro/La, BP.</li><li>Each trimester: FBC, renal, urine PCR, complement, dsDNA; growth scans and Dopplers.</li><li>Anti-Ro/La: fetal PR interval monitoring 16–26 weeks.</li></ul>
` },

{ id: "staging", title: "Lupus pregnancy tool", html: `
<p>Tick features: the tool gives risk and prophylaxis plan.</p>
<div class="calc" data-calc="slepregcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Pre-conception counselling; defer pregnancy until quiescent ≥ 6 months.</li><li>Continue HCQ; switch to pregnancy-compatible agents (azathioprine, tacrolimus, ciclosporin, low-dose prednisolone).${r(1)}</li><li>Low-dose aspirin (75–150 mg) from 12 weeks for high-risk women.${r(1)}</li><li>APS: aspirin + prophylactic LMWH (therapeutic if thrombotic APS); stop warfarin before 6 weeks.${r(1)}</li><li>Flares: steroids, azathioprine; severe nephritis — MDT.</li><li>Postpartum: LMWH 6 weeks in APS; breastfeeding compatible with HCQ, AZA, prednisolone.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("hydroxychloroquine")}; ${dr("aspirin")}; ${dr("enoxaparin")}; ${dr("azathioprine")}; ${dr("prednisolone")}; ${dr("ciclosporin")}; ${dr("nifedipine")}; ${dr("labetalol")}. Stop mycophenolate, ${dr("methotrexate")}, ${dr("cyclophosphamide")}, ${dr("warfarin")} (after 6 weeks).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Previous CHB-affected baby: HCQ reduces recurrence; intensive monitoring.</li><li>Lupus nephritis: high PE risk — tight BP control.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Unplanned pregnancy on mycophenolate", "Stop MMF, switch to azathioprine, counsel"],["28 weeks, BP 150/100, proteinuria, low C3", "Nephritis flare vs PE — sFlt-1/PlGF, sediment, MDT"],["Anti-Ro positive, fetal PR prolonged", "Urgent fetal medicine"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Flare, pre-eclampsia, miscarriage, stillbirth, FGR, preterm birth, thrombosis, neonatal lupus/CHB.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Combined obstetric-rheumatology clinic every 4 weeks (more often later); postpartum flare watch.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("SLE/APS planning pregnancy", [F.s("Counsel; check activity, aPL, anti-Ro/La"), F.a, F.d("Quiescent ≥ 6 months on safe drugs?"), F.b([["Yes", F.e("Proceed: HCQ + aspirin ± heparin; monitor")], ["No", F.e("Defer; contraception; switch drugs")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Stopping HCQ in pregnancy", "Flares", "Continue"],["Missing anti-Ro screen", "Missed CHB", "Test"],["Mycophenolate at conception", "Teratogenic", "Switch ≥ 6 weeks prior"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Drug to continue in pregnancy?", "Hydroxychloroquine.")}
${qa("Intern/MO", "Prophylaxis for APS pregnancy?", "Low-dose aspirin + heparin.")}
${qa("Specialist", "Antibody linked to congenital heart block?", "Anti-Ro/SSA (± anti-La).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Andreoli L, et al. EULAR recommendations for women's health in SLE/APS (PMC5446003) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5446003" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">BMJ Rheum summaries: women's health in lupus and APS (via search summary). <a href="https://blogs.bmj.com/rheumsummaries/2018/08/10/womens-health-in-lupus-and-aps" target="_blank" rel="noopener">BMJ</a></li>
<li id="ref-3">Pregnancy in SLE review (PMC11034817) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11034817" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["HCQ, aspirin, APS heparin, anti-Ro risk", "<span class='warn'>Search summary</span>", "EULAR 2017"],["Drug switches, monitoring schedule, 6-month quiescence", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "slepregcalc"]], "qc")}
` }
]
});
