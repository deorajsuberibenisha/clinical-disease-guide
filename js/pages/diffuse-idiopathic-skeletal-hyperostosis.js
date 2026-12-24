/* Diffuse idiopathic skeletal hyperostosis (DISH, Forestier disease) — NEW (batch N-326, 22 Dec 2026). Related: spondyloarthritis-adult, neckpain-adult, lbp-adult, oropharyngeal-dysphagia, obesity-adult, dm-adult, fracture-adult, cervical-spondylotic-myelopathy, heterotopic-ossification, spinal-injury-adult. Sources (search summaries): DISH vs axial SpA similarities and differences (Explor Musculoskeletal Dis 2023; emd.2023.00022 — Resnick criteria most used; clinical features silent/pain/dysphagia/enthesopathy; horizontal osteophytes vs vertical syndesmophytes; SIJ differences); Immunotherapy 2020 review (PubMed 32571112); Mediterr J Rheumatol 2020 comparison (PMC7219636); multicentre CT SIJ study (Sci Rep 2023 — 63% partial/complete fusion in DISH). Thoracic predominance, fracture risk and imaging, HO after THA, management recalled, marked. Calculator: dishcalc. */
registerPage({
id: "diffuse-idiopathic-skeletal-hyperostosis",
title: "Diffuse idiopathic skeletal hyperostosis (DISH, Forestier disease)",
subtitle: "Non-inflammatory ossification of spinal ligaments and entheses in middle-aged and older adults, strongly associated with diabetes and obesity (via search summary). Resnick criteria (via search summary): Flowing ossification along the anterolateral aspect of at least four contiguous vertebral bodies; Relative preservation of disc spaces; No sacroiliac erosion, sclerosis or fusion, and no facet ankylosis; Features (via search summary): may be silent, or cause back or neck pain, stiffness, dysphagia and peripheral enthesopathy, and can mimic ankylosing spondylitis. DISH has horizontal, flowing osteophytes; AS has vertical syndesmophytes. Recalled: Thoracic right-sided predominance; peripheral heel and olecranon spurs; The ankylosed spine fractures with minor trauma (unstable, often missed on X-ray), so CT the whole spine after a fall; Higher heterotopic ossification after hip arthroplasty; Management: exercise, analgesia, metabolic risk control; surgery for dysphagia or airway compromise from cervical osteophytes;",
age: "Older adults (50+); men", specs: ["rheum","ortho","medicine"],
keywords: ["diffuse idiopathic skeletal hyperostosis","DISH Forestier disease","flowing anterior ossification spine","Resnick criteria","dysphagia cervical osteophytes","ankylosed spine fracture minor trauma","DISH vs ankylosing spondylitis","diabetes obesity spine stiffness","enthesopathy heel spur","CT whole spine after fall","thoracic spine right-sided ossification","heterotopic ossification hip replacement"],
related: ["spondyloarthritis-adult","neckpain-adult","lbp-adult","oropharyngeal-dysphagia","obesity-adult","dm-adult","fracture-adult","cervical-spondylotic-myelopathy","heterotopic-ossification","spinal-injury-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">An older, often diabetic or obese adult with spinal stiffness and flowing anterior ossification over four or more vertebrae with preserved discs and normal sacroiliac joints has DISH — it is usually benign, but treat dysphagia from cervical osteophytes, control metabolic risk, and after any fall CT the whole spine because the fused spine breaks easily and unstably.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Who</h4><p>Older, diabetic.</p></div>
<div><h4>X-ray</h4><p>Flowing, ≥ 4 levels.</p></div>
<div><h4>SIJ</h4><p>Normal.</p></div>
<div><h4>Symptom</h4><p>Stiffness, dysphagia.</p></div>
<div><h4>Danger</h4><p>Fracture.</p></div>
<div><h4>Care</h4><p>Exercise, risk control.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, CT is available at JDWNRH and some regional hospitals; older patients with stiff spines after a fall need CT, not just X-ray ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Present in ~10–25% of older adults (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Metabolic (insulin, growth factors) driven new bone formation at entheses.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Diagnostic criteria; overlap with SpA.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Stiffness, mild pain, reduced motion, dysphagia, hoarseness, stridor (rare).</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Ankylosing spondylitis, spondylosis, fluorosis, acromegaly, hypoparathyroidism.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Spine X-ray, SIJ imaging, HbA1c, lipids; CT after trauma; barium swallow for dysphagia.</li></ul>
` },

{ id: "staging", title: "DISH tool", html: `
<p>Enter features: the tool checks the pattern.</p>
<div class="calc" data-calc="dishcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Exercise, analgesia, metabolic control; fracture vigilance.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Paracetamol; ${dr("diclofenac")} short term if safe; ${dr("metformin")} for diabetes.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Hip arthroplasty: HO prophylaxis.</li><li>Intubation: cervical osteophytes may complicate airway.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Fall, neck pain, normal X-ray", "CT whole spine"],["Progressive dysphagia", "Imaging; osteophytectomy"],["Inflammatory back pain, young", "Think AS, not DISH"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Unstable fractures, cord injury, dysphagia, airway obstruction.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>As needed; metabolic review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Stiff spine, older adult", [F.s("X-ray spine + SIJ"), F.a, F.d("Flowing ≥ 4 levels, normal SIJ?"), F.b([["Yes", F.e("DISH: exercise, risk control")], ["No", F.e("Consider AS/spondylosis")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["X-ray only after fall", "Missed fracture", "CT"],["Calling it AS", "Wrong treatment", "Check SIJ"],["Ignoring dysphagia", "Aspiration", "Imaging"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Criteria levels?", "≥ 4 contiguous vertebrae.")}
${qa("Intern/MO", "Key association?", "Diabetes/obesity.")}
${qa("Specialist", "Trauma danger?", "Unstable fracture.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">DISH vs axial SpA review (via search summary). <a href="https://journal.hep.com.cn/emd/EN/10.37349/emd.2023.00022" target="_blank" rel="noopener">EMD</a></li>
<li id="ref-2">Differences DISH and SpA (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/32571112/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">DISH comparison (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7219636/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Criteria, differences", "<span class='warn'>Search summary</span>", "Reviews"],["Fracture, management", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "dishcalc"]], "qc")}
` }
]
});
