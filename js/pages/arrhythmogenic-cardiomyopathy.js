/* Arrhythmogenic cardiomyopathy (ARVC) — NEW (batch N-191, 22 Dec 2026). Related: inherited-arrhythmia-syndromes, ventricular-tachycardia, hypertrophic-cardiomyopathy, dilated-cardiomyopathy, syncope-adult, arrest-adult, premature-ventricular-complexes, myocarditis, sarcoidosis, palpitations-approach. Sources (search summaries): Arbelo E, et al. 2023 ESC Guidelines for management of cardiomyopathies (Eur Heart J 2023;44:3503–3626; PubMed 37622657): Padua criteria standard for ARVC diagnosis; keywords ICD, sports. Padua criteria 2020 (RV and LV involvement sets) and European Task Force update (six-category structure; right-dominant, biventricular, left-dominant variants) (PMC11440389; MDC Berlin; Unipd TCM 2024; Dtsch Arztebl Int 2025; Leiden; PMC10540004): preparticipation screening, modulating exercise to reduce progression and SCD. Major/minor criteria, ICD for aborted SCA/haemodynamically unstable VT (secondary), ARVC risk calculator for primary prevention, beta-blocker, sotalol/amiodarone, catheter ablation, avoid competitive/high-intensity sport, genetic testing and cascade screening every 1–3 years, differential sarcoidosis/myocarditis, HF therapy recalled, marked. Calculator: arvccheck. */
registerPage({
id: "arrhythmogenic-cardiomyopathy",
title: "Arrhythmogenic cardiomyopathy (ARVC)",
subtitle: "Arrhythmogenic cardiomyopathy is an inherited heart muscle disease, mostly from desmosomal gene variants (PKP2, DSP, DSG2), in which myocardium is replaced by fibrofatty tissue. The classic form is right-dominant (ARVC), with biventricular and left-dominant variants. It causes ventricular arrhythmias and sudden death in young people and athletes, and later heart failure. Look for palpitations, syncope, VT with LBBB morphology, T-wave inversion in V1–V3, epsilon waves, RV dilatation on echo or MRI, and a family history. The 2023 ESC cardiomyopathy guideline uses the Padua criteria. Management is restriction of high-intensity exercise, beta-blockers, an ICD for high arrhythmic risk, and family screening.",
age: "Adolescents and young adults (10–50)", specs: ["cardio","medicine"],
keywords: ["arrhythmogenic right ventricular cardiomyopathy","ARVC","arrhythmogenic cardiomyopathy","ACM","desmosomal","PKP2","epsilon wave","T wave inversion V1-V3","ventricular tachycardia LBBB","sudden cardiac death athlete","Padua criteria","ICD cardiomyopathy"],
related: ["inherited-arrhythmia-syndromes","ventricular-tachycardia","hypertrophic-cardiomyopathy","dilated-cardiomyopathy","syncope-adult","arrest-adult","premature-ventricular-complexes","myocarditis","sarcoidosis","palpitations-approach"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">2023 ESC guideline adopts Padua criteria;${r(1,2)} three phenotypes — right-dominant, biventricular, left-dominant;${r(2)} exercise modulation may reduce progression and SCD.${r(3)}</p>
<div class="glance">
<div><h4>Who</h4><p>Young, athletes.</p></div>
<div><h4>ECG</h4><p>TWI V1–V3, epsilon.</p></div>
<div><h4>VT</h4><p>LBBB morphology.</p></div>
<div><h4>Image</h4><p>Echo, CMR.</p></div>
<div><h4>Prevent</h4><p>Stop intense sport.</p></div>
<div><h4>ICD</h4><p>High risk.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Syncope during exertion or a family history of sudden young death needs ECG and echo, with cardiology referral at JDWNRH; CMR and ICD implantation may require referral abroad ${LB.loc()}. Advise patients and gene-positive relatives to avoid competitive and endurance sport ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Prevalence ~1 in 2000–5000; important cause of sudden death in young athletes ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Desmosome dysfunction → myocyte detachment and death under mechanical stress (exercise) → fibrofatty replacement → re-entrant VT, ventricular dysfunction.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Primary prevention ICD thresholds and use of risk calculators.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Palpitations, presyncope/syncope (exertional), sudden cardiac arrest, later RV or biventricular failure; often asymptomatic relatives.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>RVOT idiopathic VT (normal heart), cardiac sarcoidosis, myocarditis, DCM, athlete's heart, Brugada syndrome, pulmonary hypertension.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>12-lead ECG, signal-averaged ECG, Holter (PVC burden, NSVT).</li><li>Echo and cardiac MRI (RV dilatation, regional akinesia, LGE).${r(2)}</li><li>Genetic testing; family screening; exercise testing.</li></ul>
` },

{ id: "staging", title: "ARVC tool", html: `
<p>Tick features: the tool flags suspicion and risk.</p>
<div class="calc" data-calc="arvccheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Avoid competitive and high-intensity endurance exercise.${r(3)}</li><li>Beta-blocker for symptoms/arrhythmia; sotalol or amiodarone if needed.</li><li>ICD after cardiac arrest or unstable VT; primary prevention by risk assessment (syncope, NSVT, RV/LV dysfunction, PVC burden).${r(1)}</li><li>Catheter ablation for recurrent VT.</li><li>Heart failure therapy; transplant in end-stage.</li><li>Genetic counselling and cascade screening.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("bisoprolol")}; ${dr("metoprolol")}; ${dr("amiodarone_iv")}; ${dr("sacubitril")}; ${dr("furosemide")}; sotalol (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: usually tolerated; continue beta-blocker.</li><li>Gene-positive phenotype-negative relatives: periodic screening, exercise advice.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Footballer, syncope, TWI V1–V3", "Stop sport, echo/CMR, Holter, cardiology"],["VT with LBBB superior axis", "ARVC vs RVOT — imaging"],["Brother died suddenly at 25", "Family screening ECG/echo/genetics"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Sudden death, recurrent VT/ICD shocks, heart failure, thromboembolism.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Yearly ECG, Holter, imaging; relatives every 1–3 years.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Young person with exertional syncope/VT", [F.s("ECG, Holter, echo/CMR"), F.a, F.d("Padua/Task Force criteria?"), F.b([["Yes", F.e("Exercise restriction, beta-blocker, ICD risk assessment, family screening")], ["No", F.e("Other causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelling as benign RVOT VT", "Missed ARVC", "Imaging"],["Allowing return to sport", "SCD", "Restrict"],["No family screening", "Missed relatives", "Cascade"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Pathology?", "Fibrofatty replacement of myocardium.")}
${qa("Intern/MO", "ECG clue?", "T-wave inversion V1–V3, epsilon wave.")}
${qa("Specialist", "Diagnostic criteria in 2023 ESC?", "Padua criteria.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Arbelo E, et al. 2023 ESC Guidelines for management of cardiomyopathies (PubMed 37622657) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/37622657" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Arrhythmogenic cardiomyopathy diagnosis — Padua/European Task Force (PMC11440389) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11440389" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">ARVC review (Dtsch Arztebl Int 2025) (via search summary). <a href="https://di.aerzteblatt.de/int/archive/article/243813" target="_blank" rel="noopener">Ärzteblatt</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Padua criteria, phenotypes, exercise modulation", "<span class='warn'>Search summary</span>", "ESC 2023/reviews"],["ICD criteria, drugs", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "arvccheck"]], "qc")}
` }
]
});
