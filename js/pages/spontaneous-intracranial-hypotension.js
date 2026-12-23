/* Spontaneous intracranial hypotension (spinal CSF leak) — NEW (batch N-176, 22 Dec 2026). Related: post-dural-puncture-headache, headache-adult, chronic-subdural-adult, marfan-ehlers-danlos, idiopathic-intracranial-hypertension, syringomyelia-chiari, orthostatic-hypotension-pots. Sources (search summaries): Cheema S, et al. Multidisciplinary consensus guideline for the diagnosis and management of SIH. JNNP 2023;94:835 (UK, 29 members, modified Delphi; neurology, neuroradiology, anaesthesia, neurosurgery, patients): covers presentation to follow-up; excludes cranial leaks and PDPH; brain MRI with contrast first-line; early non-targeted epidural blood patch first-line; review (PMC10958270) — variable symptoms, normal MRI possible, unreliable opening pressure; Practical Neurology 2023 summary. SEEPS (subdural, enhancement, venous engorgement, pituitary hyperaemia, sagging) and Bern score, ICHD-3 criteria, opening pressure &lt; 6 cmH2O, connective tissue disorders, spinal MRI/myelography for leak localisation, caffeine/conservative measures, rebound intracranial hypertension after patch recalled, marked. Calculator: sihcheck. */
registerPage({
id: "spontaneous-intracranial-hypotension",
title: "Spontaneous intracranial hypotension (spinal CSF leak)",
subtitle: "Spontaneous intracranial hypotension is caused by a spinal CSF leak, such as a dural tear, meningeal diverticulum or CSF-venous fistula. It typically causes an orthostatic headache that is worse upright and eases lying down, with neck pain, tinnitus, muffled hearing and nausea. Brain MRI with contrast shows pachymeningeal enhancement, brain sagging, subdural collections and venous distension. Lumbar puncture is not needed. The 2023 UK consensus recommends an early non-targeted epidural blood patch, followed by targeted treatment if that fails.",
age: "Adults 30–50 years, women more often", specs: ["neuro","medicine"],
keywords: ["spontaneous intracranial hypotension","SIH","spinal CSF leak","orthostatic headache","low pressure headache","brain sagging","pachymeningeal enhancement","epidural blood patch","CSF-venous fistula","Bern score","second-half-of-the-day headache"],
related: ["post-dural-puncture-headache","headache-adult","chronic-subdural-adult","marfan-ehlers-danlos","idiopathic-intracranial-hypertension","syringomyelia-chiari","orthostatic-hypotension-pots"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Brain MRI with contrast first-line;${r(1)} early non-targeted epidural blood patch is first-line treatment;${r(1)} normal MRI does not exclude SIH.${r(2)}</p>
<div class="glance">
<div><h4>Headache</h4><p>Worse upright.</p></div>
<div><h4>Also</h4><p>Neck pain, tinnitus.</p></div>
<div><h4>MRI</h4><p>Sagging, enhancement.</p></div>
<div><h4>Avoid</h4><p>Routine LP.</p></div>
<div><h4>Treat</h4><p>Blood patch early.</p></div>
<div><h4>Risk</h4><p>Subdurals.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Contrast MRI is available at JDWNRH; anaesthetists can perform non-targeted lumbar epidural blood patches locally ${LB.loc()}. Patients with subdural collections and orthostatic headache should be considered for SIH before burr holes ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Under-recognised; incidence ~5 per 100 000/year ${LB.exp()}. Associated with connective tissue disorders (Marfan, Ehlers–Danlos).</p>
` },

{ id: "patho", title: "Causes of spinal CSF leak", html: `
<ul><li>Ventral dural tear (often from osteophyte/disc spicule).</li><li>Leaking meningeal diverticulum.</li><li>CSF-venous fistula.</li></ul>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>MRI scoring systems (Bern score, SEEPS) and opening pressure use vary.${r(2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Orthostatic headache (onset within minutes–hours of standing), may become non-orthostatic over time; neck pain, nausea, tinnitus, muffled hearing, dizziness; cognitive change, coma in severe sagging.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>PDPH (recent LP/epidural), POTS, cervicogenic headache, migraine, Chiari malformation, CSF shunt overdrainage.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Brain MRI with gadolinium: SEEPS — subdural collections, enhancement of pachymeninges, engorged venous sinuses, pituitary hyperaemia, sagging ${LB.exp()}.${r(1)}</li><li>Whole-spine MRI for extradural CSF; dynamic myelography/digital subtraction for localisation if targeted treatment needed.</li><li>Lumbar puncture not required for diagnosis.${r(1)}</li></ul>
` },

{ id: "staging", title: "SIH checker", html: `
<p>Tick features: the tool estimates likelihood and next step.</p>
<div class="calc" data-calc="sihcheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Early non-targeted lumbar epidural blood patch (20 mL or more).${r(1)}</li><li>Conservative measures meanwhile: lying flat, fluids, simple analgesia, caffeine ${LB.exp()}.</li><li>Persistent: repeat patch, targeted patch/fibrin glue, surgical repair or fistula embolisation at specialist centre.</li><li>Watch for rebound intracranial hypertension after treatment (headache worse lying down).</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("paracetamol")}; caffeine (plain text); avoid opioid overuse.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: MRI without contrast; patch possible.</li><li>Connective tissue disorders: higher recurrence.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Bilateral subdurals in a 40-year-old with no trauma", "Think SIH — MRI features, patch before burr holes"],["Headache only when upright for 3 weeks", "Contrast MRI, early blood patch"],["Headache worse lying after patch", "Rebound intracranial hypertension — acetazolamide"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Subdural haematoma, cerebral venous thrombosis, brain sag dementia, coma.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Neurology review; repeat MRI if persistent; specialist centre for refractory cases.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Orthostatic headache", [F.s("Exclude recent dural puncture"), F.a, F.d("Contrast MRI shows SIH signs (or strong clinical picture)?"), F.b([["Yes", F.e("Early non-targeted epidural blood patch")], ["No", F.e("Consider spine MRI/specialist review; other causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Lumbar puncture to 'confirm'", "Worsens leak", "MRI first"],["Burr holes for SIH subdurals", "Recurrence, worsening sag", "Treat leak"],["Labelling as migraine", "Delay", "Ask about posture"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Hallmark symptom?", "Orthostatic headache.")}
${qa("Intern/MO", "First-line imaging?", "Brain MRI with contrast.")}
${qa("Specialist", "First-line treatment per UK consensus?", "Early non-targeted epidural blood patch.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Cheema S, et al. Multidisciplinary consensus guideline for SIH. JNNP 2023 (via search summary). <a href="https://jnnp.bmj.com/content/94/10/835.full.pdf" target="_blank" rel="noopener">JNNP</a></li>
<li id="ref-2">Spontaneous intracranial hypotension review (PMC10958270) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10958270/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">SIH guideline summary. Practical Neurology 2023 (via search summary). <a href="https://discovery.ucl.ac.uk/10184873/1/pn-2023-003986.full.pdf" target="_blank" rel="noopener">Pract Neurol</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["MRI first-line, early EBP, normal MRI caveat", "<span class='warn'>Search summary</span>", "JNNP 2023"],["SEEPS, causes, rebound IH", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "sihcheck"]], "qc")}
` }
]
});
