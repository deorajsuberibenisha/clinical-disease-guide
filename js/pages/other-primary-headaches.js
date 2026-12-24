/* Other primary headaches (cough, exertional, sexual, stabbing, hypnic, NDPH) — NEW (batch N-296, 22 Dec 2026). Related: headache-adult, cluster-headache, medication-overuse-headache, sah-adult, post-dural-puncture-headache, idiopathic-intracranial-hypertension, trigeminal-neuralgia, occipital-neuralgia, headache-child, cerebral-venous-thrombosis. Sources: no search run this batch — recalled from International Classification of Headache Disorders, 3rd edition (ICHD-3, 2018) section 4, British Association for the Study of Headache (BASH) guidelines, Holle D (hypnic headache review), Rozen TD (NDPH), marked. Calculator: ophcalc. */
registerPage({
id: "other-primary-headaches",
title: "Other primary headaches (cough, exertional, sexual, stabbing, hypnic, NDPH)",
subtitle: "ICHD-3 \"other primary headache disorders\" (recalled; ICHD-3 2018). Primary cough headache: sudden, brief, provoked by coughing or straining. Secondary causes (Chiari I malformation, posterior fossa lesion) are common, so MRI is required. Treatment: indometacin; Primary exercise (exertional) headache: pulsating, during or after strenuous exercise, lasting under 48 h. Exclude SAH, dissection, RCVS and cardiac ischaemia (\"cardiac cephalalgia\"). Treatment: warm-up, preventive indometacin before exercise; Headache associated with sexual activity: dull, rising with arousal, or explosive at orgasm. A first explosive episode is thunderclap, needing SAH/RCVS work-up; Primary stabbing headache: brief stabs lasting seconds. Common; often coexists with migraine. Indometacin if frequent; Hypnic headache: wakes older adults (over 50) from sleep at a consistent time, lasting 15 min to 4 h. Treatment: caffeine at bedtime, lithium, indometacin, melatonin; New daily persistent headache (NDPH): daily from onset, with a clearly remembered start, lasting over 3 months; may follow infection or stress. Refractory. Treat by its phenotype (migraine-like or tension-like); exclude secondary causes (CSF leak, IIH, CVST); Others: cold-stimulus headache, external pressure headache, nummular headache; Approach: careful history; SNOOP red flags; neuroimaging for first or atypical presentations; avoid medication overuse.",
age: "Adolescents and adults (hypnic: over 50)", specs: ["neuro"],
keywords: ["other primary headaches ICHD-3","primary cough headache Chiari MRI","primary exercise headache","headache associated with sexual activity orgasmic","primary stabbing headache ice pick","hypnic headache alarm clock","new daily persistent headache NDPH","indometacin responsive headache","caffeine bedtime hypnic","thunderclap first episode SAH RCVS","cardiac cephalalgia","nummular headache"],
related: ["headache-adult","cluster-headache","medication-overuse-headache","sah-adult","post-dural-puncture-headache","idiopathic-intracranial-hypertension","trigeminal-neuralgia","occipital-neuralgia","headache-child","cerebral-venous-thrombosis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Headaches triggered by coughing, exercise or sex, brief stabbing pains, headaches that wake older people at the same time each night (hypnic) or daily headaches that started on a remembered day (NDPH) are other primary headaches — first exclude secondary causes (Chiari, SAH, RCVS, dissection, cardiac ischaemia, CSF leak) with imaging when new or explosive, then treat specifically (indometacin, bedtime caffeine for hypnic, phenotype-based prevention for NDPH).${r(1,2,3)}</p>
<div class="glance">
<div><h4>Cough</h4><p>MRI for Chiari.</p></div>
<div><h4>Exertion</h4><p>Exclude SAH/cardiac.</p></div>
<div><h4>Sexual</h4><p>First = thunderclap.</p></div>
<div><h4>Stabbing</h4><p>Seconds.</p></div>
<div><h4>Hypnic</h4><p>Caffeine.</p></div>
<div><h4>NDPH</h4><p>Remembered onset.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, new exertional or sexual headache at altitude also raises the question of acute mountain sickness or hypertension — check BP, and refer first explosive headaches for urgent CT at the nearest hospital ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Benign once secondary causes excluded ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Venous pressure changes (cough/exertion), hypothalamic (hypnic), uncertain (NDPH).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Imaging thresholds.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Trigger-specific, brief or daily headaches.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>SAH, RCVS, Chiari, dissection, IIH, CSF leak, cardiac ischaemia.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>MRI brain (± craniocervical), CT/CTA for thunderclap, ECG for exertional in older patients.</li></ul>
` },

{ id: "staging", title: "Primary headache classifier", html: `
<p>Tick features: the tool suggests the headache type and actions.</p>
<div class="calc" data-calc="ophcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Exclude secondary, then specific treatment.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Indometacin; caffeine; lithium; melatonin; ${dr("amitriptyline")}; topiramate.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Older adults: hypnic vs giant cell arteritis.</li><li>Athletes: exertional headache.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["First explosive orgasmic headache", "CT/CTA ± LP — SAH/RCVS"],["Cough headache, age 45", "MRI — Chiari/posterior fossa"],["Woken at 3 am nightly, age 70", "Hypnic — exclude GCA; caffeine"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Medication overuse; missed secondary cause.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Headache diary.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Unusual headache", [F.s("Red flags?"), F.a, F.d("First/explosive/neurological?"), F.b([["Yes", F.e("Imaging; secondary work-up")], ["No", F.e("ICHD-3 classify; specific treatment")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not imaging cough headache", "Missed Chiari", "MRI"],["Ignoring exertional headache in older patient", "Missed angina", "ECG"],["Opioids for NDPH", "Overuse", "Avoid"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Indometacin-responsive headaches?", "Cough, exertional, stabbing, hypnic, hemicranias.")}
${qa("Intern/MO", "Cough headache investigation?", "MRI (Chiari).")}
${qa("Specialist", "Hypnic headache first-line?", "Bedtime caffeine.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ICHD-3 (2018) (recalled, not searched). <a href="https://ichd-3.org/" target="_blank" rel="noopener">ICHD-3</a></li>
<li id="ref-2">BASH. Headache guidelines (recalled). <a href="https://bash.org.uk/" target="_blank" rel="noopener">BASH</a></li>
<li id="ref-3">Holle D. Hypnic headache review (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["All content", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "ophcalc"]], "qc")}
` }
]
});
