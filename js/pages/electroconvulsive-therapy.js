/* Electroconvulsive therapy (ECT) — NEW (batch N-262, 22 Dec 2026). Related: depression-adult, treatment-resistant-depression, catatonia, bipolar-adult, psychosis-adult, schizophrenia, neuroleptic-malignant-syndrome, ppd-preg, mental-capacity-assessment, general-anaesthesia. Sources: no search run for this topic this batch — content recalled from NICE TA59 Guidance on the use of ECT (2003, updated 2009) and NICE NG222 depression in adults (2022), Royal College of Psychiatrists ECT Handbook (ECTAS standards), APA Task Force report on ECT (2001), and literature on ECT mortality (Tørring 2017: ~2.1 per 100,000 treatments), marked. Calculator: ectcalc. */
registerPage({
id: "electroconvulsive-therapy",
title: "Electroconvulsive therapy (ECT)",
subtitle: "A brief generalised seizure induced under general anaesthesia and muscle relaxation. The most effective rapid treatment for severe depression, especially with psychosis, stupor, food or fluid refusal, high suicide risk, or failure of medication. It is safe and modern. Indications (NICE TA59, NG222; APA): Severe, life-threatening depression; treatment-resistant depression; Catatonia (after or alongside lorazepam); Severe or prolonged mania not responding to medication; Treatment-resistant schizophrenia (augmenting clozapine); Neuroleptic malignant syndrome (refractory); severe postnatal depression or psychosis; depression in pregnancy when medication is risky; Response rates are 60–80%, faster than antidepressants. Relapse is common without maintenance (antidepressant, lithium, or continuation ECT). Course: usually twice weekly, 6–12 sessions. Electrode placement: right unilateral (fewer cognitive effects) or bitemporal (faster, more effective, more memory effects). Dose titrated to seizure threshold. Pre-ECT work-up: psychiatric and medical assessment; consent (or legal framework if lacking capacity); anaesthetic review; ECG; FBC, U&E, glucose; dental check (bite block); review medicines (stop or reduce benzodiazepines and antiseizure drugs if possible; lithium increases confusion; theophylline prolongs seizures). No absolute contraindications. High-risk situations: Raised intracranial pressure or a space-occupying lesion; Recent MI (under 3 months) or unstable angina; uncontrolled heart failure; Recent stroke; cerebral aneurysm or AVM; Phaeochromocytoma; Severe pulmonary disease; high anaesthetic risk; Retinal detachment; Anaesthesia: short-acting induction (methohexital, propofol, etomidate or ketamine), suxamethonium, oxygenation; transient bradycardia then tachycardia and hypertension. Adverse effects: headache, myalgia, nausea; transient post-ictal confusion; anterograde and retrograde memory loss (usually recovers within weeks to months; some autobiographical gaps may persist); prolonged seizure (over 2 minutes: terminate with IV benzodiazepine or propofol); arrhythmia; dental injury; mortality about 2 per 100,000 treatments (similar to general anaesthesia).",
age: "Adults and older adults (rarely adolescents)", specs: ["psych"],
keywords: ["electroconvulsive therapy","ECT indications","ECT severe depression","ECT catatonia","ECT consent capacity","right unilateral bitemporal ECT","ECT memory side effects","ECT pre-assessment","ECT anaesthesia suxamethonium","maintenance ECT","ECT pregnancy","prolonged seizure ECT"],
related: ["depression-adult","treatment-resistant-depression","catatonia","bipolar-adult","psychosis-adult","schizophrenia","neuroleptic-malignant-syndrome","ppd-preg","mental-capacity-assessment","general-anaesthesia"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">ECT is the fastest, most effective treatment for severe or psychotic depression, catatonia and refractory mania; obtain informed consent (or legal authority), complete medical and anaesthetic work-up, review drugs that alter seizure threshold, treat twice weekly for 6–12 sessions, monitor memory and plan maintenance to prevent relapse.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Best for</h4><p>Severe depression.</p></div>
<div><h4>Also</h4><p>Catatonia, mania.</p></div>
<div><h4>Response</h4><p>60–80%.</p></div>
<div><h4>Course</h4><p>2×/week, 6–12.</p></div>
<div><h4>Risk</h4><p>Memory effects.</p></div>
<div><h4>After</h4><p>Maintenance.</p></div>
</div>
${box("bt", "Bhutan note", `<p>ECT is provided at the National Referral Hospital psychiatry department in Thimphu under general anaesthesia — consider referral for patients with life-threatening depression, catatonia or food refusal; stigma is common, so explain its safety to families ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Under-used, often life-saving ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Seizure-induced neurotransmitter, neuroplastic and network changes.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Electrode placement; first- vs later-line use.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Selection: severity, psychosis, catatonia, risk, prior response.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Alternatives: medication, ketamine/esketamine, rTMS.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>ECG, FBC, U&amp;E, glucose; imaging if neuro signs.</li></ul>
` },

{ id: "staging", title: "ECT readiness tool", html: `
<p>Tick features: the tool flags indications, risks and preparation steps.</p>
<div class="calc" data-calc="ectcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Course, monitoring, maintenance.${r(1,2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Propofol/etomidate, suxamethonium (anaesthetic); ${dr("lorazepam")} (catatonia; reduce before ECT); lithium (maintenance, caution during ECT).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Older adults: effective, more confusion.</li><li>Pregnancy: safe with obstetric input.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Refusing food/fluids, psychotic depression", "Urgent ECT"],["Catatonia not responding to lorazepam", "ECT"],["Lacks capacity, family objects", "Legal framework, second opinion"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Memory loss, confusion, prolonged seizure, cardiac events.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Cognitive testing during course; maintenance plan.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Severe depression/catatonia", [F.s("Indication? Consent/capacity"), F.a, F.d("High medical risk?"), F.b([["Yes", F.e("Optimise, anaesthetic/cardiac review")], ["No", F.e("Proceed with ECT course")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["ECT as last resort only", "Delayed recovery/death", "Consider early in severe cases"],["Continuing high benzodiazepines", "Short seizures", "Reduce before"],["No maintenance", "Relapse", "Plan follow-on"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Main indication?", "Severe/psychotic depression.")}
${qa("Intern/MO", "Usual frequency?", "Twice weekly.")}
${qa("Specialist", "Placement with less cognitive impairment?", "Right unilateral.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NICE TA59. ECT (recalled, not searched). <a href="https://www.nice.org.uk/guidance/ta59" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-2">NICE NG222. Depression in adults (recalled). <a href="https://www.nice.org.uk/guidance/ng222" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-3">Tørring N, et al. ECT mortality systematic review (2017) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/28585275/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Indications, risks, technique", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "ectcalc"]], "qc")}
` }
]
});
