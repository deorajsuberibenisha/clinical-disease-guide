/* Familial hypercholesterolaemia — NEW (batch N-190, 22 Dec 2026). Related: lipids-adult, hypertriglyceridaemia, acs-adult, angina-adult, statin-intolerance, obesity-child, stroke-adult, pad-adult, thyroid-adult. Sources (search summaries): NICE CG71 Familial hypercholesterolaemia: identification and management (updated 2019; recommendations, PDF, addendum, NICE indicators IND203/IND204; HEE Genomics Education): Simon Broome or DLCN criteria for clinical diagnosis in primary care; refer possible/definite FH (Simon Broome) or DLCN &gt; 5 to specialist FH service for DNA testing; cascade testing using DNA test when mutation found in index; children &lt; 10, young people 10–15; lipid drug therapy usually considered by age 10; lifelong treatment; ezetimibe monotherapy if statin not tolerated, add-on to statin. LDL &gt; 4.9 / TC &gt; 7.5 thresholds, &gt; 50% LDL reduction target, high-intensity atorvastatin 80, PCSK9 inhibitors (NICE TA), homozygous FH apheresis, avoid statins in pregnancy, exclude secondary causes (hypothyroidism, nephrotic, cholestasis) recalled, marked. Calculator: fhcalc. */
registerPage({
id: "familial-hypercholesterolaemia",
title: "Familial hypercholesterolaemia",
subtitle: "Familial hypercholesterolaemia (FH) is a common autosomal dominant disorder (about 1 in 250–300) of LDL receptor, APOB or PCSK9 genes. It causes lifelong very high LDL cholesterol and premature coronary disease, which is often fatal in untreated men before 50. Suspect it if LDL is > 4.9 mmol/L in adults (total cholesterol > 7.5), with tendon xanthomas or arcus before 45, or a family history of early CHD or high cholesterol. NICE CG71 advises diagnosis with Simon Broome or Dutch Lipid Clinic criteria, referral for DNA testing, and cascade testing of relatives. Treat with high-intensity statin, adding ezetimibe and PCSK9 inhibitors to achieve > 50% LDL reduction. In children, consider statins by age 10.",
age: "From childhood; any adult with very high LDL", specs: ["cardio","medicine","paeds","endo"],
keywords: ["familial hypercholesterolaemia","FH","very high LDL cholesterol","tendon xanthoma","corneal arcus young","Simon Broome criteria","Dutch Lipid Clinic Network score","cascade testing","high-intensity statin","ezetimibe","PCSK9 inhibitor","premature coronary heart disease"],
related: ["lipids-adult","hypertriglyceridaemia","acs-adult","angina-adult","statin-intolerance","obesity-child","stroke-adult","pad-adult","thyroid-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Use Simon Broome or Dutch Lipid Clinic criteria;${r(1)} refer DLCN &gt; 5 or possible/definite FH for DNA testing and cascade testing;${r(1,2)} consider statins in children by age 10.${r(1)}</p>
<div class="glance">
<div><h4>Clue</h4><p>LDL &gt; 4.9.</p></div>
<div><h4>Signs</h4><p>Xanthomas.</p></div>
<div><h4>Family</h4><p>Early CHD.</p></div>
<div><h4>Score</h4><p>DLCN / Broome.</p></div>
<div><h4>Treat</h4><p>High-intensity statin.</p></div>
<div><h4>Family</h4><p>Cascade test.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Any adult with total cholesterol &gt; 7.5 mmol/L (or LDL &gt; 4.9) should be assessed for FH, with siblings and children tested — atorvastatin is on the essential list ${LB.loc()}. Genetic testing needs referral abroad; clinical criteria suffice to treat ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Most cases undiagnosed; treatment from youth normalises coronary risk ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Defective LDL receptor pathway → reduced LDL clearance → lifelong LDL exposure and atherosclerosis; homozygous FH extreme (LDL &gt; 13).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>LDL targets (% reduction vs absolute) and PCSK9 thresholds.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Often none; tendon xanthomas (Achilles, extensor tendons), xanthelasma, corneal arcus &lt; 45, premature angina/MI, family history.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Secondary hypercholesterolaemia (hypothyroidism, nephrotic syndrome, cholestasis, drugs), polygenic hypercholesterolaemia, familial combined hyperlipidaemia, raised Lp(a).</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Fasting lipid profile ×2, TSH, LFT, renal function, urinalysis, glucose.</li><li>DLCN/Simon Broome scoring; DNA testing via specialist.</li><li>Cardiovascular assessment (ECG; imaging if symptoms).</li></ul>
` },

{ id: "staging", title: "FH tool", html: `
<p>Enter values and tick features: the tool calculates a simplified Dutch Lipid Clinic score.</p>
<div class="calc" data-calc="fhcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Lifestyle, no smoking.</li><li>High-intensity statin (atorvastatin 40–80 mg); aim &gt; 50% LDL reduction.${r(1)}</li><li>Add ezetimibe; then PCSK9 inhibitor if LDL persistently high.${r(1)}</li><li>Children: specialist; statin usually by age 10.${r(1)}</li><li>Cascade testing of first-degree relatives.${r(2)}</li><li>Contraception and stop statins 3 months before conception.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("atorvastatin")}; ezetimibe, rosuvastatin, PCSK9 inhibitors (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Homozygous FH: specialist, apheresis.</li><li>Pregnancy: stop statins; bile acid sequestrants if needed.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["35-year-old, LDL 6.8, father MI at 45", "FH likely — atorvastatin 80, family testing"],["Child of FH parent", "Test lipids from ~age 5–10"],["LDL still 4 on max statin + ezetimibe", "PCSK9 inhibitor referral"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Premature CHD, aortic stenosis (homozygous), stroke, PAD.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Lipids 6–12 weeks after changes, then yearly; CV symptoms.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("LDL &gt; 4.9 / TC &gt; 7.5", [F.s("Exclude secondary causes; score DLCN"), F.a, F.d("Possible/definite FH?"), F.b([["Yes", F.e("High-intensity statin ± ezetimibe; cascade test")], ["No", F.e("Standard CV risk management")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Using risk calculators in FH", "Underestimate risk", "Treat as high risk"],["Not testing relatives", "Missed cases", "Cascade"],["Low-dose statin", "Insufficient LDL fall", "High intensity"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Inheritance?", "Autosomal dominant.")}
${qa("Intern/MO", "Clinical criteria?", "Simon Broome or Dutch Lipid Clinic Network.")}
${qa("Specialist", "Age to consider statin in children?", "By about 10 years.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NICE CG71. Familial hypercholesterolaemia: identification and management (via search summary). <a href="https://www.nice.org.uk/guidance/CG71/chapter/1-Guidance" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-2">HEE Genomics Education. Familial hypercholesterolaemia (via search summary). <a href="https://www.genomicseducation.hee.nhs.uk/images/resources/conditions_pdfs/Familial-hypercholesterolaemia.pdf" target="_blank" rel="noopener">HEE</a></li>
<li id="ref-3">NICE indicator IND204: FH assessment (via search summary). <a href="https://www.nice.org.uk/indicators/ind204-lipids-disorders-fh-assessment-30-years-and-over/chapter/indicator" target="_blank" rel="noopener">NICE</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Criteria, referral thresholds, cascade, children age 10", "<span class='warn'>Search summary</span>", "NICE CG71"],["Statin intensity, PCSK9, DLCN points", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "fhcalc"]], "qc")}
` }
]
});
