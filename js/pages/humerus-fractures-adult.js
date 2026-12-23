/* Humerus fractures in adults (proximal and shaft) — NEW (batch N-211, 22 Dec 2026). Related: shoulder-dislocation, shoulder-adult, osteoporosis-adult, radial-peroneal-nerve-palsy, fracture-adult, fracture-rehab, elbow-injuries, clavicle-fractures, bone-metastases, older-people-health. Sources (search summaries): Rangan A, et al. PROFHER trial (JAMA 2015; PubMed 25756440 and 25822598; NIHR evidence alert; York Trials Unit archive; South Tees research; ISRCTN 50850043; PMC4781052; Cochrane CD000434 table): 250 adults mean age 66 with displaced surgical neck fractures; surgery vs sling immobilisation with standardised rehabilitation; no difference in Oxford Shoulder Score at 2 years (39.07 vs 38.32); similar complications; surgery £1780.73 more per patient; Neer displacement &gt; 1 cm or ≥ 45°; PROFHER-2 comparing reverse shoulder arthroplasty, hemiarthroplasty and sling in ≥ 65 with 3/4-part fractures. Humeral shaft management, radial nerve palsy (~10%, recovery), functional brace, operative indications, axillary nerve recalled, marked. Calculator: humcalc. */
registerPage({
id: "humerus-fractures-adult",
title: "Humerus fractures in adults (proximal and shaft)",
subtitle: "Proximal humerus fractures are common fragility fractures in older adults after a fall on an outstretched hand. Neer classification counts displaced parts (displacement > 1 cm or angulation ≥ 45°). Most, including many displaced two-part surgical neck fractures, are treated non-operatively: the PROFHER trial (adults with a mean age of 66) found no difference at 2 years between surgery and sling immobilisation with rehabilitation, and surgery cost more. Fracture-dislocations, head-split fractures, open fractures, vascular injury and selected younger patients need fixation or arthroplasty; reverse shoulder arthroplasty is used for complex 3–4-part fractures in older people (PROFHER-2). Check axillary nerve sensation (the \"regimental badge\" area). Humeral shaft fractures: usually from a direct blow or a twisting injury. Check and document radial nerve function (wrist and finger extension, dorsal first web space sensation); palsy occurs in about 10% and most recover spontaneously. Most shaft fractures heal with a U-slab or hanging cast, then a functional (Sarmiento) brace. Fix if open, with vascular injury, floating elbow, polytrauma, pathological fracture or failure of bracing. Start early pendulum exercises and physiotherapy, and assess osteoporosis in fragility fractures.",
age: "Adults", specs: ["ortho","emerg"],
keywords: ["proximal humerus fracture","humeral shaft fracture","Neer classification","PROFHER trial","sling shoulder fracture","radial nerve palsy","functional brace Sarmiento","axillary nerve injury","reverse shoulder arthroplasty","fragility fracture shoulder","surgical neck fracture","hanging cast"],
related: ["shoulder-dislocation","shoulder-adult","osteoporosis-adult","radial-peroneal-nerve-palsy","fracture-adult","fracture-rehab","elbow-injuries","clavicle-fractures","bone-metastases","older-people-health"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">PROFHER: displaced surgical neck fractures — sling + rehab as good as surgery at 2 years, cheaper;${r(1,2)} Neer displacement &gt; 1 cm or ≥ 45°;${r(1)} shaft fractures: brace, check radial nerve.</p>
<div class="glance">
<div><h4>Proximal</h4><p>Sling mostly.</p></div>
<div><h4>Check</h4><p>Axillary nerve.</p></div>
<div><h4>Shaft</h4><p>Brace.</p></div>
<div><h4>Check</h4><p>Radial nerve.</p></div>
<div><h4>Fix if</h4><p>Open, vascular, dislocation.</p></div>
<div><h4>Then</h4><p>Physio, bone health.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Most proximal humerus fractures in older people can be managed with a collar-and-cuff or sling at district hospitals with early pendulum exercises; refer fracture-dislocations and open fractures ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Third commonest fragility fracture after hip and wrist ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Low-energy falls on osteoporotic bone; shaft fractures from direct or torsional force.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Management of 3–4-part fractures.${r(1)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Pain, swelling, extensive bruising down the arm, inability to lift arm; wrist drop with radial nerve palsy.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Shoulder dislocation, rotator cuff tear, pathological fracture.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>X-ray: AP, scapular Y, axillary view; CT for complex fractures.</li><li>Neurovascular examination documented before and after reduction/splinting.</li></ul>
` },

{ id: "staging", title: "Humerus tool", html: `
<p>Enter findings: the tool suggests management.</p>
<div class="calc" data-calc="humcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Proximal: sling, analgesia, pendulum exercises from 1–2 weeks, physio.${r(1)}</li><li>Surgery/arthroplasty for fracture-dislocation, head-split, open, selected young.</li><li>Shaft: U-slab → functional brace; fix if indicated.</li><li>Radial nerve palsy: observe, wrist splint, EMG if no recovery by 3–4 months.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("paracetamol")}; ${dr("ibuprofen")}; ${dr("morphine")}; ${dr("alendronate")}; ${dr("calcium_vitd")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pathological fracture: metastasis work-up.</li><li>Children: proximal humerus fractures remodel well.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Wrist drop after shaft fracture", "Splint, observe; explore if open"],["Fracture-dislocation", "Urgent orthopaedics"],["Frail 88-year-old, displaced 2-part", "Sling and rehab"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Stiffness, avascular necrosis, nonunion, malunion, nerve injury.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>X-ray at 1–2 weeks; physio; osteoporosis treatment.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Humerus fracture", [F.s("Neurovascular exam, X-ray"), F.a, F.d("Open/vascular/dislocation?"), F.b([["Yes", F.e("Surgery")], ["No", F.e("Sling/brace + physio")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["No nerve exam documented", "Medicolegal, missed injury", "Document"],["Prolonged immobilisation", "Frozen shoulder", "Early pendulums"],["Missing posterior dislocation", "Delayed reduction", "Axillary view"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Nerve at risk in shaft fracture?", "Radial nerve.")}
${qa("Intern/MO", "Nerve at risk in surgical neck?", "Axillary nerve.")}
${qa("Specialist", "PROFHER result?", "No benefit of surgery over sling at 2 years.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Rangan A, et al. PROFHER trial (PubMed 25756440) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/25756440/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">NIHR. Surgery no more effective than a sling for shoulder fractures (via search summary). <a href="https://evidence.nihr.ac.uk/alert/surgery-is-no-more-effective-than-a-sling-for-misaligned-shoulder-fractures/" target="_blank" rel="noopener">NIHR</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["PROFHER design/results, Neer criteria, PROFHER-2", "<span class='warn'>Search summary</span>", "PROFHER"],["Shaft fracture care, radial nerve", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "humcalc"]], "qc")}
` }
]
});
