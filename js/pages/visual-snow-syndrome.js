/* Visual snow syndrome — NEW (batch N-306, 22 Dec 2026). Related: headache-adult, headache-child, visual-field-defects, charles-bonnet-syndrome, anxiety-adult, depression-adult, tinnitus, sudden-vision-loss, optic-neuritis, epilepsy-adult. Sources (search summaries): Puledda F et al. visual snow reviews (PMC10397188; Cephalalgia 2022 — Schankin 2014 criteria; ICHD-3 appendix A1.4.6; dynamic dots > 3 months + ≥ 2 additional symptoms; exclude mimics; distinguish episodic snow from aura); Eye 2023 review (s41433-023-02435-w — lamotrigine ~20% efficacy, no remission; risk of worsening; no confirmatory test). Associations, onset age, supportive treatments recalled, marked. Calculator: vsscalc. */
registerPage({
id: "visual-snow-syndrome",
title: "Visual snow syndrome",
subtitle: "A neurological disorder of visual processing (via search summary): continuous, dynamic tiny dots across the whole visual field (like a badly tuned TV) for more than 3 months, plus additional visual symptoms. Listed in the ICHD-3 appendix (A1.4.6). Additional symptoms (at least 2 per current criteria; some reviews say 3): palinopsia (afterimages or trailing), enhanced entoptic phenomena (floaters, blue field entoptic, self-light of the eye), photophobia, nyctalopia (impaired night vision). Associations (recalled): migraine (about half), tinnitus, anxiety or depression, depersonalisation. Typically starts in young adults. Diagnosis: clinical, after a normal eye examination and exclusion of mimics (via search summary): retinal disease, migraine aura (episodic), drug-induced persistent perception disorder (hallucinogens), occipital lesions or seizures. Neuroimaging if atypical. Treatment (via search summary): no proven therapy. Lamotrigine helps only a minority (about 20%) and can worsen symptoms. Recalled: explanation and reassurance, treat migraine, sleep, anxiety and depression; tinted lenses (FL-41) for photophobia; mindfulness or CBT.",
age: "Adolescents and young adults", specs: ["neuro","eye"],
keywords: ["visual snow syndrome","static dots whole visual field","palinopsia afterimages","enhanced entoptic phenomena","photophobia nyctalopia","ICHD-3 A1.4.6","migraine visual snow","tinnitus visual snow","HPPD hallucinogen persisting perception","lamotrigine visual snow","FL-41 tinted lenses","normal eye examination visual disturbance"],
related: ["headache-adult","headache-child","visual-field-defects","charles-bonnet-syndrome","anxiety-adult","depression-adult","tinnitus","sudden-vision-loss","optic-neuritis","epilepsy-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A young adult who sees continuous tiny flickering dots across the whole visual field for months, with afterimages, floaters, light sensitivity or poor night vision, and has a normal eye examination likely has visual snow syndrome — exclude retinal disease, migraine aura, hallucinogen-related disorder and occipital pathology, explain the condition, treat associated migraine, anxiety and sleep problems, and avoid over-promising from drugs (lamotrigine helps only a minority).${r(1,2,3)}</p>
<div class="glance">
<div><h4>Core</h4><p>Dynamic dots.</p></div>
<div><h4>Duration</h4><p>&gt; 3 months.</p></div>
<div><h4>Plus</h4><p>Palinopsia, entoptic.</p></div>
<div><h4>Eyes</h4><p>Normal exam.</p></div>
<div><h4>Linked</h4><p>Migraine, tinnitus.</p></div>
<div><h4>Drugs</h4><p>Limited benefit.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, patients with normal eye examinations and persistent visual static can be reassured at JDWNRH neurology/ophthalmology; ask about recreational drug use and treat migraine and anxiety ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Increasingly recognised ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Visual cortex hyperexcitability and thalamocortical dysrhythmia.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Number of additional symptoms required; lamotrigine.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>As above; distress, concentration difficulty.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Migraine aura, HPPD, retinal disease, occipital seizures, CBS.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Full eye exam ± OCT/ERG; MRI if atypical.</li></ul>
` },

{ id: "staging", title: "VSS criteria tool", html: `
<p>Tick features: the tool checks criteria.</p>
<div class="calc" data-calc="vsscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Explanation, comorbidity treatment, lenses.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Lamotrigine (specialist, limited benefit).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Post-hallucinogen: HPPD consideration.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Episodic snow with headache", "Migraine aura"],["Sudden onset + other neuro signs", "MRI"],["Severe anxiety about blindness", "Reassure — not progressive to blindness"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Anxiety, depression, reduced quality of life.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>As needed; mental health support.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Persistent visual static", [F.s("Eye exam normal?"), F.a, F.d("Criteria met, no mimic?"), F.b([["Yes", F.e("VSS — explain, treat comorbidities")], ["No", F.e("Investigate eye/brain")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Dismissing as anxiety", "Distrust", "Recognise VSS"],["No eye exam", "Missed retinal disease", "Examine"],["Promising drug cure", "Disappointment", "Set expectations"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Core symptom?", "Dynamic dots across the visual field.")}
${qa("Intern/MO", "Duration?", "> 3 months.")}
${qa("Specialist", "ICHD-3 code?", "A1.4.6.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Visual snow syndrome review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10397188/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Cephalalgia 2022 visual snow (via search summary). <a href="https://journals.sagepub.com/doi/full/10.1177/03331024221118917" target="_blank" rel="noopener">Cephalalgia</a></li>
<li id="ref-3">Eye 2023 visual snow review (via search summary). <a href="https://link.springer.com/article/10.1038/s41433-023-02435-w" target="_blank" rel="noopener">Eye</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Criteria, lamotrigine", "<span class='warn'>Search summary</span>", "Reviews"],["Associations, supportive care", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "vsscalc"]], "qc")}
` }
]
});
