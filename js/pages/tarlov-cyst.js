/* Tarlov (perineural) cysts — NEW (batch N-421, 22 Dec 2026). Related: coccydynia, sciatica-radiculopathy, cauda-equina-syndrome, chronic-pain, lbp-adult, pudendal-neuralgia, marfan-ehlers-danlos, neurogenic-bladder, lumbar-spinal-stenosis, chronic-pelvic-pain-female. Sources (search summaries): Neuroradiology 2024 review (s00234-023-03226-6 — incidental prevalence, sacral MRI, no consensus); PMC10761484 (and table — 13.2% in 1,000 adults, CT-guided aspiration with fibrin glue, aseptic meningitis); Arizona systematic review of treatment (31 series, wrapping best); Voyadzis et al. 10 cases (PubMed 11453427 — > 1.5 cm with radicular symptoms); PMC11877611 (97 operated patients, low back/sacral pain predictor); Duke repository. Anatomy, sex, connective tissue associations, symptom pattern, erosion, myelography, differential, conservative drugs recalled, marked. Calculator: tarlcalc. */
registerPage({
id: "tarlov-cyst",
title: "Tarlov (perineural) cysts",
subtitle: "Reviews (via search summary): sacral Tarlov cyst prevalence estimated mostly from incidental imaging, often overlooked as a cause of pain and neurological dysfunction; one cohort of 1,000 adults — 13.2% with sacral cysts, mean ~12.8 mm; no consensus on patient selection or management; dedicated sacral MRI (axial and sagittal of whole sacrum) optimal; 2001 series — large cysts (> 1.5 cm) with radicular symptoms correlate with excellent outcome; CT-guided aspiration and fibrin sealant (aseptic meningitis complication; cohort of 56); systematic review of 31 series — surgery somewhat better long-term outcomes but slightly higher risk; cyst wrapping/root sleeve reconstruction best long-term; 97-patient series — preoperative low back/sacral pain predicts improvement. Recalled: CSF-filled dilatations of nerve root sheath between perineurium and endoneurium, most at S2–S3; majority asymptomatic; women more; associations — connective tissue disorders (Marfan, Ehlers–Danlos); symptoms — sacral/coccygeal pain worse sitting/standing/Valsalva, relieved lying, perineal pain, radicular leg pain, bladder/bowel/sexual dysfunction, persistent genital arousal; red flags — cauda equina; large cysts can erode sacrum (insufficiency fracture); CT myelography shows delayed filling; differential — disc herniation, facet/SI joint pain, coccydynia, pudendal neuralgia, meningocele, nerve sheath tumour; management — most need none; analgesia, neuropathic agents (gabapentin/amitriptyline), physiotherapy; interventional only after careful selection and MDT.",
age: "Adults", specs: ["nsurg","neuro","ortho"],
keywords: ["tarlov cyst","perineural cyst","sacral cyst mri","sacral nerve root cyst","tailbone pain cyst","sacral pain worse sitting cyst","meningeal cyst sacrum","incidental sacral cyst"],
related: ["coccydynia","sciatica-radiculopathy","cauda-equina-syndrome","chronic-pain","lbp-adult","pudendal-neuralgia","marfan-ehlers-danlos","neurogenic-bladder","lumbar-spinal-stenosis","chronic-pelvic-pain-female"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Most Tarlov (perineural) cysts are harmless incidental findings on sacral MRI (seen in over 1 in 10 adults) and need no treatment; consider them a cause only when there is sacral/perineal pain worse with sitting, standing or coughing and eased by lying, radicular leg pain at the matching root, or bladder/bowel/sexual symptoms — then get a dedicated sacral MRI, exclude disc and other causes, treat conservatively, and refer large symptomatic cysts (over about 1.5 cm) with matching radicular symptoms to a specialist spinal team for aspiration/fibrin sealing or surgery.${r(1,2)}</p>
<div class="glance">
<div><h4>Common</h4><p>~13% incidental.</p></div>
<div><h4>Level</h4><p>S2–S3.</p></div>
<div><h4>Clue</h4><p>Worse sitting.</p></div>
<div><h4>MRI</h4><p>Dedicated sacral.</p></div>
<div><h4>Most</h4><p>No treatment.</p></div>
<div><h4>Select</h4><p>&gt; 1.5 cm + radicular.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, an incidental sacral cyst on MRI should be explained as usually harmless; treat pain with ${dr("paracetamol")}, ${dr("gabapentin")} or ${dr("amitriptyline")} and physiotherapy; interventions need neurosurgical review (referral) ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common on imaging; symptomatic in a small minority (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>CSF enters the nerve root sheath cyst (a valve-like communication); hydrostatic pressure pulses enlarge it, compressing nerve fibres and eroding bone.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Which patients benefit from intervention; aspiration vs surgery.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Sacral/coccygeal pain worse sitting, standing, Valsalva; relief lying.</li><li>Radicular pain (S1–S3), perineal numbness.</li><li>Bladder, bowel or sexual dysfunction.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Lumbar disc herniation", "Disc on MRI, dermatome"],["Coccydynia", "Tender coccyx, sitting pain"],["Pudendal neuralgia", "Perineal pain, Alcock canal"],["Sacroiliac joint pain", "SI provocation tests"],["Nerve sheath tumour", "Enhancing solid lesion"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Dedicated sacral MRI.</li><li>CT/CT myelography (communication, bone erosion).</li><li>Urodynamics if bladder symptoms.</li></ul>
` },

{ id: "staging", title: "Tarlov cyst tool", html: `
<p>Enter cyst size and pain score: the tool suggests management.</p>
<div class="calc" data-calc="tarlcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Incidental: reassure; no follow-up needed.${r(1,2)}</li><li>Symptomatic: analgesia, ${dr("gabapentin")}/${dr("amitriptyline")}, physiotherapy, cushion.</li><li>Selected large cysts with matching symptoms: CT-guided aspiration with fibrin sealant or microsurgery (wrapping/imbrication).</li><li>Cauda equina symptoms: urgent assessment.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Neuropathic pain agents; avoid long-term opioids.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Connective tissue disorders: multiple/large cysts.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Small cyst, non-matching pain", "Look for other cause"],["New urinary retention", "Urgent MRI — cauda equina"],["Aseptic meningitis after aspiration", "Supportive, specialist"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Sacral erosion/fracture, chronic pain, procedure complications (CSF leak, meningitis).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Symptom-based; no routine imaging for asymptomatic cysts.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Sacral cyst on MRI", [F.s("Symptoms matching?"), F.a, F.d("Large (&gt; 1.5 cm) + radicular/sphincter?"), F.b([["Yes", F.e("Spinal team: aspiration/surgery")], ["No", F.e("Reassure, conservative")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Attributing all back pain to cyst", "Unneeded surgery", "Match symptoms"],["Dismissing positional sacral pain", "Missed symptomatic cyst", "Ask about sitting/lying"],["Routine follow-up imaging", "Anxiety, cost", "Reassure"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Where are Tarlov cysts found?", "Sacral nerve roots (S2–S3).")}
${qa("Intern/MO", "Typical pain pattern?", "Worse sitting/standing, better lying.")}
${qa("Specialist", "Feature predicting good surgical outcome?", "Large cyst with matching radicular symptoms.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Sacral Tarlov cysts review (Neuroradiology, via search summary). <a href="https://link.springer.com/article/10.1007/s00234-023-03226-6" target="_blank" rel="noopener">Springer</a></li>
<li id="ref-2">Operative treatment of Tarlov cysts: 97 patients and review (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11877611/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Prevalence, MRI, size/outcome, treatments", "<span class='warn'>Search summary</span>", "Reviews/series"],["Anatomy, symptom pattern, differential", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "tarlcalc"]], "qc")}
` }
]
});
