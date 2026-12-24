/* Mal de débarquement syndrome (MdDS) — NEW (batch N-301, 22 Dec 2026). Related: dizziness-approach, vertigo-adult, pppd, motion-sickness, vestibular-neuritis, anxiety-adult, depression-adult, headache-adult, vestibular-schwannoma, insomnia-adult. Sources (search summaries): Cha YH et al. Bárány Society MdDS diagnostic criteria (J Vestib Res 2020, PMC9249277 — non-spinning oscillatory vertigo most of day; onset after passive motion; relief with passive motion; > 48 h; in evolution/transient/persistent > 1 month specifiers; spontaneous form overlap with PPPD); Bárány curriculum (Utah NOVEL); Vestibular Disorders Association. Demographics and treatment options (Dai protocol, drugs, rTMS) recalled, marked. Calculator: mddscalc. */
registerPage({
id: "mal-de-debarquement",
title: "Mal de débarquement syndrome (MdDS)",
subtitle: "A persistent sensation of rocking, bobbing or swaying (non-spinning oscillatory vertigo) after passive motion such as a cruise, flight or long car journey. It is mainly reported in women aged 30–50 (recalled). Bárány Society 2020 criteria (via search summary): Non-spinning oscillatory vertigo present continuously or for most of the day; Onset within 48 h after passive motion ends; Temporary improvement during renewed passive motion (for example driving); Symptoms persisting more than 48 h; specifiers: \"in evolution\", \"transient\" (under 1 month) or \"persistent\" (over 1 month); Not better explained by another disorder; Brief land-sickness under 48 h is normal. Spontaneous oscillatory vertigo without a motion trigger overlaps with PPPD and migraine. Assessment: neurological and vestibular examination (normal), audiometry if indicated; MRI only if atypical. Management (recalled; limited evidence): Reassurance and explanation; avoid repeated triggering travel early on; Vestibular rehabilitation, or optokinetic readaptation (the Dai protocol); Medication: benzodiazepines (clonazepam) short term, SSRIs or SNRIs, amitriptyline, migraine preventives (topiramate, verapamil); Repetitive transcranial magnetic stimulation (research); Treat anxiety or depression; Many cases resolve within months, but some persist for years.",
age: "Adults (women 30–50)", specs: ["neuro","ent"],
keywords: ["mal de debarquement syndrome","rocking swaying after cruise flight","non-spinning oscillatory vertigo","Bárány Society criteria 2020","relief with passive motion driving","land sickness persistent","vestibular rehabilitation optokinetic readaptation","clonazepam SSRI vertigo","PPPD overlap","vestibular migraine overlap","women after travel dizziness","rTMS dizziness"],
related: ["dizziness-approach","vertigo-adult","pppd","motion-sickness","vestibular-neuritis","anxiety-adult","depression-adult","headache-adult","vestibular-schwannoma","insomnia-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A persistent rocking or swaying sensation that starts after a cruise, flight or long drive, eases when driving or riding again and lasts more than 48 hours, with a normal examination, is mal de débarquement syndrome (Bárány 2020) — reassure, offer vestibular or optokinetic readaptation therapy and consider SSRIs, low-dose clonazepam or migraine preventives; most cases improve over months.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Sensation</h4><p>Rocking.</p></div>
<div><h4>Trigger</h4><p>Passive motion.</p></div>
<div><h4>Clue</h4><p>Better when driving.</p></div>
<div><h4>Duration</h4><p>&gt; 48 h.</p></div>
<div><h4>Exam</h4><p>Normal.</p></div>
<div><h4>Treat</h4><p>Readaptation.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, long winding road journeys can trigger MdDS-like symptoms — recognise it after travel to avoid unnecessary admissions; vestibular physiotherapy is available at JDWNRH ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Under-recognised; causes major disability ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Maladaptation of central velocity storage/entrainment to motion.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Best treatment.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Rocking, fatigue, cognitive fog, headache, anxiety, worse when still.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Vestibular migraine, PPPD, BPPV, cerebellar disease, anxiety disorder.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical; MRI if atypical signs.</li></ul>
` },

{ id: "staging", title: "MdDS criteria tool", html: `
<p>Enter details: the tool checks Bárány criteria.</p>
<div class="calc" data-calc="mddscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Reassurance, readaptation, medication.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Clonazepam (short-term); ${dr("fluoxetine")}; ${dr("amitriptyline")}; verapamil.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Frequent travellers/sailors: recurrence.</li><li>Migraine history: preventives.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Rocking 3 weeks after cruise, exam normal", "MdDS — reassure, readaptation"],["Rocking with new ataxia", "MRI — cerebellar cause"],["Persistent > 1 year", "Specialist, SSRI, rehabilitation"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Anxiety, depression, work loss.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Monthly review early.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Rocking after travel", [F.s("Neuro exam"), F.a, F.d("Normal + better with motion + > 48 h?"), F.b([["Yes", F.e("MdDS — readaptation")], ["No", F.e("Other vestibular/central work-up")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Vestibular sedatives long term", "Delay compensation", "Short use"],["Dismissing as anxiety", "Distrust", "Validate diagnosis"],["Missing focal signs", "Missed stroke/tumour", "Examine"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Key relieving factor?", "Renewed passive motion.")}
${qa("Intern/MO", "Minimum duration?", "> 48 hours.")}
${qa("Specialist", "Overlap condition?", "PPPD/vestibular migraine.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Cha YH et al. MdDS diagnostic criteria (J Vestib Res 2020) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9249277/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Bárány Society vestibular medicine curriculum (via search summary). <a href="https://novel.utah.edu/barany-society-vestibular-medicine-curriculum/curriculum/?p=2174" target="_blank" rel="noopener">NOVEL</a></li>
<li id="ref-3">Vestibular Disorders Association. MdDS criteria (via search summary). <a href="https://vestibular.org/?p=45858" target="_blank" rel="noopener">VeDA</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Criteria", "<span class='warn'>Search summary</span>", "Bárány 2020"],["Demographics, treatment", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "mddscalc"]], "qc")}
` }
]
});
