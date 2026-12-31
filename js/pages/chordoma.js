/* Chordoma — NEW (batch N-401, 22 Dec 2026). Related: coccydynia, bone-tumours, spinal-cord-tumours, back-pain-child, lbp-adult, ocular-motor-palsies, headache-adult, cauda-equina-syndrome, constipation-adult, pituitary-disorders. Sources (search summaries): Lancet Oncol 2012 (doi S1470-2045(11)70337-0) and PMC7961966, PMC7296475, PMC11106723, PMC11172617, PMC8270096, PMC10136664 (en bloc resection gold standard; ~50% sacral total resection; brachyury; proton local control; no clear survival difference among RT modalities; Ki-67, 1p36/9p); Mayo Clinic. Origin and sites, age, symptoms, imaging, biopsy tract principle, chemoresistance, metastases and survival recalled, marked. Calculator: chorcalc. */
registerPage({
id: "chordoma",
title: "Chordoma",
subtitle: "Reviews and series (via search summary): wide en bloc resection is the surgical gold standard and extent of resection the strongest prognostic factor; total resection in about 50% of sacral chordomas, much less in spine and skull base; recurrence common after incomplete resection; brachyury is a key marker (knockdown suppresses growth; correlates with progression-free survival in skull-base chordoma); high-dose proton therapy alone or after surgery gives favourable 5-year local control; no clear survival advantage between photon, gamma knife and proton approaches; slow-growing but malignant behaviour, poor prognosis; Ki-67 > 5% and loss of 1p36/9p linked to worse survival. Recalled: arises from notochord remnants — sacrococcygeal (about 50%), skull base/clivus (about 30%), mobile spine; adults 40–70 (skull base younger); sacral — chronic low back/coccyx pain, constipation, urinary problems, mass on rectal exam; clival — headache, diplopia (VI palsy), lower cranial nerve palsies; MRI (T2 bright, lobulated) and CT (bone destruction); biopsy along planned resection tract to avoid seeding; resistant to conventional chemotherapy; metastases to lung, bone late; median survival about 7 years.",
age: "Adults 40–70 (skull base earlier); rarely children", specs: ["onc","ortho","nsurg"],
keywords: ["chordoma","sacral chordoma","clival chordoma","skull base chordoma","notochord tumour","brachyury","sacral mass coccyx pain","sacrococcygeal tumour adult","vi nerve palsy skull base tumour"],
related: ["coccydynia","bone-tumours","spinal-cord-tumours","back-pain-child","lbp-adult","ocular-motor-palsies","headache-adult","cauda-equina-syndrome","constipation-adult","pituitary-disorders"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A slowly worsening deep tailbone or low back pain in an older adult, with constipation, bladder trouble or a firm mass felt on rectal examination, or a skull-base tumour causing headache and double vision (6th nerve palsy), may be a chordoma — a rare, slow but locally destructive bone cancer from notochord remnants; MRI and CT define it, biopsy must be planned with the operating surgeon, and the best chance of cure is complete en bloc resection, often with high-dose proton radiotherapy.${r(1,2)}</p>
<div class="glance">
<div><h4>Sites</h4><p>Sacrum, clivus.</p></div>
<div><h4>Age</h4><p>40–70.</p></div>
<div><h4>Sacral</h4><p>Pain, PR mass.</p></div>
<div><h4>Clival</h4><p>Diplopia.</p></div>
<div><h4>Surgery</h4><p>En bloc.</p></div>
<div><h4>RT</h4><p>Protons.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, persistent coccyx or sacral pain in older adults deserves a rectal examination and MRI at JDWNRH if not improving; suspected chordoma should not be biopsied locally — refer for planned biopsy and surgery abroad ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare (about 1 per million per year); the commonest primary malignant tumour of the sacrum (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Malignant transformation of notochordal remnants; brachyury (TBXT) drives tumour growth; slow local invasion with late metastasis.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Choice of radiotherapy modality is debated; no survival difference proven.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Sacral: chronic sacral/coccyx pain, constipation, urinary retention/incontinence, sciatica, palpable presacral mass.</li><li>Skull base: headache, diplopia, facial numbness, dysphagia, hoarseness.</li><li>Mobile spine: back/neck pain, cord compression.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Coccydynia", "No mass, normal imaging"],["Giant cell tumour", "Younger, eccentric lytic lesion"],["Metastasis/myeloma", "Known cancer, multiple lesions"],["Chondrosarcoma", "Off-midline skull base, cartilage matrix"],["Sacrococcygeal teratoma", "Infants"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>MRI (lobulated T2-bright mass) and CT (bone destruction, calcification).</li><li>CT chest for staging.</li><li>Biopsy (CT-guided) along a tract that will be removed at surgery; brachyury positive.</li></ul>
` },

{ id: "staging", title: "Chordoma tool", html: `
<p>Enter age and findings: the tool highlights red flags and referral.</p>
<div class="calc" data-calc="chorcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Specialist sarcoma centre; en bloc resection with negative margins.${r(1,2)}</li><li>High-dose proton (or photon) radiotherapy, before/after surgery or alone if unresectable.</li><li>Recurrence: re-resection, radiotherapy, targeted therapy trials.</li><li>Symptom care: pain, bowel and bladder function.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Conventional chemotherapy is ineffective; targeted agents in trials.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: rare, often skull base, sometimes poorly differentiated — aggressive.</li><li>Older frail patients: radiotherapy alone may be preferred.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Coccyx pain 6 months, older man", "Rectal exam, MRI"],["Local doctor plans transrectal biopsy", "Avoid — seeding; refer"],["Clival mass with VI palsy", "MRI/CT, skull-base team"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Local recurrence, neurological deficits, bowel/bladder dysfunction, metastases.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Long-term MRI surveillance (recurrence may be late).</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Persistent sacral pain or skull-base signs", [F.s("Examination incl. PR, MRI/CT"), F.a, F.d("Destructive midline mass?"), F.b([["Yes", F.e("Sarcoma centre: planned biopsy, en bloc resection, protons")], ["No", F.e("Other causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["No rectal exam in coccyx pain", "Missed mass", "PR examination"],["Unplanned biopsy", "Tumour seeding", "Plan with surgeon"],["Debulking only", "High recurrence", "En bloc resection"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Embryological origin?", "Notochord remnants.")}
${qa("Intern/MO", "Commonest sites?", "Sacrum and skull base (clivus).")}
${qa("Specialist", "Strongest prognostic factor?", "Extent of resection.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Chordoma review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7961966" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Chordoma: current concepts (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7296475" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Surgery, protons, brachyury, prognosis", "<span class='warn'>Search summary</span>", "Reviews/series"],["Sites, features, biopsy principle", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "chorcalc"]], "qc")}
` }
]
});
