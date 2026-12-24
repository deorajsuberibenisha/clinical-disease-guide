/* Pudendal neuralgia — NEW (batch N-296, 22 Dec 2026). Related: chronic-pelvic-pain-female, vulvodynia, coccydynia, piriformis-syndrome, prostatitis, cauda-equina-syndrome, neuropathic-pain, dyspareunia-approach, chronic-pain, assisted-vaginal-birth. Sources (search summaries): Labat JJ et al. Nantes criteria (2008; five criteria); NBK562246/NBK544272 StatPearls (treatment analogous to carpal tunnel; physical therapy key; nerve blocks, sacral neuromodulation, decompression; imaging/neurophysiology supportive only); fluoroscopy-guided transgluteal block series (≥ 30% reduction success); PubMed 26999519 (negative block → 100% surgical failure in 6 patients); 2026 review (paucity of RCTs). Risk factors, associated symptoms and drug choices recalled, marked. Calculator: pudcalc. */
registerPage({
id: "pudendal-neuralgia",
title: "Pudendal neuralgia",
subtitle: "Neuropathic pain in the territory of the pudendal nerve (S2–S4: perineum, genitals, anus), often from entrapment at the sacrospinous–sacrotuberous ligament or in Alcock's canal. Risk factors (recalled): prolonged sitting, cycling, childbirth, pelvic surgery, falls on the buttocks, constipation and straining. Nantes criteria (via search summary), all five required: Pain in the pudendal territory; Worse with sitting; Does not wake the patient at night; No objective sensory loss; Relieved by an anaesthetic pudendal nerve block; Associated features: burning, foreign-body (\"golf ball\") sensation in the rectum or vagina, urinary or sexual dysfunction, and relief when sitting on a toilet seat (recalled). Imaging and neurophysiology are supportive only (via search summary). Exclude: cauda equina, tumours (MRI pelvis/spine), infection, dermatological vulval disease, prostatitis. Management (via search summary; treated like carpal tunnel syndrome): Nerve protection: avoid prolonged sitting; cut-out cushion; stop cycling; Pelvic floor physiotherapy (down-training), which is key throughout; Neuropathic drugs: amitriptyline, gabapentin, pregabalin, duloxetine (recalled); Image-guided pudendal nerve blocks (transgluteal; success at 30% or more pain reduction); Pulsed radiofrequency, botulinum toxin to the pelvic floor, sacral neuromodulation; Surgical decompression for refractory cases with a positive block. A negative block predicted surgical failure in 100% of cases; Psychological support; High-quality evidence is scarce.",
age: "Adults", specs: ["neuro","obg","uro"],
keywords: ["pudendal neuralgia","pudendal nerve entrapment","Nantes criteria","perineal pain worse sitting","Alcock's canal","cyclist perineal pain","pudendal nerve block transgluteal","pelvic floor physiotherapy downtraining","chronic pelvic pain neuropathic","surgical decompression pudendal","sacral neuromodulation pelvic pain","foreign body sensation rectum vagina"],
related: ["chronic-pelvic-pain-female","vulvodynia","coccydynia","piriformis-syndrome","prostatitis","cauda-equina-syndrome","neuropathic-pain","dyspareunia-approach","chronic-pain","assisted-vaginal-birth"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Burning perineal, genital or anal pain that is worse sitting, eases standing or lying, does not wake the patient and has no sensory loss suggests pudendal neuralgia — exclude serious pathology with MRI, apply the Nantes criteria (confirmed by a diagnostic pudendal block), and treat with sitting modification, pelvic floor physiotherapy, neuropathic agents and image-guided blocks, reserving decompression for refractory block-responsive patients.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Pain</h4><p>Perineal, sitting.</p></div>
<div><h4>Criteria</h4><p>Nantes 5.</p></div>
<div><h4>Exclude</h4><p>MRI red flags.</p></div>
<div><h4>First</h4><p>Physio, cushion.</p></div>
<div><h4>Drugs</h4><p>Neuropathic.</p></div>
<div><h4>Block</h4><p>Diagnostic + therapy.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, pudendal neuralgia is often unrecognised — patients may present to gynaecology, urology or surgery repeatedly; refer to physiotherapy for pelvic floor down-training and to anaesthesia/pain services for blocks at JDWNRH ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Under-diagnosed chronic pelvic pain cause ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Nerve compression/stretch → neuropathic pain, central sensitisation.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Surgical selection; evidence base thin.${r(2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Burning, stabbing perineal pain; sitting intolerance; urinary/sexual symptoms.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Cauda equina, sacral tumour, prostatitis, vulvodynia, coccydynia, piriformis syndrome.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>MRI pelvis/lumbosacral spine; diagnostic block; neurophysiology (supportive).</li></ul>
` },

{ id: "staging", title: "Nantes criteria tool", html: `
<p>Tick features: the tool checks Nantes criteria.</p>
<div class="calc" data-calc="pudcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Conservative, drugs, blocks, decompression.${r(2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("amitriptyline")}; ${dr("gabapentin")}; pregabalin; duloxetine.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Postpartum: often improves; physio.</li><li>Cyclists: saddle change, stop cycling.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Perineal burning, can't sit, normal exam", "Nantes criteria, MRI, physio"],["Night pain + weight loss", "Red flags — MRI for tumour"],["Block gives 2 weeks relief only", "Repeat/radiofrequency; consider decompression"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Disability, depression, sexual dysfunction.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Pain service review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Perineal pain worse sitting", [F.s("Red flags? MRI"), F.a, F.d("Nantes criteria met?"), F.b([["Yes", F.e("Physio, drugs, block")], ["No", F.e("Other pelvic pain causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Repeated antibiotics for prostatitis", "Missed", "Consider neuralgia"],["Pelvic floor strengthening", "Worsens", "Down-training"],["Surgery after negative block", "Fails", "Block first"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Nerve roots?", "S2–S4.")}
${qa("Intern/MO", "Hallmark aggravating factor?", "Sitting.")}
${qa("Specialist", "Predictor of surgical failure?", "Negative diagnostic block.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Labat JJ et al. Nantes criteria (via search summary). <a href="https://www.researchgate.net/publication/6011429_Diagnostic_criteria_for_pudendal_neuralgia_by_pudendal_nerve_entrapment_Nantes_Criteria" target="_blank" rel="noopener">Neurourol Urodyn</a></li>
<li id="ref-2">StatPearls. Pudendal neuralgia (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK562246/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-3">Surgical selection criteria (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/26999519/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Nantes, blocks, management", "<span class='warn'>Search summary</span>", "Reviews"],["Risk factors, drugs", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "pudcalc"]], "qc")}
` }
]
});
