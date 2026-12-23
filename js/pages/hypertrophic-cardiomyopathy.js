/* Hypertrophic cardiomyopathy — NEW (batch N-182, 22 Dec 2026). Related: cardiomyopathy-adult, dilated-cardiomyopathy, inherited-arrhythmia-syndromes, syncope-adult, aortic-stenosis, af-adult, arrest-adult, ecg-interpretation, heart-disease-pregnancy, acs-adult. Sources (search summaries): Arbelo E, et al. 2023 ESC Guidelines for the management of cardiomyopathies (PubMed 37622657; Eur Heart J 2023;44:3503–3626; ESC Essential Messages; ACC Ten Points; Kaski "10 commandments" UCL; Herzschrittmacherther Elektrophysiol 2023): cardiac myosin inhibitors (mavacamten) second-line for symptomatic obstructive HCM despite optimal medical therapy (IIa, A); HCM Risk-SCD and HCM Risk-Kids validated first step (class I); ICD reasonable with ≥ 1 major risk factor; LV aneurysm alone not sufficient; genetic testing recommended; HCM section is focused update of 2014. Wall thickness ≥ 15 mm (13 mm relatives), LVOT ≥ 30 (≥ 50 for intervention), Risk-SCD ≥ 6% ICD / 4–6% consider, beta-blocker/verapamil/disopyramide, avoid nitrates/dehydration, AF anticoagulate regardless of CHA₂DS₂-VASc, family screening schedule, sport participation shared decision recalled, marked. Calculator: hcmcalc. */
registerPage({
id: "hypertrophic-cardiomyopathy",
title: "Hypertrophic cardiomyopathy",
subtitle: "Hypertrophic cardiomyopathy is the commonest inherited heart disease (about 1 in 500). It is unexplained LV wall thickness ≥ 15 mm in adults (≥ 13 mm in relatives), usually from sarcomere gene variants. Symptoms include exertional breathlessness, chest pain, palpitations and syncope, and it can cause sudden cardiac death in young people and athletes. About two-thirds have LVOT obstruction (gradient ≥ 30 mmHg). Assess SCD risk with HCM Risk-SCD. Treatment is beta-blockers, avoiding dehydration and vasodilators, and mavacamten as second line, with septal reduction for refractory obstruction. An ICD is offered for high risk, and first-degree relatives are screened.",
age: "Any age; often adolescence–young adulthood", specs: ["cardio","medicine","paeds"],
keywords: ["hypertrophic cardiomyopathy","HCM","HOCM","LVOT obstruction","sudden cardiac death young","athlete sudden death","HCM Risk-SCD","mavacamten","septal myectomy","alcohol septal ablation","sarcomere mutation","family screening cardiomyopathy"],
related: ["cardiomyopathy-adult","dilated-cardiomyopathy","inherited-arrhythmia-syndromes","syncope-adult","aortic-stenosis","af-adult","arrest-adult","heart-disease-pregnancy","acs-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">HCM Risk-SCD is the first step in SCD prevention (class I);${r(1)} mavacamten second-line for obstructive HCM (IIa);${r(2)} genetic testing and family screening.${r(1)}</p>
<div class="glance">
<div><h4>Define</h4><p>Wall ≥ 15 mm.</p></div>
<div><h4>Obstruction</h4><p>LVOT ≥ 30 mmHg.</p></div>
<div><h4>Risk</h4><p>HCM Risk-SCD.</p></div>
<div><h4>Drug</h4><p>Beta-blocker.</p></div>
<div><h4>ICD</h4><p>High risk.</p></div>
<div><h4>Family</h4><p>Screen.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Unexplained syncope on exertion or sudden death in a young relative warrants ECG and echo at JDWNRH ${LB.loc()}. Screen first-degree relatives with ECG/echo; ICD and genetic testing need referral ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Prevalence ~1:500; annual SCD risk ~1% overall in adults; most live normal lifespans with modern care ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Sarcomere variants (MYH7, MYBPC3) → myocyte disarray, fibrosis, hypertrophy; SAM of mitral valve causes LVOT obstruction and MR.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>ESC Risk-SCD (%) vs AHA risk-factor approach for ICD selection.${r(2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Exertional dyspnoea, angina, palpitations, (exertional) syncope; ejection systolic murmur louder with Valsalva/standing, softer with squatting; jerky pulse.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Athlete's heart, hypertensive heart disease, AS, amyloidosis, Fabry disease, Noonan syndrome (children).</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>ECG (LVH, deep T inversion, Q waves), echo (wall thickness, LVOT gradient rest/Valsalva/exercise), cardiac MRI (LGE).</li><li>Holter (NSVT), exercise test.</li><li>Genetic testing; family cascade screening.${r(1)}</li></ul>
` },

{ id: "staging", title: "HCM risk tool", html: `
<p>Enter values and tick features: the tool summarises risk and management.</p>
<div class="calc" data-calc="hcmcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Avoid dehydration, vasodilators, high-dose diuretics, digoxin in obstruction.</li><li>Obstruction symptoms: beta-blocker (or verapamil/diltiazem), disopyramide; mavacamten second-line.${r(2)}</li><li>Refractory LVOT gradient ≥ 50 mmHg: septal myectomy or alcohol septal ablation.</li><li>SCD prevention: ICD after cardiac arrest/sustained VT; primary prevention by HCM Risk-SCD (≥ 6% ICD; 4–6% consider).${r(1)}</li><li>AF: anticoagulate regardless of CHA₂DS₂-VASc.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("bisoprolol")}; ${dr("metoprolol")}; ${dr("diltiazem")}; ${dr("apixaban")}; mavacamten (specialist, plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: HCM Risk-Kids; consider syndromic causes.</li><li>Pregnancy: usually tolerated; continue beta-blocker.</li><li>Athletes: shared decision on competitive sport.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Teen syncope during football, LVH on ECG", "Echo, MRI, exclude HCM before return to sport"],["HCM patient hypotensive after nitrates", "LVOT obstruction — fluids, phenylephrine, beta-blocker"],["Relative of HCM patient", "ECG/echo ± genetic test"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>SCD, AF/stroke, HF (end-stage dilated phase), endocarditis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Yearly ECG/echo/Holter; reassess SCD risk every 1–2 years; family screening every 1–5 years.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Unexplained LVH ≥ 15 mm", [F.s("Echo + MRI + ECG + Holter"), F.a, F.d("HCM?"), F.b([["Yes", F.e("Risk-SCD, LVOT gradient → drugs/ICD; family screening")], ["No", F.e("Hypertensive/athlete/infiltrative")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Nitrates/vasodilators in HOCM", "Collapse", "Check for obstruction"],["Ignoring family", "Missed relatives", "Cascade screening"],["Calling LVH athlete's heart without work-up", "SCD", "MRI, detraining"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Inheritance?", "Autosomal dominant (sarcomere genes).")}
${qa("Intern/MO", "Manoeuvre increasing murmur?", "Valsalva/standing.")}
${qa("Specialist", "SCD risk tool?", "HCM Risk-SCD (ICD if ≥ 6%).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Arbelo E, et al. 2023 ESC Guidelines for cardiomyopathies (PubMed 37622657) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/37622657" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">ACC. 2023 ESC cardiomyopathy guidelines: key points (via search summary). <a href="https://www.acc.org/latest-in-cardiology/ten-points-to-remember/2023/08/30/02/53/2023-esc-guidelines-for-cardiomyopathies-esc-2023" target="_blank" rel="noopener">ACC</a></li>
<li id="ref-3">Kaski JP, et al. Cardiomyopathy guideline 10 commandments (UCL Discovery) (via search summary). <a href="https://discovery.ucl.ac.uk/10187111/3/Kaski_Cardiomyopathy_10%20commandments.pdf" target="_blank" rel="noopener">UCL</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Risk-SCD, mavacamten IIa, ICD, genetics", "<span class='warn'>Search summary</span>", "ESC 2023"],["Wall thickness, LVOT, 6% threshold", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "hcmcalc"]], "qc")}
` }
]
});
