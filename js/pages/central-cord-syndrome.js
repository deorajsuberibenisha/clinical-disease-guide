/* Acute traumatic central cord syndrome — NEW (batch N-386, 22 Dec 2026). Related: spinal-injury-adult, cervical-spondylotic-myelopathy, syringomyelia-chiari, neurogenic-bladder, spasticity-management, osteoporotic-vertebral-fracture, trauma-adult, cord-compression-adult, headinjury-adult, falls-older-adults. Sources (search summaries): AO Spine clinical practice guideline for acute SCI timing 2017 (PMC5684850 — central cord recommendation, evidence gaps); AO Spine 2023 update (PMC10964895, PMC10964896, PMC10964887 — surgery within 24 h); 2025 review (Mount Sinai/McMaster scholar entries); PMC6947677. Mechanism, clinical pattern, MRI, MAP targets, recovery order, prognosis and steroid stance recalled, marked. Calculator: ccscalc. */
registerPage({
id: "central-cord-syndrome",
title: "Acute traumatic central cord syndrome",
subtitle: "AO Spine guidelines (via search summary): 2017 guideline — no studies compared surgical with non-surgical decompression; suggests considering early surgery (< 24 h) as an option for central cord syndrome with cord compression (recommendation strength described differently across summaries; low-quality evidence); 2023 AO Spine update — surgery within 24 hours of acute SCI at any level when medically feasible; 2025 review — timeliness extends to central cord syndrome, subgroups still need study. Recalled: commonest incomplete cord syndrome; typically older adults with cervical spondylosis/stenosis after a fall with hyperextension (forehead/face injury), often without fracture (SCIWORA-like); weakness of arms greater than legs, hands worst, variable sensory loss, bladder dysfunction (retention); MRI shows cord oedema/contusion and compression; treat — cervical collar, maintain MAP 85–90 mmHg for up to 7 days, avoid hypotension/hypoxia, early decompression if ongoing compression or instability; prognosis — legs recover first, then bladder, arms, hands last; younger age better; steroids not recommended routinely;",
age: "Older adults (also younger after high-energy trauma)", specs: ["nsurg","ortho","emerg","neuro"],
keywords: ["central cord syndrome","incomplete spinal cord injury","hyperextension neck injury elderly","arm weakness after fall","cervical spondylosis injury","SCIWORA adult","hands weak after neck injury","cape-like sensory loss","cervical cord contusion"],
related: ["spinal-injury-adult","cervical-spondylotic-myelopathy","syringomyelia-chiari","neurogenic-bladder","spasticity-management","osteoporotic-vertebral-fracture","trauma-adult","cord-compression-adult","headinjury-adult","falls-older-adults"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">An incomplete cervical cord injury, typically in an older person with a stiff, narrowed neck who falls forward and hits their face (hyperextension), often with no fracture: the arms — especially the hands — are much weaker than the legs, with patchy sensory loss and urinary retention; immobilise, keep blood pressure up (MAP 85–90 mmHg) and oxygen normal, get an MRI, and involve spinal surgeons early — current guidance favours decompression within 24 hours when the cord is compressed; legs and bladder usually recover before the hands.${r(1,2)}</p>
<div class="glance">
<div><h4>Who</h4><p>Elderly, spondylosis.</p></div>
<div><h4>How</h4><p>Hyperextension fall.</p></div>
<div><h4>Signs</h4><p>Arms &gt; legs.</p></div>
<div><h4>Image</h4><p>MRI.</p></div>
<div><h4>Support</h4><p>MAP 85–90.</p></div>
<div><h4>Surgery</h4><p>Early if compressed.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, falls from heights and stairs in older people are common causes; keep the neck immobilised, avoid hypotension during transfer, and refer to JDWNRH for MRI and spine surgery input; plan early rehabilitation and bladder care ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Most patients regain walking; hand function recovers least (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Cord pinched between osteophytes and buckled ligamentum flavum; damage to central grey matter and medial corticospinal fibres (arm/hand fibres) more than lateral leg fibres.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Timing of surgery for central cord without instability.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Upper limb weakness greater than lower; hands worst.</li><li>Burning dysaesthesia in arms; variable sensory loss.</li><li>Urinary retention; facial/forehead abrasions.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Bilateral brachial plexus injury, cerebral injury, Guillain–Barré, anterior cord syndrome, cervical myelopathy progression.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>CT cervical spine; MRI (cord signal, compression, ligaments).</li><li>ASIA/ISNCSCI examination.</li><li>Bladder scan.</li></ul>
` },

{ id: "staging", title: "Central cord tool", html: `
<p>Enter strength scores: the tool checks the pattern and suggests care.</p>
<div class="calc" data-calc="ccscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Collar/immobilisation; MAP 85–90 mmHg up to 7 days.${r(1,2)}</li><li>Early decompression (< 24 h) if compression/instability.</li><li>Catheter, bowel care, VTE prophylaxis, pressure care.</li><li>Early rehabilitation, hand therapy.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("noradrenaline")} for MAP targets; ${dr("gabapentin")} for neuropathic pain; steroids not routinely used.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Older adults: osteoporosis, anticoagulants, delirium.</li><li>Ankylosing spondylitis: unstable fractures — CT whole spine.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["80-year-old fell, weak hands, CT no fracture", "MRI, MAP target, spine team"],["Improving rapidly", "Still MRI; surgery if compression persists"],["Painful burning arms", "Neuropathic agents"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Persistent hand weakness, neuropathic pain, spasticity, pressure sores, bladder dysfunction.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Rehabilitation, urology, spasticity management.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Neck injury, arms weaker than legs", [F.s("Immobilise, MAP, CT"), F.a, F.d("MRI compression?"), F.b([["Yes", F.e("Early decompression")], ["No", F.e("Conservative, rehab")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Normal CT = no injury", "Missed cord injury", "MRI for deficits"],["Hypotension", "Secondary injury", "MAP targets"],["Ignoring retention", "Bladder damage", "Bladder scan"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Typical mechanism?", "Hyperextension in spondylotic neck.")}
${qa("Intern/MO", "Weakness pattern?", "Arms more than legs, hands worst.")}
${qa("Specialist", "AO Spine 2023 timing?", "Surgery within 24 h when feasible.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">AO Spine guideline 2017 (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5684850/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">AO Spine 2023 timing update (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10964896/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Surgical timing", "<span class='warn'>Search summary</span>", "AO Spine"],["Mechanism, MAP, prognosis", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "ccscalc"]], "qc")}
` }
]
});
