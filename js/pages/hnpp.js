/* Hereditary neuropathy with liability to pressure palsies (HNPP) — NEW (batch N-297, 22 Dec 2026). Related: charcot-marie-tooth, radial-peroneal-nerve-palsy, ulnar-neuropathy-cubital, carpal-tunnel-adult, brachial-plexopathy, nerve-conduction-emg, neuropathy-adult, multifocal-motor-neuropathy, cidp, gait-disorder-adult. Sources (search summaries): GeneReviews NBK1392 HNPP (1.5-Mb recurrent deletion ~80%, sequence variant ~20%; electrophysiology + genetics; del/dup first; prevention, pads, splints, avoid vincristine, rapid weight loss; surgery rarely); 2024 literature review PubMed 39666198 (124 cases; deletion 77.4%; mean onset 26.5, diagnosis 32.7 years; up to 40-year delay); 2025 systematic review (PMC12652021); Merck Manual (prevalence ~16/100,000; common sites). Anaesthesia positioning and CMT1A relationship recalled, marked. Calculator: hnppcalc. */
registerPage({
id: "hnpp",
title: "Hereditary neuropathy with liability to pressure palsies (HNPP)",
subtitle: "An autosomal dominant neuropathy, usually caused by a 1.5-Mb deletion of PMP22 on chromosome 17p11.2 (about 77–80%; point variants about 20%). It is the reciprocal of CMT1A, which is a PMP22 duplication. Prevalence is about 16 per 100,000 (via search summary). Clinical: recurrent, episodic, usually painless focal mononeuropathies after minor compression (leg crossing, leaning on elbows, sleeping position), mean onset about 26 years. Common sites: peroneal nerve at the fibular head (foot drop), ulnar at the elbow, median at the wrist, radial, and brachial plexus. Recovery is usually complete over days to months, but some develop a mild chronic neuropathy. Some deletion carriers are asymptomatic. Often misdiagnosed as simple entrapment, and often diagnosed late. Diagnosis (GeneReviews, via search summary): NCS: a multifocal demyelinating pattern with slowing at entrapment sites and diffuse prolonged distal motor latencies, including clinically unaffected nerves; Nerve ultrasound can help; PMP22 deletion/duplication testing first, then sequencing; Management (via search summary): Prevention: avoid prolonged leg crossing, leaning on elbows and repetitive wrist work; elbow pads and wrist splints; care with positioning during anaesthesia and surgery; avoid rapid weight loss and vincristine; Ankle-foot orthosis for foot drop; Analgesia for neuropathic pain; Surgical decompression rarely indicated; Genetic counselling (50% risk to offspring); test relatives;",
age: "Adolescents and adults (any age)", specs: ["neuro"],
keywords: ["hereditary neuropathy liability pressure palsies HNPP","PMP22 deletion 17p11.2","recurrent painless foot drop peroneal","recurrent ulnar carpal tunnel compression","tomaculous neuropathy","autosomal dominant neuropathy","CMT1A reciprocal duplication","nerve conduction multifocal slowing entrapment sites","avoid leg crossing elbow pads","vincristine avoid HNPP","anaesthesia positioning neuropathy","genetic testing deletion duplication"],
related: ["charcot-marie-tooth","radial-peroneal-nerve-palsy","ulnar-neuropathy-cubital","carpal-tunnel-adult","brachial-plexopathy","nerve-conduction-emg","neuropathy-adult","multifocal-motor-neuropathy","cidp","gait-disorder-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Recurrent painless foot drop, ulnar palsy or carpal tunnel symptoms after trivial pressure — especially with a family history — suggests HNPP (PMP22 deletion); nerve conduction shows a multifocal pattern affecting asymptomatic nerves too, genetic testing confirms it, and management is prevention (avoid compression, pads, careful surgical positioning, avoid vincristine), orthoses and genetic counselling.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Gene</h4><p>PMP22 deletion.</p></div>
<div><h4>Inheritance</h4><p>AD.</p></div>
<div><h4>Episodes</h4><p>Painless palsies.</p></div>
<div><h4>Sites</h4><p>Peroneal, ulnar.</p></div>
<div><h4>Recovery</h4><p>Usually complete.</p></div>
<div><h4>Key</h4><p>Prevention.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, prolonged squatting, cross-legged sitting and sleeping on hard floors are common compression triggers — advise patients with recurrent palsies accordingly; genetic confirmation requires referral abroad, but nerve conduction studies at JDWNRH can strongly suggest the diagnosis ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Under-diagnosed; often mistaken for isolated entrapment ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Reduced PMP22 → unstable myelin with focal thickenings (tomacula) vulnerable to pressure.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Frequency of chronic deficits.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Recurrent focal palsies, sensory symptoms, pes cavus sometimes, reduced reflexes.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Isolated entrapment, MMN, CIDP, hereditary neuralgic amyotrophy, CMT.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>NCS (bilateral, multiple nerves), PMP22 del/dup, ultrasound.</li></ul>
` },

{ id: "staging", title: "HNPP likelihood tool", html: `
<p>Enter history: the tool estimates likelihood.</p>
<div class="calc" data-calc="hnppcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Prevention, orthoses, analgesia, counselling.${r(1)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("gabapentin")}; ${dr("amitriptyline")} for neuropathic pain; avoid vincristine.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Surgery/anaesthesia: padding and positioning.</li><li>Children: test if parent affected and symptomatic.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Second foot drop after squatting", "NCS + PMP22 testing"],["Carpal tunnel surgery planned in HNPP", "Splint first; surgery rarely helps"],["Chemotherapy with vincristine needed", "Discuss alternatives with oncology"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Residual weakness, chronic neuropathy.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>As needed; genetic counselling.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Recurrent compression palsy", [F.s("Family history? NCS"), F.a, F.d("Multifocal changes incl. asymptomatic nerves?"), F.b([["Yes", F.e("PMP22 deletion test")], ["No", F.e("Isolated entrapment management")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Repeated decompressions", "Little benefit", "Think HNPP"],["No positioning care in theatre", "New palsy", "Alert anaesthetist"],["Vincristine", "Severe neuropathy", "Avoid"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Gene?", "PMP22 deletion.")}
${qa("Intern/MO", "Commonest site?", "Peroneal nerve at fibular head.")}
${qa("Specialist", "Relationship to CMT1A?", "Reciprocal (duplication vs deletion).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews. HNPP (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK1392/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">HNPP clinical literature review (2024) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/39666198/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">Merck Manual. HNPP (via search summary). <a href="https://www.merckmanuals.com/professional/neurologic-disorders/peripheral-nervous-system-and-motor-unit-disorders/hereditary-motor-neuropathy-with-liability-to-pressure-palsies-hnpp" target="_blank" rel="noopener">Merck</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Genetics, clinical, management", "<span class='warn'>Search summary</span>", "GeneReviews, reviews"],["Anaesthesia, CMT1A link", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "hnppcalc"]], "qc")}
` }
]
});
