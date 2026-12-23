/* D-dimer: when to test and how to interpret — NEW (batch N-231, 22 Dec 2026). Related: vte-adult, vte-pregnancy, cancer-associated-thrombosis, dic-adult, aortic-aneurysm-dissection, chest-pain-adult-approach, breathlessness-approach, coagulation-tests, imaging-radiation-safety, oedema-adult. Sources (search summaries): ADJUST-PE (Righini et al., JAMA 2014; Geneva archive; BUMC summary): age × 10 cutoff for ≥ 50 years increased proportion with PE excluded among non-high probability; benefit most pronounced &gt; 70 years; RCT of YEARS + age-adjusted vs age-adjusted alone (Freund et al., JAMA 2021; ACC journal scan): non-inferior, reduced chest imaging; PEGeD (Kearon et al.): D-dimer &lt; 1000 with low C-PTP, &lt; 500 with moderate; caution where D-dimer &lt; 1000 but above age-adjusted (8.7% VTE in one cohort; PMC10410134); systematic review of fixed, age-adjusted and probability-dependent thresholds (PMC9684767) all acceptable safety; NICE NG158 evidence review on D-dimer (age-adjusted, point-of-care). PERC criteria, Wells cut-offs, non-VTE causes, units recalled, marked. Calculator: ddimcalc. */
registerPage({
id: "d-dimer-interpretation",
title: "D-dimer: when to test and how to interpret",
subtitle: "D-dimer is a fibrin degradation product. It is highly sensitive but not specific for venous thromboembolism (VTE). Its value is in ruling out DVT or PE in patients with low or intermediate (non-high) clinical probability. Never use it alone, never in high probability (go straight to imaging), and never to diagnose VTE. Steps: <ol> Assess pretest probability: Wells score (PE: ≤ 4 \"PE unlikely\"; DVT: ≤ 1 unlikely), YEARS criteria, or the revised Geneva score; Apply PERC in low-gestalt ED patients (age under 50, HR under 100, SpO₂ ≥ 95%, no haemoptysis, no oestrogen, no previous VTE, no unilateral leg swelling, no recent surgery or trauma). If all are negative, no D-dimer is needed; Choose the threshold: Standard under 500 ng/mL FEU; Age-adjusted (age × 10 ng/mL for age ≥ 50; ADJUST-PE) increases the number of older patients in whom PE can be excluded safely; YEARS: under 1000 ng/mL if no YEARS items (signs of DVT, haemoptysis, PE most likely); under 500 if ≥ 1 item; PEGeD: under 1000 with low pretest probability, under 500 with moderate; Below the threshold, VTE is excluded (3-month VTE risk under 1–2%). Above it, image with CTPA or V/Q for PE, or compression ultrasound for DVT;</ol> Causes of raised D-dimer other than VTE: age, pregnancy, infection or sepsis, cancer, surgery, trauma, DIC, aortic dissection, inflammation, liver disease, renal failure, COVID-19, sickle crisis and recent bleeding. This reduces usefulness in inpatients, older adults and pregnancy (pregnancy-adapted YEARS can be used). Assays differ (FEU vs DDU units; DDU ≈ FEU/2), so know your lab.",
age: "Adults (adapted in pregnancy)", specs: ["medicine","emerg","resp"],
keywords: ["D-dimer","age-adjusted D-dimer","ADJUST-PE","YEARS algorithm","PEGeD","Wells score PE","PERC rule","rule out pulmonary embolism","rule out DVT","D-dimer FEU DDU","raised D-dimer causes","NICE NG158"],
related: ["vte-adult","vte-pregnancy","dic-adult","aortic-aneurysm-dissection","chest-pain-adult-approach","breathlessness-approach","coagulation-tests","imaging-radiation-safety","oedema-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Use D-dimer only to rule out VTE in non-high clinical probability; use age-adjusted (age × 10) or probability-adjusted (YEARS/PEGeD) thresholds; image if positive or if probability is high; many non-VTE causes.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Role</h4><p>Rule out.</p></div>
<div><h4>First</h4><p>Pretest probability.</p></div>
<div><h4>Threshold</h4><p>500 / age × 10.</p></div>
<div><h4>YEARS</h4><p>1000 if 0 items.</p></div>
<div><h4>High prob</h4><p>Image directly.</p></div>
<div><h4>Units</h4><p>FEU vs DDU.</p></div>
</div>
${box("bt", "Bhutan note", `<p>D-dimer is available at JDWNRH and regional referral hospitals; CTPA is limited to referral centres — use Wells/YEARS with D-dimer to decide who needs transfer for imaging, and start anticoagulation while awaiting imaging if probability is high ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>A good negative test, a poor positive test ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Plasmin cleaves cross-linked fibrin → D-dimer; any fibrin turnover raises it.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Age-adjusted vs probability-adjusted thresholds.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Suspected DVT/PE: leg swelling, pleuritic pain, breathlessness, tachycardia.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Non-VTE causes of raised D-dimer listed above.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Pretest score, D-dimer (know assay/units).</li><li>CTPA/V/Q, compression ultrasound.</li></ul>
` },

{ id: "staging", title: "D-dimer tool", html: `
<p>Enter age, D-dimer and Wells/YEARS: the tool gives the threshold and decision.</p>
<div class="calc" data-calc="ddimcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Probability → D-dimer → imaging.${r(3)}</li><li>Anticoagulate if confirmed.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>If confirmed: ${dr("apixaban")}; ${dr("enoxaparin")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: pregnancy-adapted YEARS; D-dimer rises through gestation.</li><li>Cancer/inpatients: often positive — low yield.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Age 78, Wells 2, D-dimer 650", "Below age-adjusted 780 → PE excluded"],["Wells 7", "Skip D-dimer, CTPA"],["Septic inpatient, raised D-dimer", "Non-specific; image if clinically suspected"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Over-imaging, contrast and radiation harm from indiscriminate testing.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Safety-net advice if VTE excluded.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Suspected PE/DVT", [F.s("Pretest probability"), F.a, F.d("High?"), F.b([["Yes", F.e("Image directly")], ["No", F.e("D-dimer (adjusted threshold)")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["D-dimer in high probability", "False reassurance", "Image"],["Screening all ED patients", "Over-imaging", "Use PERC/Wells"],["Ignoring units", "Wrong threshold", "Check FEU/DDU"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Age-adjusted cutoff at 70?", "700 ng/mL FEU.")}
${qa("Intern/MO", "YEARS threshold with no items?", "1000 ng/mL.")}
${qa("Specialist", "PEGeD low probability threshold?", "1000 ng/mL.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ADJUST-PE: age-adjusted D-dimer (via search summary). <a href="https://www.bumc.bu.edu/emergencymedicine/files/2016/12/age-adjusted-d-dimer-.pdf" target="_blank" rel="noopener">BUMC</a></li>
<li id="ref-2">ACC journal scan: YEARS + age-adjusted D-dimer RCT (via search summary). <a href="https://www.acc.org/latest-in-cardiology/journal-scans/2021/12/07/18/50/effects-of-a-diagnostic-strategy" target="_blank" rel="noopener">ACC</a></li>
<li id="ref-3">NICE NG158 evidence review: D-dimer testing (via search summary). <a href="https://nice.org.uk/guidance/ng158/evidence/a-ddimer-testing-in-the-diagnosis-of-deep-vein-thrombosis-and-pulmonary-embolism-pdf-8710588334" target="_blank" rel="noopener">NICE</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Age-adjusted, YEARS, PEGeD thresholds", "<span class='warn'>Search summary</span>", "Trials/reviews"],["PERC, Wells cut-offs, non-VTE causes", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "ddimcalc"]], "qc")}
` }
]
});
