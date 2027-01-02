/* Spasticity management in adults — NEW (batch N-266, 22 Dec 2026). Related: stroke-rehab, sci-rehab, ms-adult, cerebral-palsy, headinjury-adult, hemiplegic-shoulder-pain, pressure-ulcer, hereditary-spastic-paraplegia, nocturnal-leg-cramps, neuropathic-pain. Sources: no search run for this topic this batch — content recalled from Royal College of Physicians (UK) Spasticity in adults: management using botulinum toxin (2018), NICE CG145 Spasticity in under-19s (2012/2016), AAN practice guideline on botulinum neurotoxin for spasticity (2016), European consensus on intrathecal baclofen (2019), BNF dosing, marked. Calculator: spasticitycalc. */
registerPage({
id: "spasticity-management",
title: "Spasticity management in adults",
subtitle: "Spasticity is a velocity-dependent increase in muscle tone from upper motor neurone damage: stroke, MS, spinal cord injury, traumatic brain injury, cerebral palsy. It can cause pain, spasms, contractures, poor hygiene, pressure ulcers and difficulty with care. It may also help (e.g. extensor tone helping standing), so treat only when it causes problems, with clear goals. Assess: Modified Ashworth Scale (0–4); Range of movement and contractures; Spasm frequency (Penn scale); Function and goals (walking, hygiene, positioning, pain), using goal attainment scaling; Look for and treat aggravating factors first: pain, UTI, constipation, pressure ulcers, ingrown toenails, tight clothing or orthoses, DVT, infection, anxiety (any noxious stimulus increases tone, especially in SCI). Management (RCP UK 2018, NICE CG145 for children; recalled): Physiotherapy and positioning: daily stretching, standing frames, splints and orthoses, serial casting for early contracture; Oral drugs for generalised spasticity: Baclofen 5 mg three times daily, increased by 5 mg a dose every 3 days if needed (max 80 mg/day, that is 20 mg four times daily; the UK label allows up to 100 mg/day, and more only in hospital). Causes drowsiness and weakness. Never stop abruptly: withdrawal causes seizures, hallucinations and hyperthermia; Tizanidine 2 mg at night, titrated (max 36 mg/day). Monitor LFTs; causes hypotension; Gabapentin (spasms and neuropathic pain); Dantrolene (acts on muscle; hepatotoxic); Diazepam (short-term or at night; sedation and dependence); Cannabinoid spray (nabiximols) for MS in some countries; Botulinum toxin A injections for focal spasticity (e.g. post-stroke upper limb: elbow, wrist and finger flexors; calf for equinus). Effect at 1–2 weeks, lasting about 3 months. Combine with stretching or splinting. Repeat no sooner than every 12 weeks; Phenol nerve blocks (e.g. obturator for hip adductor spasticity); Intrathecal baclofen pump for severe generalised lower-limb spasticity unresponsive to oral drugs (trial dose first). Pump failure or empty reservoir causes life-threatening withdrawal; Orthopaedic or neurosurgical procedures: tendon lengthening, selective dorsal rhizotomy (children with CP);",
age: "Adults (children: specialist; see cerebral palsy)", specs: ["rehab","neuro"],
keywords: ["spasticity","modified Ashworth scale","baclofen dose spasticity","baclofen withdrawal","tizanidine","botulinum toxin spasticity","post-stroke spasticity upper limb","intrathecal baclofen pump","spasticity triggers UTI constipation pressure ulcer","serial casting contracture","phenol nerve block","goal attainment scaling"],
related: ["stroke-rehab","sci-rehab","ms-adult","headinjury-adult","pressure-ulcer","hereditary-spastic-paraplegia","nocturnal-leg-cramps","neuropathic-pain"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Treat spasticity only when it causes problems, against clear goals; first remove triggers (pain, UTI, constipation, pressure sores); stretching, positioning and splints for all; oral baclofen/tizanidine/gabapentin for generalised spasticity (never stop baclofen abruptly); botulinum toxin for focal problems with physio; intrathecal baclofen for severe refractory cases.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Goals</h4><p>Treat if harmful.</p></div>
<div><h4>Triggers</h4><p>Pain, UTI, bowels.</p></div>
<div><h4>All</h4><p>Stretch, splint.</p></div>
<div><h4>Generalised</h4><p>Baclofen.</p></div>
<div><h4>Focal</h4><p>Botulinum toxin.</p></div>
<div><h4>Refractory</h4><p>ITB pump.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Baclofen and diazepam are available in Bhutan; botulinum toxin is limited to tertiary centres — physiotherapy, home stretching programmes taught to family members, and locally made splints are the mainstay; check bladder and bowel care in spinal cord injury patients with worsening spasms ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Goal-directed, multidisciplinary ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Loss of descending inhibition → hyperexcitable stretch reflexes; secondary muscle shortening.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Timing of botulinum toxin post-stroke (early vs late).${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Catch on rapid stretch, clonus, spasms, flexed arm/extended leg pattern.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Rigidity (Parkinson's — velocity-independent), contracture, dystonia.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>MSU, bowel review, skin check; LFT on tizanidine/dantrolene.</li></ul>
` },

{ id: "staging", title: "Spasticity plan tool", html: `
<p>Enter Ashworth score and features: the tool suggests management.</p>
<div class="calc" data-calc="spasticitycalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Stepwise, goal-based, reviewed.${r(1,2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("baclofen")}; tizanidine; ${dr("gabapentin")}; dantrolene; ${dr("diazepam")}; botulinum toxin A.</p>
<ul><li><b>Baclofen, adult:</b> 5 mg three times daily. Go up by 5 mg a dose every 3 days only if needed. Maximum 80 mg a day, that is 20 mg × 4 ${r(4, 5)}. The UK label allows up to 100 mg a day, and more only in hospital ${r(6)}. Kidney disease: about 5 mg a day ${r(4, 6)}.</li><li><b>Tizanidine, adult:</b> start 2 mg. Maximum 3 doses in 24 hours and 36 mg a day; single doses above 16 mg have not been studied. Check liver tests at the start and 1 month after the top dose ${r(7)}. Not on the NEML 2025 ${r(8)}.</li></ul>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Older adults: sedation, falls — low doses.</li><li>Pregnancy: specialist advice.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["SCI patient, sudden worse spasms", "Look for UTI, constipation, pressure sore"],["Post-stroke clenched fist, hygiene problems", "Botulinum toxin to finger flexors + splint"],["ITB pump alarm, itching, high tone, fever", "Baclofen withdrawal — emergency"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Contractures, pain, pressure ulcers, baclofen withdrawal.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Goal review; repeat toxin ≥ 12 weeks.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Problematic spasticity", [F.s("Treat triggers; set goals"), F.a, F.d("Focal or generalised?"), F.b([["Focal", F.e("Botulinum toxin + physio")], ["Generalised", F.e("Oral baclofen/tizanidine → ITB")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Increasing drugs without seeking triggers", "Sedation, missed UTI", "Trigger check"],["Abrupt baclofen stop", "Seizures, hyperthermia", "Taper"],["Toxin without stretching", "Poor outcome", "Combine with physio"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Scale for tone?", "Modified Ashworth.")}
${qa("Intern/MO", "Baclofen withdrawal signs?", "Seizures, hallucinations, hyperthermia, rebound spasticity.")}
${qa("Specialist", "Toxin repeat interval?", "No sooner than 12 weeks.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Royal College of Physicians. Spasticity in adults: management using botulinum toxin (2018) (recalled, not searched). <a href="https://www.rcplondon.ac.uk/guidelines-policy/spasticity-adults-management-using-botulinum-toxin" target="_blank" rel="noopener">RCP</a></li>
<li id="ref-2">NICE CG145. Spasticity in under 19s (recalled). <a href="https://www.nice.org.uk/guidance/cg145" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-3">Simpson DM, et al. AAN guideline: botulinum neurotoxin for spasticity (2016) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/27164716/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-4">Ministry of Health, Bhutan. National Essential Medicines Formulary 2022: baclofen.</li>
<li id="ref-5">US prescribing information: baclofen tablets (read Jan 2027).</li>
<li id="ref-6">UK summary of product characteristics: baclofen tablets (read Jan 2027). <a href="https://www.medicines.org.uk/emc/product/14297/smpc" target="_blank" rel="noopener">link</a></li>
<li id="ref-7">US prescribing information: tizanidine tablets (read Jan 2027).</li>
<li id="ref-8">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Baclofen and tizanidine adult doses", "<span class='pass'>Checked</span>", "Bhutan formulary 2022, US and UK labels"],["Assessment, other drugs, toxin, ITB", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "spasticitycalc"]], "qc")}
` }
]
});
