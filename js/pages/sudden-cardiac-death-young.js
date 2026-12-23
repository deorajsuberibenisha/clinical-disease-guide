/* Sudden cardiac death in the young and family screening (SADS) — NEW (batch N-276, 22 Dec 2026). Related: inherited-arrhythmia-syndromes, hypertrophic-cardiomyopathy, arrhythmogenic-cardiomyopathy, coronary-artery-anomalies, athletes-heart, athlete-cardiac-screening, syncope-child, myocarditis, genetic-counselling, arrest-adult. Sources (search summaries): 2022 ESC Guidelines for management of patients with ventricular arrhythmias and prevention of SCD (Zeppenfeld K, et al. Eur Heart J 2022; ESC Essential Messages; ACC key points): comprehensive autopsy advised for sudden deaths &lt; 50 years and desirable in all; clinical and genetic evaluation of SADS decedents and families can reach a diagnosis; systematic family management; genetic testing indications. Incidence, cause distribution, warning signs, specific family screening tests, AED data and bereavement support recalled, marked. Calculator: sadscalc. */
registerPage({
id: "sudden-cardiac-death-young",
title: "Sudden cardiac death in the young and family screening (SADS)",
subtitle: "Sudden death from a cardiac cause in people aged 1–40 (some definitions up to 50). Incidence about 1–3 per 100,000 per year. Causes: Structurally normal heart at autopsy (\"sudden arrhythmic death syndrome\", SADS), about 30–40%: likely channelopathies (long QT, Brugada, CPVT) or other arrhythmic causes; Cardiomyopathies (HCM, ARVC, DCM), myocarditis, coronary artery anomalies, premature coronary artery disease (familial hypercholesterolaemia), aortic dissection (Marfan), WPW, valvular disease, drugs (cocaine, stimulants); Warning signs before death (often missed): exertional syncope, syncope with loud noise or emotion (LQT2), syncope during swimming (LQT1), seizures with sudden collapse, chest pain or palpitations on exertion, family history of sudden death under 40–50, drowning or unexplained road accidents in a capable person. After a sudden unexplained death (2022 ESC VA/SCD guideline, search-based): A comprehensive autopsy by an expert cardiac pathologist is advised for sudden deaths under 50 and desirable in all cases, with retention of tissue or blood for DNA (molecular autopsy, i.e. post-mortem genetic testing), plus toxicology; Clinical and genetic evaluation of SADS decedents and their families can reach a diagnosis in a substantial proportion; Refer families to a specialist inherited cardiac conditions clinic; Family screening of first-degree relatives (recalled): history; 12-lead ECG (including high precordial leads for Brugada), echocardiogram, exercise ECG (CPVT, long QT), 24-hour Holter; ajmaline or flecainide challenge for Brugada in selected; cardiac MRI if indicated; cascade genetic testing if a pathogenic variant is found in the deceased. Repeat screening in children and young relatives over time (diseases can appear later). Prevention in the community: pre-participation screening (debated), public CPR training and AED access (survival falls about 10% per minute without defibrillation), emergency action plans in schools and sports venues. Survivors: ICD and treatment of the cause. Support bereaved families (psychological support; grief and anxiety are common).",
age: "Children and young adults (1–40 years)", specs: ["cardio","paeds"],
keywords: ["sudden cardiac death young","sudden arrhythmic death syndrome SADS","molecular autopsy post mortem genetic testing","family screening sudden death first degree relatives","inherited cardiac conditions clinic","exertional syncope warning sign","ESC 2022 ventricular arrhythmias sudden death","channelopathy long QT Brugada CPVT","AED public access defibrillation","cascade genetic testing","unexplained drowning young","bereaved family support"],
related: ["inherited-arrhythmia-syndromes","hypertrophic-cardiomyopathy","arrhythmogenic-cardiomyopathy","coronary-artery-anomalies","athletes-heart","athlete-cardiac-screening","syncope-child","myocarditis","genetic-counselling","arrest-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Sudden cardiac death under 40 is often due to channelopathies (structurally normal heart), cardiomyopathies, myocarditis or coronary anomalies; warning signs include exertional or emotion-triggered syncope and family sudden deaths; after a sudden unexplained death arrange expert autopsy with DNA retention (molecular autopsy) and toxicology, then screen first-degree relatives (ECG, echo, exercise test, Holter ± drug challenge, cascade genetics) in an inherited cardiac conditions clinic, and support the bereaved.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Commonest</h4><p>SADS.</p></div>
<div><h4>Warning</h4><p>Exertional syncope.</p></div>
<div><h4>Autopsy</h4><p>+ DNA.</p></div>
<div><h4>Family</h4><p>ECG, echo, exercise.</p></div>
<div><h4>Genetics</h4><p>Cascade.</p></div>
<div><h4>Community</h4><p>CPR + AED.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Forensic and cardiac pathology services are limited in Bhutan; after a sudden unexplained death in a young person, keep a blood sample (EDTA) for DNA where possible, and refer first-degree relatives for ECG and echo at JDWNRH; promote CPR training and AEDs in schools, sports grounds and Dzong events ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Devastating, partly preventable ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Ventricular arrhythmia from electrical or structural substrate, often triggered by exertion/emotion.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Pre-participation screening; extent of family testing.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Prodromal syncope, palpitations, chest pain; family history.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Epilepsy (SUDEP), drugs, non-cardiac causes (PE, haemorrhage, asthma).</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Autopsy + molecular autopsy + toxicology; family ECG/echo/exercise/Holter/genetics.</li></ul>
` },

{ id: "staging", title: "Family screening tool", html: `
<p>Tick findings: the tool suggests screening steps.</p>
<div class="calc" data-calc="sadscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Diagnose cause, screen family, prevent.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Depends on diagnosis: beta-blockers (LQT, CPVT), ICD; avoid QT-prolonging drugs in LQT.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children of the deceased: repeated screening through adolescence.</li><li>Athletes: sports cardiology decisions.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["19-year-old found dead in bed, normal autopsy", "SADS — molecular autopsy, family ECGs"],["Sibling has QTc 490 ms", "LQT — beta-blocker, genetics"],["Teenager faints when alarm clock rings", "LQT2 — urgent ECG"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Further family deaths if unscreened; psychological trauma.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Periodic re-screening of young relatives.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Sudden unexplained death, young person", [F.s("Expert autopsy + DNA + toxicology"), F.a, F.d("Diagnosis found?"), F.b([["Yes", F.e("Targeted family screening + cascade genetics")], ["No", F.e("SADS: broad family screening (ECG, echo, exercise, Holter)")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelling exertional syncope 'vasovagal'", "Missed channelopathy/HCM", "ECG + echo"],["No DNA retained", "Lost diagnosis", "Keep sample"],["Not screening family", "Preventable deaths", "Refer to ICC clinic"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "SADS meaning?", "Sudden death with normal heart at autopsy.")}
${qa("Intern/MO", "Molecular autopsy?", "Post-mortem genetic testing.")}
${qa("Specialist", "First-degree relative tests?", "ECG, echo, exercise ECG, Holter ± drug challenge, genetics.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Zeppenfeld K, et al. 2022 ESC ventricular arrhythmias and SCD guidelines (via search summary). <a href="https://www.escardio.org/Guidelines/Clinical-Practice-Guidelines/All-ESC-Practice-Guidelines/ventricular-arrhythmias-and-the-prevention-of-sudden-cardiac-death" target="_blank" rel="noopener">ESC</a></li>
<li id="ref-2">ESC 2022 VA/SCD guidelines — essential messages (via search summary). <a href="https://Www.escardio.org/static-file/Escardio/Guidelines/Products/Essential%20Messages/2022%20Gls%20EM/2022%20VASCD%20Guidelines_Essential%20messages.pdf" target="_blank" rel="noopener">PDF</a></li>
<li id="ref-3">ACC. 2022 ESC guidelines for VAs: key points (via search summary). <a href="https://www.acc.org/latest-in-cardiology/ten-points-to-remember/2022/09/02/14/23/2022-esc-guidelines-for-vas-esc-2022" target="_blank" rel="noopener">ACC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Autopsy, SADS family evaluation", "<span class='warn'>Search summary</span>", "ESC 2022"],["Causes, screening tests, prevention", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "sadscalc"]], "qc")}
` }
]
});
