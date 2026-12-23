/* Premature atrial complexes (atrial ectopic beats) — NEW (batch N-276, 22 Dec 2026). Related: palpitations-approach, premature-ventricular-complexes, af-adult, supraventricular-tachycardia, ambulatory-ecg-monitoring, ecg-interpretation, thyroid-adult, osa-adult, anxiety-adult, arrhythmia-adult. Sources: no search run for this topic this batch — content recalled from Binici Z, et al. Excessive supraventricular ectopic activity and stroke (Circulation 2010), Larsen BS, et al. (JACC 2015), Himmelreich JCL, et al. frequent PACs and AF risk meta-analysis (2019), ESC 2019 SVT guideline and 2020/2024 AF guidelines, marked. Calculator: pacburdencalc. */
registerPage({
id: "premature-atrial-complexes",
title: "Premature atrial complexes (atrial ectopic beats)",
subtitle: "Early beats arising in the atria outside the sinus node. They are extremely common: on 24-hour Holter monitoring, most adults over 50 have some. Usually benign and often asymptomatic, or felt as \"skipped\" or \"extra\" beats, a thump, or a pause. ECG: an early P wave with a different shape (morphology) from the sinus P wave, followed by a normal (narrow) QRS. The PR interval may differ. Usually a non-compensatory pause. Variants: Blocked PAC: an early P wave without a QRS, which can mimic a pause or heart block. Look for the P wave in the preceding T wave; PAC with aberrant conduction: wide QRS (right bundle branch block pattern), which can be mistaken for a ventricular ectopic; Bigeminy and trigeminy; runs of 3 or more beats are atrial tachycardia; Triggers: caffeine, alcohol, nicotine, stress, sleep deprivation, stimulants (decongestants, salbutamol, cocaine), hyperthyroidism, hypokalaemia or hypomagnesaemia, lung disease, structural heart disease (atrial enlargement, mitral valve disease, heart failure), hypertension. Significance: frequent PACs (over about 500 per day, or more than 1–2% of beats) are associated with later atrial fibrillation, stroke and death in cohort studies (\"excessive supraventricular ectopic activity\"). Very frequent PACs can rarely cause a cardiomyopathy. Assessment: ECG; Holter for burden and correlation with symptoms; TSH, electrolytes (K, Mg), FBC; echo if structural heart disease is suspected, if PACs are frequent, or if there are abnormal findings. Check BP and look for sleep apnoea. Management: Reassure: benign in most people; Reduce triggers (caffeine, alcohol, smoking, stimulant decongestants), improve sleep, treat anxiety, correct electrolytes and thyroid; Troublesome symptoms: beta-blocker (e.g. bisoprolol) or non-dihydropyridine calcium channel blocker (verapamil, diltiazem); class Ic drugs or ablation rarely (very symptomatic or tachycardia-mediated cardiomyopathy); Frequent PACs: control BP and risk factors; consider periodic rhythm screening for AF. They are not an indication for anticoagulation unless AF is documented;",
age: "Adults (also children; increases with age)", specs: ["cardio","medicine"],
keywords: ["premature atrial complexes","atrial ectopic beats","premature atrial contractions PACs","palpitations skipped beats","blocked PAC","PAC aberrant conduction","atrial bigeminy","supraventricular ectopic burden Holter","frequent PACs atrial fibrillation risk","caffeine alcohol ectopics","beta blocker ectopics","excessive supraventricular ectopic activity"],
related: ["palpitations-approach","premature-ventricular-complexes","af-adult","supraventricular-tachycardia","ambulatory-ecg-monitoring","thyroid-adult","osa-adult","anxiety-adult","arrhythmia-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">PACs are early, differently shaped P waves with narrow QRS — very common and usually benign; check ECG, electrolytes, TSH, triggers (caffeine, alcohol, nicotine, stimulants), and Holter for burden; reassure, remove triggers, use beta-blocker/verapamil only for troublesome symptoms; frequent PACs (&gt; ~500/day) predict AF, so control risk factors and screen for AF, but do not anticoagulate without documented AF.${r(1,2,3)}</p>
<div class="glance">
<div><h4>ECG</h4><p>Early odd P.</p></div>
<div><h4>Usual</h4><p>Benign.</p></div>
<div><h4>Check</h4><p>K, Mg, TSH.</p></div>
<div><h4>Triggers</h4><p>Caffeine, alcohol.</p></div>
<div><h4>Frequent</h4><p>AF risk.</p></div>
<div><h4>Symptoms</h4><p>Beta-blocker.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Palpitations from ectopic beats are common in Bhutan with suja (butter tea), strong tea, doma and alcohol use; Holter monitoring is available at JDWNRH — reassure most patients after a normal ECG and basic bloods ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common, mostly benign arrhythmia ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Enhanced automaticity or triggered activity in atrial tissue (often pulmonary veins).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Burden thresholds for AF risk.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Skipped beats, thumps, pauses; often none.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>PVCs, sinus arrhythmia, AF, heart block (blocked PACs).</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>ECG, Holter, TSH, K, Mg, echo if indicated.</li></ul>
` },

{ id: "staging", title: "PAC burden tool", html: `
<p>Enter Holter data: the tool estimates burden and advice.</p>
<div class="calc" data-calc="pacburdencalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Reassure, triggers, symptomatic therapy.${r(2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("bisoprolol")} or verapamil for symptoms; avoid stimulant decongestants.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: common, benign; avoid drugs if possible.</li><li>Children: usually benign.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Anxious young woman, PACs on ECG", "Reassure, reduce caffeine"],["72-year-old with 2000 PACs/day", "BP control, AF screening, echo"],["'Pauses' on Holter", "Check for blocked PACs before pacing"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>AF, rarely cardiomyopathy.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Frequent PACs: periodic AF screening.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("PACs on ECG", [F.s("ECG, K/Mg/TSH, triggers"), F.a, F.d("Frequent or structural disease?"), F.b([["Yes", F.e("Holter, echo, AF screening")], ["No", F.e("Reassure, reduce triggers")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Pacing for blocked PACs", "Unneeded device", "Look for P in T wave"],["Calling aberrant PACs VT/PVCs", "Wrong treatment", "Look for preceding P"],["Anticoagulating PACs", "Bleeding", "Only for documented AF"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "ECG feature?", "Early abnormal P wave, narrow QRS.")}
${qa("Intern/MO", "Frequent PACs predict?", "Atrial fibrillation.")}
${qa("Specialist", "Blocked PAC mimics?", "Sinus pause or AV block.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Binici Z, et al. Excessive supraventricular ectopic activity and stroke (Circulation 2010) (recalled, not searched). <a href="https://pubmed.ncbi.nlm.nih.gov/20404257/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Brugada J, et al. 2019 ESC SVT guidelines (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/31504425/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">Himmelreich JCL, et al. Frequent PACs and AF risk (2019) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/?term=premature+atrial+contractions+atrial+fibrillation+meta-analysis" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["ECG, significance, management", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "pacburdencalc"]], "qc")}
` }
]
});
