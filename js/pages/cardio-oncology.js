/* Cardio-oncology: cardiotoxicity of cancer therapy — NEW (batch N-254, 22 Dec 2026). Related: breast-cancer-adult, dilated-cardiomyopathy, hf-adult, echocardiogram-interpretation, natriuretic-peptide-interpretation, cancer-survivorship, immune-checkpoint-inhibitor-toxicity, hodgkin-lymphoma, cardiovascular-risk-assessment, chemo-symptoms. Sources (search summaries): 2022 ESC Guidelines on cardio-oncology (Lyon et al., Eur Heart J 2022;43:4229; ESC page; ACC key points; PMC10316349 review): CTR-CVT umbrella term using IC-OS standardised definitions (CTRCD, ICI myocarditis, vascular toxicity, hypertension), baseline risk assessment and surveillance protocols. Numeric CTRCD grading thresholds, HFA-ICOS details, drug-specific toxicities and ICI myocarditis treatment recalled, marked. Calculator: ctrcdcalc. */
registerPage({
id: "cardio-oncology",
title: "Cardio-oncology: cardiotoxicity of cancer therapy",
subtitle: "Cancer therapy-related cardiovascular toxicity (CTR-CVT) covers: Cardiac dysfunction (CTRCD): anthracyclines (dose-dependent, cumulative doxorubicin over 250 mg/m² high risk), HER2 therapy (trastuzumab, usually reversible), VEGF inhibitors, proteasome inhibitors, chest radiotherapy; Immune checkpoint inhibitor (ICI) myocarditis: rare but up to 25–50% mortality; early in treatment; Hypertension (VEGF and tyrosine kinase inhibitors); Arrhythmia: AF (ibrutinib), QT prolongation; Vascular toxicity: 5-FU or capecitabine vasospasm, arterial thrombosis (ponatinib, cisplatin); VTE; Late radiation heart disease: valves, coronaries, pericardium; ESC 2022 cardio-oncology guideline (IC-OS definitions). Asymptomatic CTRCD: Severe: new LVEF under 40%; Moderate: LVEF fall of 10 points or more to 40–49%, OR under 10 points to 40–49% plus a relative GLS fall over 15% or rising troponin or NP; Mild: LVEF 50% or more with a relative GLS fall over 15% and/or rising troponin or NP; Symptomatic CTRCD is heart failure, graded by severity. Baseline (before potentially cardiotoxic therapy): HFA-ICOS risk assessment, ECG, echo (with GLS), troponin and NP for medium or high risk; optimise CV risk factors. Surveillance: echo and biomarkers during anthracycline and HER2 therapy per risk (e.g. echo every 3 months on trastuzumab); ECG and troponin early in ICI therapy. Management (multidisciplinary, cardio-oncology): Mild: continue therapy, consider ACEi or ARB and beta-blocker; Moderate: continue anthracycline or HER2 therapy with cardioprotection and closer monitoring; Severe or symptomatic: interrupt therapy, start guideline-directed HF therapy, then MDT decision on restart; Primary prevention in high-risk patients: ACEi or ARB, beta-blocker, statin; dexrazoxane or liposomal doxorubicin for high cumulative doses; ICI myocarditis (troponin rise, ECG changes, myositis or myasthenia overlap): stop ICI, high-dose methylprednisolone 500–1000 mg IV for 3–5 days, monitor; escalate if refractory; Long-term survivors (childhood cancer, anthracycline, chest RT): lifelong CV surveillance.",
age: "Adults and childhood cancer survivors", specs: ["cardio","onc"],
keywords: ["cardio-oncology","cancer therapy related cardiac dysfunction CTRCD","anthracycline cardiotoxicity","trastuzumab cardiotoxicity","HFA-ICOS risk","GLS 15% relative decline","immune checkpoint inhibitor myocarditis","5-FU vasospasm","radiation heart disease","dexrazoxane","ESC 2022 cardio-oncology","cancer survivor heart surveillance"],
related: ["breast-cancer-adult","dilated-cardiomyopathy","hf-adult","echocardiogram-interpretation","natriuretic-peptide-interpretation","cancer-survivorship","immune-checkpoint-inhibitor-toxicity","hodgkin-lymphoma","cardiovascular-risk-assessment","chemo-symptoms"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Before anthracyclines, HER2, VEGF, ICI or chest radiotherapy: baseline risk (HFA-ICOS), ECG, echo with GLS, troponin/NP; monitor during therapy; grade CTRCD (severe LVEF &lt; 40%; moderate 40–49% with ≥ 10-point fall; mild GLS fall &gt; 15% or biomarker rise); give ACEi/ARB + beta-blocker, interrupt for severe or symptomatic dysfunction; ICI myocarditis → stop ICI, IV methylprednisolone.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Before</h4><p>Risk, echo, biomarkers.</p></div>
<div><h4>During</h4><p>Monitor.</p></div>
<div><h4>Severe</h4><p>LVEF &lt; 40%.</p></div>
<div><h4>Protect</h4><p>ACEi + BB.</p></div>
<div><h4>ICI</h4><p>Myocarditis.</p></div>
<div><h4>Survivors</h4><p>Lifelong.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Breast cancer patients receiving anthracyclines/trastuzumab in Bhutan or abroad need baseline and follow-up echo — coordinate between oncology and JDWNRH cardiology; enalapril and carvedilol/bisoprolol are available for cardioprotection ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Heart disease is a leading cause of death in cancer survivors ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Anthracycline topoisomerase-2β injury (irreversible); HER2 blockade (reversible); immune-mediated myocarditis.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Primary prevention for all vs high-risk only.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Breathlessness, oedema, palpitations, chest pain, often asymptomatic.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Anaemia, PE, pericardial disease, progression of cancer.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Echo (LVEF, GLS), troponin, NT-proBNP, ECG; CMR for myocarditis.</li></ul>
` },

{ id: "staging", title: "CTRCD tool", html: `
<p>Enter LVEF and GLS: the tool grades cardiotoxicity.</p>
<div class="calc" data-calc="ctrcdcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Grade-based; MDT.${r(1,2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("enalapril")}; ${dr("carvedilol")}; ${dr("bisoprolol")}; ${dr("atorvastatin")}; ${dr("methylprednisolone")} (ICI myocarditis).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Childhood survivors: long-term echo.</li><li>Elderly with CV disease: high risk.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["On trastuzumab, LVEF 60 → 46%", "Moderate CTRCD — cardioprotection, continue with MDT"],["Week 3 of ICI, troponin high, ptosis", "ICI myocarditis + myasthenia — stop ICI, IV steroids"],["5-FU, chest pain with ST elevation", "Vasospasm — stop, nitrates/CCB"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>HF, arrhythmia, death, interrupted cancer therapy.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Echo at end of therapy and at 12 months; survivors long term.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Cardiotoxic therapy planned", [F.s("Baseline risk + echo"), F.a, F.d("LVEF/GLS/biomarker change?"), F.b([["Yes", F.e("Grade → cardioprotect / interrupt")], ["No", F.e("Continue surveillance")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["No baseline echo", "Cannot detect change", "Baseline"],["Stopping trastuzumab for mild change", "Worse cancer outcome", "Grade-based"],["Missing ICI myocarditis", "High mortality", "Troponin early"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Irreversible cardiotoxin?", "Anthracycline.")}
${qa("Intern/MO", "Severe CTRCD?", "LVEF &lt; 40%.")}
${qa("Specialist", "ICI myocarditis treatment?", "Stop ICI, IV methylprednisolone.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ESC 2022 cardio-oncology guidelines (via search summary). <a href="https://www.escardio.org/Guidelines/Clinical-Practice-Guidelines/Cardio-Oncology-Guidelines" target="_blank" rel="noopener">ESC</a></li>
<li id="ref-2">ACC. 2022 ESC cardio-oncology key points (via search summary). <a href="https://www.acc.org/latest-in-cardiology/ten-points-to%20remember/2022/08/29/00/01/2022-esc-guidelines-on-cardio-oncology-esc-2022" target="_blank" rel="noopener">ACC</a></li>
<li id="ref-3">Review of ESC 2022 cardio-oncology (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10316349" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Scope, IC-OS definitions", "<span class='warn'>Search summary</span>", "ESC 2022"],["Numeric thresholds, drugs, ICI treatment", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "ctrcdcalc"]], "qc")}
` }
]
});
