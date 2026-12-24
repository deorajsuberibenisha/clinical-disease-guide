/* Cardiac sarcoidosis — NEW (batch N-315, 22 Dec 2026). Related: sarcoidosis, bradycardia-heart-block, ventricular-tachycardia, dilated-cardiomyopathy, cardiomyopathy-adult, acute-heart-failure, pacemaker-devices, sudden-cardiac-death-young, ecg-interpretation, ambulatory-ecg-monitoring. Sources (search summaries): HRS 2014 expert consensus (Birnie, Heart Rhythm — diagnostic criteria; isolated CS pathway without biopsy); 2024 European clinical consensus on management of cardiac sarcoidosis (PubMed 38923509; ACC key points — corticosteroids first-line; early second-line agent); 2025 international Delphi on imaging (Mayo summary — PET co-primary with CMR; PET after abnormal or normal CMR if moderate/high pretest; LGE quantification); reviews PMC7092931, PMC7788397. Prevalence, presentations, CMR pattern, ICD criteria recalled, marked. Calculator: csarcalc. */
registerPage({
id: "cardiac-sarcoidosis",
title: "Cardiac sarcoidosis",
subtitle: "Granulomatous myocardial infiltration. Clinically evident in about 5% of people with sarcoidosis but found in about 25% at autopsy (recalled); it may be isolated to the heart. Presentations (recalled): unexplained high-grade AV block in adults under 60, ventricular tachycardia, heart failure, sudden death. Diagnosis (via search summary): HRS 2014 consensus: histology, or extracardiac sarcoid plus clinical/imaging criteria; a pathway exists for isolated cardiac sarcoidosis without biopsy; 2025 Delphi: FDG-PET is co-primary with CMR. Proceed to FDG-PET after an abnormal CMR, or after a normal CMR when pretest probability is moderate or high. Quantify LGE; Recalled: CMR shows patchy mid-wall or epicardial LGE (basal septum); FDG-PET needs dietary preparation to suppress normal uptake; Treatment (via search summary; 2024 European consensus): corticosteroids first-line, with an early second-line agent (e.g. methotrexate) to limit steroid toxicity. Recalled: ICD for sustained VT, LVEF 35% or less, and often for LVEF 36–49% with LGE or pacing indication; heart failure therapy; AV block needs pacing (consider ICD-capable device); serial FDG-PET to guide therapy.",
age: "Adults (25–60)", specs: ["cardio","resp","rheum"],
keywords: ["cardiac sarcoidosis","unexplained heart block young adult","ventricular tachycardia sarcoid","FDG-PET cardiac inflammation","cardiac MRI late gadolinium basal septum","isolated cardiac sarcoidosis","HRS consensus sarcoidosis","corticosteroids methotrexate cardiac","ICD cardiac sarcoidosis","endomyocardial biopsy granuloma","sarcoidosis screening ECG Holter","heart failure granulomatous"],
related: ["sarcoidosis","bradycardia-heart-block","ventricular-tachycardia","dilated-cardiomyopathy","cardiomyopathy-adult","acute-heart-failure","pacemaker-devices","sudden-cardiac-death-young","ecg-interpretation","ambulatory-ecg-monitoring"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Unexplained heart block or ventricular tachycardia in an adult under 60 — or any cardiac symptoms in someone with sarcoidosis — should prompt cardiac MRI and FDG-PET for cardiac sarcoidosis; treat active inflammation with corticosteroids plus an early steroid-sparing agent, give guideline heart failure therapy, and implant an ICD-capable device when there is VT, reduced LVEF or a pacing indication.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Clue</h4><p>Heart block &lt; 60.</p></div>
<div><h4>Other</h4><p>VT, HF.</p></div>
<div><h4>Imaging</h4><p>CMR + FDG-PET.</p></div>
<div><h4>Rx</h4><p>Steroid + MTX.</p></div>
<div><h4>Device</h4><p>ICD often.</p></div>
<div><h4>Can be</h4><p>Isolated.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, ECG, Holter and echo are available at JDWNRH; cardiac MRI/FDG-PET and ICDs require referral abroad — young adults with unexplained heart block need this referral ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Leading cause of death in sarcoidosis in some populations (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Non-caseating granulomas → scar; conduction system and basal septum predilection.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Biopsy requirement; treatment response metrics.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Syncope, palpitations, breathlessness, sudden death.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Giant cell myocarditis, ARVC, Lyme carditis, DCM, amyloid.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>ECG, Holter, echo, CMR, FDG-PET, chest CT, EMB/extracardiac biopsy.</li></ul>
` },

{ id: "staging", title: "Cardiac sarcoid tool", html: `
<p>Enter findings: the tool suggests next steps.</p>
<div class="calc" data-calc="csarcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Immunosuppression + arrhythmia/HF care.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("prednisolone")}; ${dr("methotrexate")}; ${dr("bisoprolol")}; ${dr("enalapril")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: high arrhythmia risk — cardio-obstetric care.</li><li>Isolated CS: biopsy of PET-avid site if possible.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["45-year-old with complete heart block", "CMR/PET before labelling idiopathic"],["Sarcoid + palpitations", "Holter + CMR"],["LVEF 40% + LGE", "ICD discussion"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Sudden death, heart failure, recurrent VT.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>FDG-PET at 3–6 months on therapy; device checks.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Unexplained AV block/VT < 60", [F.s("CMR ± FDG-PET"), F.a, F.d("Pattern of CS?"), F.b([["Yes", F.e("Steroid + MTX; ICD-capable device")], ["No", F.e("Other cardiomyopathy")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Simple pacemaker in young AV block", "Missed CS; no ICD", "Image first"],["No PET prep", "False results", "Diet protocol"],["Long-term high-dose steroid alone", "Toxicity", "Early MTX"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classic presentation?", "Heart block in young adult.")}
${qa("Intern/MO", "Imaging pair?", "CMR + FDG-PET.")}
${qa("Specialist", "First-line therapy?", "Corticosteroids + early steroid-sparing agent.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">2024 European consensus on cardiac sarcoidosis (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/38923509/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">ACC. Management of cardiac sarcoidosis key points (via search summary). <a href="https://www.acc.org/latest-in-cardiology/ten-points-to-remember/2024/08/19/15/18/management-of-cardiac-sarcoidosis" target="_blank" rel="noopener">ACC</a></li>
<li id="ref-3">Cardiac sarcoidosis imaging consensus (via search summary). <a href="https://www.mayoclinic.org/medical-professionals/cardiovascular-diseases/news/cardiac-sarcoidosis-global-experts-reach-consensus-on-optimal-imaging-for-patients/mac-20593092" target="_blank" rel="noopener">Mayo</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Diagnosis, imaging, steroids", "<span class='warn'>Search summary</span>", "HRS/European"],["ICD criteria, prevalence", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "csarcalc"]], "qc")}
` }
]
});
