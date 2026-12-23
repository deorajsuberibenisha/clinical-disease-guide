/* Neurogenic bladder (neurogenic lower urinary tract dysfunction) — NEW (batch N-203, 22 Dec 2026). Related: sci-rehab, neural-tube-defects, ms-adult, uti-adult, uti-child, urinary-incontinence-adult, ckd-adult, cord-compression-adult, parkinsons-adult, vesicoureteric-reflux. Sources (search summaries): EAU Guidelines on Neuro-Urology (uroweb introduction and guideline chapters; EAU Pocket on Neuro-Urology 2023; Erasmus repub 121636; British Library record; Heidelberg record): treatment aims — protect upper urinary tract first, then continence; antimuscarinics first-line for neurogenic detrusor overactivity; alpha-blockers lower outlet resistance; intermittent catheterisation recommended where possible; renal damage risk lower in slowly progressive non-traumatic disease than SCI/spina bifida. Review (PMC6466920): IC gold standard for community adults. EAU/ESPU paediatric: upper tract preserved up to 90% with conservative treatment incl. CIC. NICE CG148 urinary incontinence in neurological disease (assessment and recommendations; research recommendations). 40 cmH2O threshold, urodynamics, botulinum toxin, augmentation, avoid long-term urethral catheter, asymptomatic bacteriuria, autonomic dysreflexia recalled, marked. Calculator: nlutdcalc. */
registerPage({
id: "neurogenic-bladder",
title: "Neurogenic bladder (neurogenic lower urinary tract dysfunction)",
subtitle: "Neurogenic lower urinary tract dysfunction (NLUTD) follows neurological disease: spinal cord injury, spina bifida, multiple sclerosis, stroke, Parkinson's, diabetes, cauda equina or pelvic surgery. Suprasacral cord lesions cause detrusor overactivity with detrusor-sphincter dyssynergia, giving high bladder pressures. Sacral or peripheral lesions cause an underactive, large, poorly emptying bladder. The overriding goal is to protect the upper urinary tract (kidneys), then continence, quality of life and infection control. Assess with bladder diary, post-void residual, renal ultrasound, creatinine and urodynamics (sustained detrusor pressure > 40 cmH2O and poor compliance threaten the kidneys). Clean intermittent catheterisation (CIC) is the preferred emptying method (EAU). Antimuscarinics (or mirabegron) treat detrusor overactivity, and alpha-blockers reduce outlet resistance. Intradetrusor botulinum toxin and augmentation are for refractory cases. Avoid long-term indwelling urethral catheters where possible. Treat only symptomatic bacteriuria.",
age: "Children (spina bifida) and adults", specs: ["uro","neuro","rehab","paeds"],
keywords: ["neurogenic bladder","neurogenic lower urinary tract dysfunction","detrusor sphincter dyssynergia","clean intermittent catheterisation","spina bifida bladder","spinal cord injury bladder","urodynamics","detrusor pressure 40","antimuscarinic","botulinum toxin bladder","upper tract protection","multiple sclerosis bladder"],
related: ["sci-rehab","neural-tube-defects","ms-adult","uti-adult","uti-child","urinary-incontinence-adult","ckd-adult","cord-compression-adult","parkinsons-adult","vesicoureteric-reflux"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Protect the upper urinary tract first;${r(1)} intermittent catheterisation where possible; antimuscarinics first-line for detrusor overactivity;${r(1,2)} conservative care preserves kidneys in up to 90% of children.${r(3)}</p>
<div class="glance">
<div><h4>Goal</h4><p>Kidneys safe.</p></div>
<div><h4>Test</h4><p>Urodynamics.</p></div>
<div><h4>Danger</h4><p>Pdet &gt; 40.</p></div>
<div><h4>Empty</h4><p>CIC.</p></div>
<div><h4>Drug</h4><p>Antimuscarinic.</p></div>
<div><h4>Refractory</h4><p>Botox.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Children with spina bifida and adults with spinal cord injury (falls, road accidents) need CIC training for families; catheters are supplied through hospitals ${LB.loc()}. Urodynamics is limited — use renal ultrasound, residual volume and creatinine for surveillance; refer to JDWNRH urology ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Renal failure was historically the leading cause of death in SCI; now reduced by bladder management ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Suprapontine: overactivity, coordinated sphincter. Suprasacral spinal: overactivity + DSD (high pressure). Sacral/infrasacral: areflexia, retention, overflow.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Antimuscarinic choice (cognitive burden); surveillance frequency.${r(1,4)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Urgency, frequency, incontinence, retention, recurrent UTI, stones, autonomic dysreflexia (SCI ≥ T6).</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>BPH, stress incontinence, UTI, constipation, drug-induced retention.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Bladder diary, PVR, urinalysis, creatinine, renal/bladder ultrasound.</li><li>Urodynamics (videourodynamics) for pressure, compliance, DSD, reflux.</li></ul>
` },

{ id: "staging", title: "NLUTD tool", html: `
<p>Enter findings: the tool flags upper-tract risk and treatment.</p>
<div class="calc" data-calc="nlutdcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>CIC 4–6 times daily (volumes &lt; 400–500 mL).${r(1,2)}</li><li>Antimuscarinic (oxybutynin, solifenacin) or mirabegron for overactivity.${r(1)}</li><li>Alpha-blocker for outlet resistance.</li><li>Intradetrusor botulinum toxin; augmentation cystoplasty; Mitrofanoff if CIC difficult.</li><li>Bowel management; treat symptomatic UTI only.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("tamsulosin")}; ${dr("nitrofurantoin")}; oxybutynin, solifenacin, mirabegron, onabotulinumtoxinA (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Spina bifida infants: start CIC early if high-pressure bladder.</li><li>SCI: autonomic dysreflexia — empty bladder, sit up.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["SCI, headache, BP 200/110", "Autonomic dysreflexia — empty bladder, sit up"],["Hydronephrosis in spina bifida child", "CIC + antimuscarinic; urodynamics"],["Bacteriuria without symptoms on CIC", "No antibiotics"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Renal failure, VUR, UTI, stones, incontinence, urethral trauma.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Annual renal US/creatinine; urodynamics as indicated.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Neurological disease + bladder symptoms", [F.s("PVR, US, creatinine, urodynamics"), F.a, F.d("High pressure / retention?"), F.b([["Yes", F.e("CIC + antimuscarinic")], ["Low pressure", F.e("Timed voiding, containment")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Long-term urethral catheter", "Infection, erosion", "CIC"],["Treating asymptomatic bacteriuria", "Resistance", "Symptoms only"],["No upper tract surveillance", "Silent renal damage", "Annual US"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Preferred emptying method?", "Clean intermittent catheterisation.")}
${qa("Intern/MO", "Main goal?", "Protect the upper urinary tract.")}
${qa("Specialist", "Dangerous storage pressure?", "Detrusor pressure &gt; 40 cmH₂O.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">EAU Guidelines on Neuro-Urology (via search summary). <a href="https://uroweb.org/guidelines/neuro-urology/chapter/introduction" target="_blank" rel="noopener">EAU</a></li>
<li id="ref-2">EAU Pocket on Neuro-Urology 2023 (via search summary). <a href="https://d56bochluxqnz.cloudfront.net/documents/pocket-guidelines/EAU-Pocket-on-Neuro-Urology-2023.pdf" target="_blank" rel="noopener">EAU</a></li>
<li id="ref-3">Neurogenic bladder management review (PMC6466920) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6466920" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-4">NICE CG148 (via search summary). <a href="https://www.nice.org.uk/guidance/CG148/chapter/recommendations" target="_blank" rel="noopener">NICE</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Upper tract priority, IC, antimuscarinics, paediatric preservation", "<span class='warn'>Search summary</span>", "EAU/NICE"],["40 cmH₂O, botox, surveillance", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "nlutdcalc"]], "qc")}
` }
]
});
