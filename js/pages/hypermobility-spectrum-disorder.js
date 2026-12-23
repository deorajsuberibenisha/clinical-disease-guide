/* Joint hypermobility, HSD and hypermobile EDS — NEW (batch N-255, 22 Dec 2026). Related: marfan-ehlers-danlos, pots, fibromyalgia-adult, chronic-pain, osteogenesis-imperfecta, patellar-dislocation, ibs-adult, anxiety-adult, urinary-incontinence-adult, shoulder-dislocation. Sources: no search run for this topic this batch — content recalled from 2017 International Classification of the Ehlers–Danlos syndromes (Malfait et al., Am J Med Genet C 2017: hEDS criteria; HSD), Castori 2017 framework for HSD, Beighton score thresholds by age, and Ehlers–Danlos Society management guidance, marked. Calculator: beightoncalc. */
registerPage({
id: "hypermobility-spectrum-disorder",
title: "Joint hypermobility, HSD and hypermobile EDS",
subtitle: "Generalised joint hypermobility (GJH) is common, especially in children, women and people of Asian ancestry, and is often harmless (and an asset in dancers and gymnasts). Beighton score (0–9): little fingers over 90° (2), thumbs to forearm (2), elbows over 10° hyperextension (2), knees over 10° (2), palms flat on floor (1). GJH: 6 or more in prepubertal children, 5 or more in adults up to 50, 4 or more over 50. Symptomatic conditions (2017 international classification): Hypermobility spectrum disorder (HSD): symptomatic hypermobility (pain, subluxations, fatigue) not meeting hEDS criteria; Hypermobile Ehlers–Danlos syndrome (hEDS): strict 2017 criteria: GJH plus systemic features (soft or stretchy skin, striae, atrophic scars, hernias, prolapse, arachnodactyly, mitral valve prolapse, aortic root dilatation) and/or family history and/or musculoskeletal complications, with other connective tissue disorders excluded. No genetic test yet; Exclude: Marfan syndrome (tall, lens dislocation, aortic root: echo), vascular EDS (thin translucent skin, easy bruising, arterial, bowel or uterine rupture: COL3A1), classical EDS, osteogenesis imperfecta. Associations: chronic widespread pain, fatigue, PoTS and dysautonomia, functional GI disorders, anxiety, pelvic floor dysfunction. Management is supportive and multidisciplinary: Validation and education; Graded physiotherapy focusing on strength, proprioception and core stability (the cornerstone); Pacing, sleep hygiene, weight management; Pain management (avoid opioids; simple analgesia, neuropathic agents if indicated); Treat PoTS (fluids, salt, compression); Occupational therapy (splints, aids); Psychological support; Surgery is less successful (poor tissue healing); local anaesthetics may be less effective;",
age: "Children and adults", specs: ["rheum","rehab","paeds"],
keywords: ["joint hypermobility","Beighton score","hypermobility spectrum disorder HSD","hypermobile Ehlers-Danlos hEDS","2017 EDS criteria","vascular EDS COL3A1","Marfan exclusion","PoTS hypermobility","recurrent subluxation","chronic widespread pain hypermobility","physiotherapy proprioception","local anaesthetic resistance EDS"],
related: ["marfan-ehlers-danlos","pots","fibromyalgia-adult","chronic-pain","osteogenesis-imperfecta","patellar-dislocation","ibs-adult","anxiety-adult","urinary-incontinence-adult","shoulder-dislocation"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Bendy joints are usually harmless; Beighton ≥ 5 (adults ≤ 50) defines generalised hypermobility; symptomatic people have HSD or (with strict 2017 criteria) hEDS; exclude Marfan and vascular EDS (aorta, bruising, rupture); manage with strengthening physiotherapy, pacing, pain care and PoTS treatment — avoid opioids, expect poor surgical healing.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Score</h4><p>Beighton.</p></div>
<div><h4>Adult</h4><p>≥ 5.</p></div>
<div><h4>Exclude</h4><p>Marfan, vEDS.</p></div>
<div><h4>Core</h4><p>Strength physio.</p></div>
<div><h4>Linked</h4><p>PoTS, pain.</p></div>
<div><h4>Avoid</h4><p>Opioids.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Hypermobility is common in young Bhutanese and in traditional dancers; most need reassurance and strength exercises — echo at JDWNRH if Marfan features (tall, lens dislocation) or vascular EDS features ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Spectrum from asset to disabling disorder ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Connective tissue laxity (collagen and matrix); proprioceptive deficit.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Diagnostic boundaries of hEDS vs HSD.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Joint pain, subluxations, fatigue, dizziness, GI symptoms.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Marfan, vEDS, classical EDS, OI, fibromyalgia, inflammatory arthritis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical; echo if Marfan/aortic concern; genetics for vEDS/classical.</li></ul>
` },

{ id: "staging", title: "Beighton tool", html: `
<p>Tick positive manoeuvres: the tool calculates Beighton score and suggests the next step.</p>
<div class="calc" data-calc="beightoncalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Physiotherapy-led MDT.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("paracetamol")}; ${dr("amitriptyline")} for pain/sleep; avoid opioids.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: often outgrow; physio for pain.</li><li>Pregnancy: pelvic girdle pain, vEDS high risk.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Teen, Beighton 7, knee pain, dizziness", "HSD/hEDS ± PoTS — physio, fluids"],["Easy bruising, thin skin, colon perforation", "Vascular EDS — genetics, specialist"],["Tall, myopic, Beighton 6", "Exclude Marfan — echo, eye exam"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Subluxations, chronic pain, disability.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Physio-led; review function.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Hypermobile joints", [F.s("Beighton score"), F.a, F.d("Symptoms / red flags?"), F.b([["Red flags", F.e("Exclude Marfan/vEDS")], ["Symptoms", F.e("HSD/hEDS: physio MDT")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelling all as hEDS", "Over-medicalisation", "2017 criteria"],["Missing vEDS", "Fatal rupture", "Red flags"],["Opioids", "Dependence", "Avoid"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Beighton max?", "9.")}
${qa("Intern/MO", "Adult threshold?", "≥ 5 (≤ 50 years).")}
${qa("Specialist", "Gene in vEDS?", "COL3A1.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Malfait F, et al. 2017 international classification of EDS (recalled, not searched). <a href="https://pubmed.ncbi.nlm.nih.gov/28306229/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Castori M, et al. A framework for HSD (2017) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/28306230/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">The Ehlers–Danlos Society (recalled). <a href="https://www.ehlers-danlos.com/" target="_blank" rel="noopener">EDS Society</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Criteria, management", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "beightoncalc"]], "qc")}
` }
]
});
