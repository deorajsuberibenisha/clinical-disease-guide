/* Kyasanur forest disease (monkey fever) — NEW (batch N-335, 22 Dec 2026). Related: crimean-congo-haemorrhagic-fever, japanese-encephalitis, viral-encephalitis, dengue-adult, scrub-adult, leptospirosis, spotted-fever-rickettsioses, fever-approach, thrombocytopenia-approach, outbreak-notifiable. Sources (search summaries): CDC About Kyasanur Forest Disease (identified 1957 Karnataka in dying monkeys; Haemaphysalis spinigera; 10–20% second phase with headache, mental disturbance, tremors, vision problems; CFR 3–10%; vaccine advice); KFD reviews (PMC11343324, PMC6206778 — vaccine in use, long-term efficacy improvable; CFR ~3–5%), PMC3513490, PMC7564883 (states and ~400–500 cases/year). Clinical features, labs, diagnosis, supportive care, seasonality recalled, marked. Calculator: kyasanurcalc. */
registerPage({
id: "kyasanur-forest-disease",
title: "Kyasanur forest disease (monkey fever)",
subtitle: "A tick-borne flavivirus haemorrhagic fever of South India (via search summary). Key facts (via search summary): Spread by Haemaphysalis spinigera ticks; monkey deaths herald outbreaks; Endemic in Karnataka, Kerala, Tamil Nadu, Goa and Maharashtra; ~400–500 cases a year; Biphasic: 10–20% have a second phase with headache, confusion, tremor and visual problems; Case fatality 3–10%; An Indian vaccine exists but its efficacy wanes; Recalled: Sudden fever, headache, myalgia, conjunctival suffusion, bleeding gums and GI bleeding; Leukopenia and thrombocytopenia; Diagnosis by RT-PCR or ELISA (reference laboratory); Supportive treatment only; Forest workers and villagers are at risk in the dry season (November–June);",
age: "Any age; forest workers, villagers in endemic districts", specs: ["id","neuro"],
keywords: ["Kyasanur forest disease","monkey fever","Haemaphysalis spinigera tick","flavivirus haemorrhagic fever India","biphasic fever neurological phase","Karnataka Kerala Goa outbreak","monkey deaths warning","KFD vaccine","thrombocytopenia leukopenia fever forest","tick borne encephalitis Asia","conjunctival suffusion bleeding","dry season forest exposure"],
related: ["crimean-congo-haemorrhagic-fever","japanese-encephalitis","viral-encephalitis","dengue-adult","scrub-adult","leptospirosis","spotted-fever-rickettsioses","fever-approach","thrombocytopenia-approach","outbreak-notifiable"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Sudden fever, headache, body aches, red eyes and bleeding gums with low white cells and platelets in someone who works in or lives near forests of South-West India — especially when monkeys have been dying — suggests Kyasanur forest disease: send PCR/serology to a reference lab, give supportive care (fluids, blood products), and watch for a second neurological phase 1–3 weeks later; vaccination is advised in endemic areas.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Vector</h4><p>Haemaphysalis tick.</p></div>
<div><h4>Where</h4><p>SW India forests.</p></div>
<div><h4>Clue</h4><p>Monkey deaths.</p></div>
<div><h4>Course</h4><p>Biphasic.</p></div>
<div><h4>Labs</h4><p>Low WBC, platelets.</p></div>
<div><h4>Prevent</h4><p>Vaccine, repellent.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, KFD is not reported, but Bhutanese travelling to or studying in South-West India may return with it — ask about forest exposure in febrile travellers ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Expanding range in the Western Ghats since 2012 (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Flavivirus; vascular leak, haemorrhage, CNS involvement in second phase.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Case fatality estimates.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Fever, headache, myalgia, conjunctivitis, bleeding; second phase: meningoencephalitis, tremor.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Dengue, scrub typhus, leptospirosis, malaria, CCHF, JE.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FBC, LFT, RT-PCR/IgM ELISA (NIV Pune or reference lab), CSF in neurological phase.</li></ul>
` },

{ id: "staging", title: "KFD tool", html: `
<p>Enter details: the tool assesses suspicion.</p>
<div class="calc" data-calc="kyasanurcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Supportive; watch for phase 2.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("paracetamol")}; avoid NSAIDs; blood products if bleeding; ${dr("doxycycline")} empirically while scrub typhus/leptospirosis not excluded.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Forest workers: vaccination, repellents, protective clothing.</li><li>Travellers: avoid forest during season.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Fever, forest, platelets 40", "Test KFD, dengue, scrub"],["Confusion 2 weeks after fever", "Second phase — neuro care"],["Village monkey deaths", "Alert public health"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Haemorrhage, encephalitis, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review for second phase 1–3 weeks after recovery.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Fever after forest exposure (SW India)", [F.s("FBC, PCR/ELISA; test dengue/scrub"), F.a, F.d("KFD confirmed?"), F.b([["Yes", F.e("Supportive; watch phase 2")], ["No", F.e("Treat other cause")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelled dengue", "Missed outbreak", "Ask location"],["Discharge without warning", "Missed phase 2", "Counsel"],["NSAIDs", "Bleeding", "Paracetamol"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Other name?", "Monkey fever.")}
${qa("Intern/MO", "Vector?", "Haemaphysalis tick.")}
${qa("Specialist", "Second phase features?", "Neurological.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">CDC Kyasanur forest disease (via search summary). <a href="https://www.cdc.gov/kyasanur/about/index.html" target="_blank" rel="noopener">CDC</a></li>
<li id="ref-2">KFD review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6206778/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">KFD review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11343324/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Vector, course, CFR", "<span class='warn'>Search summary</span>", "CDC/reviews"],["Features, labs", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "kyasanurcalc"]], "qc")}
` }
]
});
