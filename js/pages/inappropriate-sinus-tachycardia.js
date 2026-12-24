/* Inappropriate sinus tachycardia — NEW (batch N-348, 22 Dec 2026). Related: palpitations-approach, pots, orthostatic-hypotension-pots, supraventricular-tachycardia, thyroid-adult, anxiety-adult, anaemia-adult, stimulant-toxicity, athletes-heart, health-anxiety. Sources (search summaries): MSD Manual Syndrome of inappropriate sinus tachycardia (definition: sinus > 100, mean 24-h > 90, distressing symptoms; exclude secondary causes; lifestyle; beta-blocker/non-DHP CCB/ivabradine; ablation seldom); Europace review (PMC5872261/PubMed 29931244 — thorough secondary cause work-up); HRS 2015 table (PMC5013178 — ivabradine IIa B-R; sinus node modification, surgical ablation, denervation III); PubMed 34957774 (ivabradine superior to beta-blockers; combination safe). Symptoms, atrial tachycardia distinction, prognosis, pregnancy caution recalled, marked. Calculator: istcalc. */
registerPage({
id: "inappropriate-sinus-tachycardia",
title: "Inappropriate sinus tachycardia",
subtitle: "A persistent sinus rate above 100 at rest (24-hour mean above 90) with distressing symptoms and no secondary cause, mainly in young women (via search summary). Via search summary: Exclude secondary causes: TSH, anaemia, POTS (orthostatic vitals), stimulants; Lifestyle first: avoid caffeine and sympathomimetics, exercise; Medicines: beta-blocker or non-dihydropyridine CCB; ivabradine (HRS 2015 class IIa), possibly better and can be combined with a beta-blocker; Ablation or denervation is not recommended routinely (class III); Recalled: Symptoms: palpitations, fatigue, dizziness, exercise intolerance; Distinguish from atrial tachycardia (P-wave morphology); Prognosis benign; ivabradine is not for pregnancy;",
age: "Young adults (mostly women 20–45)", specs: ["cardio","medicine"],
keywords: ["inappropriate sinus tachycardia","IST","resting heart rate over 100","24 hour Holter mean 90","ivabradine","beta blocker palpitations","POTS differential","hyperthyroidism exclude","young woman palpitations","sinus node","atrial tachycardia differential","HRS 2015 consensus"],
related: ["palpitations-approach","pots","orthostatic-hypotension-pots","supraventricular-tachycardia","thyroid-adult","anxiety-adult","anaemia-adult","stimulant-toxicity","athletes-heart","health-anxiety"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A young adult with a resting heart rate persistently over 100 (24-hour mean above 90) that is sinus rhythm and causes distressing palpitations or fatigue may have inappropriate sinus tachycardia — only after excluding hyperthyroidism, anaemia, infection, dehydration, stimulants, anxiety and POTS: reassure (benign), cut caffeine and stimulants, build exercise tolerance, and if needed use a beta-blocker or ivabradine (not in pregnancy); ablation is not routine.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Rate</h4><p>&gt;100 rest.</p></div>
<div><h4>Holter</h4><p>Mean &gt;90.</p></div>
<div><h4>Exclude</h4><p>TSH, Hb, POTS.</p></div>
<div><h4>First</h4><p>Lifestyle.</p></div>
<div><h4>Drug</h4><p>Ivabradine/BB.</p></div>
<div><h4>Ablation</h4><p>Not routine.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, ivabradine availability is limited; propranolol or metoprolol from the Essential Medicines List is the practical first choice ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Diagnosis of exclusion (via search summary) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Enhanced sinus automaticity, autonomic dysregulation.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Ivabradine vs beta-blocker first.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Palpitations, fatigue, dizziness, exercise intolerance; rate rises excessively with minimal effort.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Thyrotoxicosis, anaemia, POTS, atrial tachycardia, anxiety, deconditioning, drugs.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>ECG, 24-h Holter, TSH, FBC, orthostatic vitals, echo if indicated.</li></ul>
` },

{ id: "staging", title: "IST tool", html: `
<p>Enter details: the tool checks criteria.</p>
<div class="calc" data-calc="istcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Reassurance, lifestyle, rate control.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("propranolol")} or ${dr("metoprolol")}; ivabradine (specialist).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: avoid ivabradine; beta-blocker if needed.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Rate rises > 30 on standing", "POTS pathway"],["Abnormal P wave", "Atrial tachycardia — cardiology"],["Refractory", "Cardiology/EP"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Reduced quality of life; tachycardia cardiomyopathy rare.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>3 months.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Persistent sinus tachycardia", [F.s("Exclude secondary causes"), F.a, F.d("Holter mean > 90 + symptoms?"), F.b([["Yes", F.e("IST — lifestyle ± BB/ivabradine")], ["No", F.e("Reassure / other cause")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Skipping TSH", "Missed thyrotoxicosis", "Check"],["Confusing POTS", "Wrong treatment", "Orthostatic test"],["Early ablation", "Harm", "Not routine"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Holter criterion?", "Mean > 90.")}
${qa("Intern/MO", "Key exclusion?", "Hyperthyroidism.")}
${qa("Specialist", "HRS class for ivabradine?", "IIa.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">MSD Manual IST (via search summary). <a href="https://www.msdmanuals.com/professional/cardiovascular-disorders/specific-cardiac-arrhythmias/syndrome-of-inappropriate-sinus-tachycardia" target="_blank" rel="noopener">MSD</a></li>
<li id="ref-2">IST review Europace (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5872261/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">IST review (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/34957774/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Criteria, treatment", "<span class='warn'>Search summary</span>", "MSD/reviews"],["Pregnancy, prognosis", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "istcalc"]], "qc")}
` }
]
});
