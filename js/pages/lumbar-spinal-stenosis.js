/* Lumbar spinal stenosis — NEW (batch N-146, 22 Dec 2026). Related: lbp-adult, sciatica-radiculopathy, cauda-equina-syndrome, pad-adult, cervical-spondylotic-myelopathy, osteoporosis-adult, spinal-cord-tumours, chronic-pain, hip-pain-adult-approach. Sources (search summaries): Danish national clinical guideline for LSS (Eur Spine J 2019; Sundhedsstyrelsen 2017): supervised exercise recommended; manual therapy, paracetamol, NSAIDs, opioids, neuropathic drugs and muscle relaxants not recommended (no evidence); decompression if non-surgical care inadequate; no added fusion without instability. Review (PMC6887476): neurogenic claudication worse walking/standing, eased by flexion/sitting; no standard criteria; imaging narrowing common in asymptomatic older adults. NASS via secondary source (decompression for moderate–severe; caudal epidurals short–medium term). Vascular vs neurogenic table recalled, marked. Calculator: lsscheck. */
registerPage({
id: "lumbar-spinal-stenosis",
title: "Lumbar spinal stenosis",
subtitle: "Narrowing of the lumbar spinal canal in older adults causing leg pain, heaviness or numbness on walking or standing that eases with sitting or bending forward (neurogenic claudication). Supervised exercise is first-line; decompression surgery is offered when disabling symptoms persist. Rule out vascular claudication and cauda equina.",
age: "Adults over 50", specs: ["ortho","nsurg","rehab","medicine"],
keywords: ["lumbar spinal stenosis","neurogenic claudication","spinal claudication","pseudoclaudication","canal stenosis","decompression surgery","shopping trolley sign"],
related:["lbp-adult","sciatica-radiculopathy","cauda-equina-syndrome","pad-adult","cervical-spondylotic-myelopathy","osteoporosis-adult","chronic-pain","hip-pain-adult-approach"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Leg symptoms on walking or standing that ease with sitting or bending forward.${r(2)} Supervised exercise first;${r(1)} decompression (without fusion unless unstable) if disabling symptoms persist.${r(1)}</p>
<div class="glance">
<div><h4>Walk</h4><p>Legs heavy, numb.</p></div>
<div><h4>Sit/bend</h4><p>Relief.</p></div>
<div><h4>Pulses</h4><p>Check (vascular?).</p></div>
<div><h4>MRI</h4><p>If surgery considered.</p></div>
<div><h4>Exercise</h4><p>Supervised.</p></div>
<div><h4>Surgery</h4><p>Decompression.</p></div>
</div>
${box("bt", "Bhutan note", `<p>MRI is available at JDWNRH and some regional hospitals; spinal decompression is done at JDWNRH ${LB.loc()}. Physiotherapy-led exercise is available at district hospitals ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Definition", html: `
<p>Narrowing of the central canal, lateral recesses or foramina, usually degenerative (disc bulge, facet hypertrophy, ligamentum flavum thickening, spondylolisthesis) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Mechanism", html: `
<p>Extension (standing, walking downhill) narrows the canal further and compresses nerve roots and their blood supply; flexion opens it — hence the 'shopping trolley' relief.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>The Danish guideline found no evidence for drugs or manual therapy;${r(1)} NASS, via a secondary source, supports decompression for moderate–severe symptoms and short–medium-term benefit from caudal epidural injections.${r(3)}</p>
` },

{ id: "presentation", title: "Presentation", html: `
<ul><li>Buttock and leg pain, heaviness, numbness, weakness on walking/standing; better sitting, bending forward, cycling.</li><li>Often bilateral; walking distance variable; may have back pain.</li><li>Examination often normal at rest.</li></ul>
` },

{ id: "ddx", title: "Neurogenic vs vascular claudication", html: `
${tbl(["Feature", "Neurogenic", "Vascular"], [["Relief", "Sitting or bending forward (minutes)", "Standing still (quickly)"],["Uphill / cycling", "Uphill and cycling easier", "Uphill and cycling worse"],["Standing alone", "Provokes symptoms", "No symptoms"],["Pulses", "Normal", "Reduced; ABPI low"],["Sensation", "Numbness, paraesthesia common", "Cramping pain"]])}
<p>Comparison ${LB.exp("RECALLED")}.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Peripheral pulses and ABPI to exclude arterial disease.</li><li>MRI lumbar spine when surgery or injection is being considered, or red flags; imaging findings must match symptoms (stenosis is common in asymptomatic older adults).${r(2)}</li><li>Red flags: cauda equina symptoms, progressive weakness, cancer history, fever, weight loss.</li></ul>
` },

{ id: "staging", title: "Assessment tool", html: `
<p>Enter symptoms: the tool scores the neurogenic vs vascular pattern and flags red flags (pattern recalled).</p>
<div class="calc" data-calc="lsscheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Explain natural history — many remain stable for years.</li><li>Supervised exercise (flexion-based, cycling, walking programme) and postoperative supervised exercise.${r(1)}</li><li>Weight loss, walking aids (trolley, stick) allowing flexion.</li><li>Epidural steroid injection: short-term relief for selected patients ${LB.exp()}.</li><li>Decompression surgery for disabling symptoms despite non-surgical care; add fusion only with instability/spondylolisthesis.${r(1,2)}</li><li>Urgent surgery: cauda equina or progressive neurological deficit.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>Danish guideline found no evidence of benefit for ${dr("paracetamol")}, NSAIDs, opioids or neuropathic agents (e.g. ${dr("gabapentin")}) in LSS.${r(1)} Short-term analgesia may still be used for flares with attention to harms in older adults ${LB.exp()}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Older adults with frailty: falls risk, surgical risk — shared decision.</li><li>Coexisting peripheral arterial disease: both may contribute.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["72 y, legs heavy after 200 m, relieved by sitting, normal pulses", "LSS — supervised exercise; MRI if considering surgery"],["Calf pain on walking relieved by standing, weak pulses", "Vascular claudication — ABPI"],["New urinary retention and saddle numbness", "Cauda equina — emergency MRI"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Reduced mobility, falls, deconditioning; rarely cauda equina syndrome.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review walking distance and function; refer if worsening or not improving after 3 months of exercise ${LB.exp()}.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Leg pain on walking, older adult", [F.s("Red flags? Pulses/ABPI"), F.a, F.d("Neurogenic pattern?"), F.b([["Yes", F.e("Supervised exercise → MRI and decompression if disabling")], ["No", F.e("Vascular or other cause")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating MRI not patient", "Unneeded surgery", "Match symptoms to imaging"],["Missing vascular disease", "Limb ischaemia", "Check pulses"],["Adding fusion routinely", "More harm, no benefit", "Only with instability"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "What relieves neurogenic claudication?", "Sitting or bending forward.")}
${qa("Intern/MO", "First-line treatment?", "Supervised exercise.")}
${qa("Specialist", "When add fusion to decompression?", "Only with instability or spondylolisthesis.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Danish national clinical guideline: non-surgical and surgical treatment of lumbar spinal stenosis. Eur Spine J 2019 (via search summary). <a href="https://link.springer.com/article/10.1007/s00586-019-05987-2" target="_blank" rel="noopener">Springer</a></li>
<li id="ref-2">Lumbar spinal stenosis review (PMC6887476) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6887476" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Physiopedia: core stabilisation vs decompression for LSS, citing NASS (secondary) (via search summary). <a href="https://www.physio-pedia.com/Core_stabilisation_exercises_vs_decompression_surgery_for_lumbar_spinal_stenosis" target="_blank" rel="noopener">link</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Danish guideline", "<span class='warn'>Search summary</span>", "Exercise, surgery"],["NASS", "<span class='warn'>Secondary</span>", "Not seen directly"],["Calculator", "<span class='pass'>Tested</span>", "lsscheck"]], "qc")}
` }
]
});
