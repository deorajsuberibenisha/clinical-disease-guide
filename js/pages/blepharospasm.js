/* Blepharospasm (benign essential blepharospasm) — NEW (batch N-386, 22 Dec 2026). Related: dystonia, hemifacial-spasm, dry-eye, blepharitis, ptosis, tic-disorders, parkinsons-adult, drug-induced-parkinsonism, bells-palsy-adult, laryngeal-dystonia. Sources (search summaries): AAO EyeWiki blepharospasm (triggers, apraxia, myectomy); AAO EyeNet management of benign essential blepharospasm (toxin at diagnosis, injection sites); reviews PMC4356659, PMC3104001, PMC7232182 (first-line toxin, side effects ~7%, Meige); Cochrane botulinum toxin A for blepharospasm 2020 (Duarte); AAO ophthalmic technology assessment; PubMed 32331272. Demographics, triggers, sensory tricks, differentials, injection interval, glasses, oral drugs, DBS recalled, marked. Calculator: blephcalc. */
registerPage({
id: "blepharospasm",
title: "Blepharospasm (benign essential blepharospasm)",
subtitle: "Reviews and AAO EyeWiki/EyeNet (via search summary): focal dystonia causing involuntary eyelid closure; botulinum toxin is first-line, given as soon as diagnosed, into orbicularis oculi, corrugator and procerus; commonest side effects ptosis and dry eye (~7%); severe dry eye and blepharitis trigger reflex blepharospasm; apraxia of eyelid opening responds less to toxin — surgery (protractor myectomy most effective surgical option); Meige syndrome = blepharospasm with oromandibular dystonia; Cochrane review supports botulinum toxin A vs placebo. Recalled: women 50–70; starts with increased blinking, worse with bright light, stress, reading, driving; can cause functional blindness; sensory tricks (touching eyelid, humming); differentials — hemifacial spasm (unilateral, includes lower face), myokymia, tics, dry eye, drug-induced (levodopa, antipsychotics), parkinsonism (PSP); injections every 3–4 months; tinted (FL-41) glasses; oral drugs (trihexyphenidyl, clonazepam) limited; DBS rarely;",
age: "Adults (usually 50–70, women more often)", specs: ["eye","neuro"],
keywords: ["blepharospasm","eyelid spasm","involuntary eye closing","excessive blinking","Meige syndrome","benign essential blepharospasm","botulinum toxin eyelid","eye twitching both eyes","apraxia of eyelid opening"],
related: ["dystonia","hemifacial-spasm","dry-eye","blepharitis","ptosis","tic-disorders","parkinsons-adult","drug-induced-parkinsonism","bells-palsy-adult","laryngeal-dystonia"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Both eyelids squeeze shut involuntarily — starting as frequent blinking, worse in bright light, stress or driving, sometimes so severe the person is functionally blind; it is a focal dystonia, usually in women over 50: treat dry eye and blepharitis, check medicines, distinguish one-sided hemifacial spasm, and refer for botulinum toxin injections every 3–4 months, which help most patients.${r(1,2)}</p>
<div class="glance">
<div><h4>What</h4><p>Both eyes close.</p></div>
<div><h4>Who</h4><p>Women 50–70.</p></div>
<div><h4>Worse</h4><p>Light, stress.</p></div>
<div><h4>Treat</h4><p>Botulinum toxin.</p></div>
<div><h4>Check</h4><p>Dry eye, drugs.</p></div>
<div><h4>Not</h4><p>Hemifacial spasm.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, botulinum toxin injection may be available through ophthalmology or neurology at JDWNRH; meanwhile treat dry eye and blepharitis, advise tinted glasses and refer — this condition can stop people driving or working ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Prevalence about 1 in 10,000–30,000 (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Basal ganglia–cortical circuit dysfunction with abnormal sensorimotor integration and trigeminal blink reflex hyperexcitability.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Role of oral drugs; surgery timing.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Bilateral involuntary eyelid closure, increased blinking.</li><li>Photophobia, eye irritation; sensory tricks.</li><li>Lower face/jaw involvement (Meige).</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Hemifacial spasm, eyelid myokymia, tics, reflex blepharospasm from eye disease, drug-induced, PSP/parkinsonism, functional.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical diagnosis; slit lamp for dry eye/blepharitis.</li><li>MRI if atypical or other neurological signs.</li></ul>
` },

{ id: "staging", title: "Blepharospasm tool", html: `
<p>Enter features: the tool suggests diagnosis and treatment.</p>
<div class="calc" data-calc="blephcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Botulinum toxin to orbicularis, corrugator, procerus every 3–4 months.${r(1,2)}</li><li>Treat dry eye/blepharitis; tinted lenses.</li><li>Stop causative drugs where possible.</li><li>Refractory/apraxia: protractor myectomy.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Botulinum toxin A; ${dr("trihexyphenidyl")} (limited); lubricants.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Drivers: assess safety.</li><li>Older adults: anticholinergic side effects.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Only left eye and cheek twitch", "Hemifacial spasm — MRI"],["Ptosis after injection", "Temporary; adjust sites"],["Eyes won't open but no squeezing", "Apraxia of lid opening"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Functional blindness, falls, depression, injection ptosis/dry eye.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Every 3–4 months for injections.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Involuntary eye closure", [F.s("Bilateral? lower face?"), F.a, F.d("Bilateral dystonic?"), F.b([["Yes", F.e("Botulinum toxin")], ["No", F.e("Hemifacial spasm/other")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelling as anxiety/dry eye only", "Delay", "Think dystonia"],["Missing drug cause", "Persistent symptoms", "Review medicines"],["Confusing with hemifacial spasm", "Missed compression", "Check laterality"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "First-line treatment?", "Botulinum toxin.")}
${qa("Intern/MO", "Meige syndrome?", "Blepharospasm plus oromandibular dystonia.")}
${qa("Specialist", "Commonest toxin side effects?", "Ptosis and dry eye.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">AAO EyeNet — management of benign essential blepharospasm (via search summary). <a href="https://aao.org/eyenet/article/management-of-benign-essential-blepharospasm" target="_blank" rel="noopener">AAO</a></li>
<li id="ref-2">EyeWiki — Blepharospasm (via search summary). <a href="https://eyewiki.aao.org/Blepharospasm" target="_blank" rel="noopener">EyeWiki</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Toxin first-line, side effects, apraxia", "<span class='warn'>Search summary</span>", "AAO, reviews"],["Demographics, differentials", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "blephcalc"]], "qc")}
` }
]
});
