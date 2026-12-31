/* Spinal epidural abscess — NEW (batch N-370, 22 Dec 2026). Related: spondylodiscitis, cord-compression-adult, lbp-adult, staphylococcus-aureus-bacteraemia, sepsis-adult, endocarditis-adult, substance-use-adult, cauda-equina-syndrome, dm-adult, potts-adult. Sources (search summaries): Merck Manual Professional — Spinal epidural abscess (updated 2025; MRI, myelography-CT if no MRI, antibiotics ± aspiration if intact, surgery if deficit); PubMed 24231778 (128 cases — early surgery better than delayed); PubMed 25081964 systematic review; PubMed 32694325 JAAOS 2020; PMC11404591 2024 review (triad 10–13%); PubMed 31021957 2019 update (delayed surgery failure ~40%). Organisms, risk factors, cultures, durations, staging recalled, marked. Calculator: seacalc. */
registerPage({
id: "spinal-epidural-abscess",
title: "Spinal epidural abscess",
subtitle: "The classic triad (fever, back pain, neurological deficit) is present in only 10–13% but is specific; gadolinium-enhanced MRI of the whole spine is the test of choice — consider urgent MRI for unexplained back pain with focal tenderness or risk factors (injecting drug use) even without neurology; neurological deficit needs immediate surgical drainage; antibiotics ± guided aspiration may suffice in neurologically intact selected patients, but delayed surgery after failed medical care has worse outcomes (failure up to ~40%) (Merck 2025, Spine J 2014, JAAOS 2020, 2024 review; via search summary). Recalled: Staphylococcus aureus in about two-thirds; risk — diabetes, IV drug use, spinal procedures, epidural catheters, bacteraemia, haemodialysis, alcohol; raised CRP/ESR; blood cultures positive in ~60%; 6–8 weeks of antibiotics; stages: back pain → radicular pain → weakness → paralysis;",
age: "Adults (mostly)", specs: ["nsurg","id","emerg"],
keywords: ["spinal epidural abscess","SEA","back pain fever","epidural abscess MRI","staph aureus spine","cord compression infection","IV drug use back pain","epidural catheter infection","laminectomy abscess"],
related: ["spondylodiscitis","cord-compression-adult","lbp-adult","staphylococcus-aureus-bacteraemia","sepsis-adult","endocarditis-adult","substance-use-adult","cauda-equina-syndrome","dm-adult","potts-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Back pain with fever, high CRP or a risk factor — diabetes, injecting drugs, recent spinal injection or epidural, bacteraemia, dialysis — can be a spinal epidural abscess, usually Staphylococcus aureus; most patients do not have the full triad of fever, back pain and weakness until late, so order an urgent contrast MRI of the whole spine, take blood cultures, start IV anti-staphylococcal antibiotics, and get immediate neurosurgical drainage for any neurological deficit, because paralysis can develop within hours and may be permanent.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Clue</h4><p>Back pain + fever/risk.</p></div>
<div><h4>Triad</h4><p>Only ~10%.</p></div>
<div><h4>Image</h4><p>MRI whole spine.</p></div>
<div><h4>Bug</h4><p>S. aureus.</p></div>
<div><h4>Deficit</h4><p>Surgery now.</p></div>
<div><h4>Antibiotics</h4><p>6–8 weeks.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, MRI is available at JDWNRH and some regional hospitals; in district hospitals, take blood cultures, start IV cloxacillin (plus ceftriaxone if Gram-negative risk) and refer urgently — remember spinal TB as an important alternative ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Incidence rising (ageing, procedures, drug use); missed or delayed diagnosis is common (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Haematogenous spread or direct extension (discitis, procedures); compression and venous thrombosis/ischaemia damage the cord.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Medical versus early surgical management in neurologically intact patients.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Severe focal back pain and tenderness; fever (often absent).</li><li>Radicular pain, then weakness, sensory level, bladder/bowel dysfunction.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Spondylodiscitis, spinal TB, malignancy with cord compression, disc prolapse, pyelonephritis, aortic dissection.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>MRI whole spine with gadolinium (skip lesions); CT myelography if MRI contraindicated.</li><li>Blood cultures ×2–3 before antibiotics if possible; FBC, CRP, ESR, glucose.</li><li>Echocardiography if S. aureus bacteraemia; CT-guided aspiration if cultures negative.</li></ul>
` },

{ id: "staging", title: "SEA tool", html: `
<p>Enter findings: the tool gives urgency and plan.</p>
<div class="calc" data-calc="seacalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>IV vancomycin (MRSA risk) or cloxacillin plus ceftriaxone until organism known; adjust to culture.${r(1,2,3)}</li><li>Neurological deficit or progression: urgent decompression (within 24 h, ideally sooner).</li><li>Neurologically intact, selected: antibiotics ± aspiration with neurological checks every 4–6 h; surgery at first deterioration.</li><li>Duration 6–8 weeks; longer with osteomyelitis/hardware.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("vancomycin")}, ${dr("cloxacillin")}, ${dr("ceftriaxone")}; analgesia; VTE prophylaxis.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>People who inject drugs: high MRSA and endocarditis risk.</li><li>Post-epidural catheter: check site; remove catheter.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Diabetic, back pain, CRP 180, no fever", "MRI whole spine today"],["New leg weakness on antibiotics", "Emergency surgery"],["Elderly, intact, high surgical risk", "Antibiotics with close neuro checks"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Paraplegia, sepsis, endocarditis, death (~5–15%).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>CRP weekly; repeat MRI if not improving; rehabilitation.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Back pain + red flags", [F.s("CRP, cultures, MRI whole spine"), F.a, F.d("Abscess with deficit?"), F.b([["Yes", F.e("Surgery + IV antibiotics")], ["No", F.e("IV antibiotics, neuro checks 4–6-hourly")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Waiting for the full triad", "Paralysis", "Image early"],["MRI of one level only", "Skip lesions missed", "Whole spine"],["No neuro checks on medical treatment", "Missed deterioration", "4–6-hourly exam"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest organism?", "Staphylococcus aureus.")}
${qa("Intern/MO", "Imaging of choice?", "Gadolinium MRI of whole spine.")}
${qa("Specialist", "Indication for urgent surgery?", "Neurological deficit or deterioration.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional — Spinal epidural abscess (via search summary). <a href="https://www.merckmanuals.com/en-ca/professional/neurologic-disorders/spinal-cord-disorders/spinal-epidural-abscess" target="_blank" rel="noopener">Merck</a></li>
<li id="ref-2">Spinal epidural abscess clinical review 2024 (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11404591/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Medical vs surgical management, Spine J 2014 (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/24231778/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Triad, MRI, surgery vs medical", "<span class='warn'>Search summary</span>", "Merck, reviews"],["Organisms, durations", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "seacalc"]], "qc")}
` }
]
});
