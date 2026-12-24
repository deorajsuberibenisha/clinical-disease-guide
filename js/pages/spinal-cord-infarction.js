/* Spinal cord infarction — NEW (batch N-290, 22 Dec 2026). Related: transverse-myelitis, cord-compression-adult, aortic-aneurysm-dissection, spinal-injury-adult, stroke-adult, neurogenic-bladder, sci-rehab, cauda-equina-syndrome, gbs-adult, cervical-spondylotic-myelopathy. Sources: no search run this batch — recalled from Zalewski NL et al. Spinal cord infarction diagnostic criteria (JAMA Neurol 2019), Mayo Clinic series, SVS/ESVS guidance on spinal cord protection during aortic repair (CSF drainage), Practical Neurology reviews, marked. Calculator: cordinfcalc. */
registerPage({
id: "spinal-cord-infarction",
title: "Spinal cord infarction",
subtitle: "An uncommon stroke of the spinal cord (about 1% of strokes, recalled), usually in the anterior spinal artery territory. Causes: Aortic surgery or endovascular repair (TEVAR), aortic dissection, atherosclerosis; Hypotension or cardiac arrest (watershed areas, mid-thoracic); Embolism (including fibrocartilaginous embolism after straining or lifting), vasculitis, sickle cell disease, decompression sickness; Features: sudden onset (nadir within 12 hours) of back or neck pain, flaccid paraparesis or tetraparesis, loss of pain and temperature sensation with sparing of proprioception and vibration (dorsal columns, anterior spinal artery syndrome), and urinary retention. Diagnosis (recalled; Zalewski 2019 criteria): MRI with DWI showing a T2 \"pencil-like\" or \"owl-eye\" signal and diffusion restriction (MRI may be normal early). Exclude compression, transverse myelitis (CSF pleocytosis) and dural AV fistula. Management: Exclude dissection and compressive lesions urgently; Maintain spinal cord perfusion: MAP of 85–90 mmHg or higher (recalled); After aortic surgery: CSF drainage (lumbar drain, pressure 10 mmHg or below) plus blood pressure augmentation; Antiplatelet (aspirin) for atherothrombotic or embolic cases once haemorrhage and dissection are excluded; statin; risk factor control. Thrombolysis is not established; Bladder catheter, bowel care, pressure care, DVT prophylaxis, early rehabilitation, neuropathic pain treatment; Prognosis: about 40% achieve meaningful recovery (recalled); severity at onset predicts outcome.",
age: "Adults (older people; athletes after strain)", specs: ["neuro","surg","rehab"],
keywords: ["spinal cord infarction","anterior spinal artery syndrome","spinal cord stroke","dissociated sensory loss proprioception spared","aortic surgery paraplegia","CSF drain TEVAR spinal ischaemia","fibrocartilaginous embolism","MRI DWI owl eye sign","acute paraparesis back pain","MAP augmentation cord perfusion","transverse myelitis differential","spinal cord injury rehabilitation"],
related: ["transverse-myelitis","cord-compression-adult","aortic-aneurysm-dissection","spinal-injury-adult","stroke-adult","neurogenic-bladder","sci-rehab","cauda-equina-syndrome","gbs-adult","cervical-spondylotic-myelopathy"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Sudden back pain with paraparesis, spinothalamic sensory loss and preserved proprioception is anterior spinal artery infarction — rule out aortic dissection and cord compression urgently (MRI with DWI, CT aorta), raise MAP to 85–90 mmHg, drain CSF if it follows aortic surgery, give aspirin when appropriate, and start bladder, pressure and rehabilitation care.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Onset</h4><p>Sudden, pain.</p></div>
<div><h4>Pattern</h4><p>Dorsal columns spared.</p></div>
<div><h4>Exclude</h4><p>Dissection, compression.</p></div>
<div><h4>MRI</h4><p>DWI.</p></div>
<div><h4>MAP</h4><p>≥ 85–90.</p></div>
<div><h4>Post-aortic</h4><p>CSF drain.</p></div>
</div>
${box("bt", "Bhutan note", `<p>MRI is available at JDWNRH and some regional hospitals — refer sudden paraplegia urgently, perform CT aortogram if dissection is possible, and involve physiotherapy and the national rehabilitation services early ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare but disabling ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Anterior spinal artery supplies anterior two-thirds; artery of Adamkiewicz supplies thoracolumbar cord.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Role of antiplatelets; MAP targets.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Pain, weakness, sensory level, retention.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Cord compression, transverse myelitis, GBS, dural AV fistula, dissection.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>MRI spine with DWI, CT aortogram, CSF if myelitis possible, lipids, HbA1c, thrombophilia if young.</li></ul>
` },

{ id: "staging", title: "Spinal cord infarction tool", html: `
<p>Tick features: the tool estimates likelihood and actions.</p>
<div class="calc" data-calc="cordinfcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Perfusion, cause-specific, rehabilitation.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("aspirin")}; ${dr("atorvastatin")}; ${dr("noradrenaline")} (MAP support); ${dr("enoxaparin")} (DVT prophylaxis).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Post-TEVAR: drain protocol.</li><li>Young athletes: fibrocartilaginous embolism.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Paraplegia day 1 after TEVAR", "CSF drain, MAP ≥ 90, vascular team"],["Tearing back pain + paraplegia", "CT aorta — dissection"],["Paraparesis, normal MRI at 4 h", "Repeat MRI DWI at 24–72 h"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Neurogenic bladder, pressure ulcers, DVT, neuropathic pain.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Rehabilitation, secondary prevention.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Acute paraparesis", [F.s("MRI spine, CT aorta"), F.a, F.d("Compression/dissection?"), F.b([["Yes", F.e("Surgery/vascular")], ["No", F.e("Infarct: MAP, aspirin, rehab")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Missing dissection", "Death", "CT aorta"],["Hypotension", "Extends infarct", "MAP target"],["Delayed rehab", "Worse function", "Early physio"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Sensory modality spared?", "Proprioception/vibration.")}
${qa("Intern/MO", "Surgical cause?", "Aortic repair.")}
${qa("Specialist", "Post-aortic treatment?", "CSF drainage + MAP augmentation.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Zalewski NL et al. Spinal cord infarction criteria (2019) (recalled, not searched). <a href="https://pubmed.ncbi.nlm.nih.gov/30264153/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">ESVS. Descending thoracic aorta guidelines (recalled). <a href="https://esvs.org/" target="_blank" rel="noopener">ESVS</a></li>
<li id="ref-3">Practical Neurology. Spinal cord infarction review (recalled). <a href="https://pn.bmj.com/" target="_blank" rel="noopener">BMJ</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["All content", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "cordinfcalc"]], "qc")}
` }
]
});
