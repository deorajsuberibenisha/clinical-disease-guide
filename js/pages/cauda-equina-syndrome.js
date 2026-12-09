/* Cauda equina syndrome. NEW disease (batch N-86, 9 Dec 2026). Related: cord-compression-adult, lbp-adult.
   Sources read: Bhutan STG 2024 (no section). NEML 2025: dexamethasone. Merck Manual Professional, Cauda equina syndrome
   (Mar 2025: ≥ 2 of the 18 nerve roots below the conus compressed or damaged; bilateral leg weakness L3–S1, sensory loss often
   saddle area, bladder, bowel and pudendal dysfunction — retention, frequency, urinary or faecal incontinence, erectile
   dysfunction, loss of rectal tone, abnormal bulbocavernosus and anal wink reflexes; reduced tone and reflexes; commonest cause
   lumbar disc herniation; also spina bifida, infection, epidural abscess, tumour, trauma, stenosis (rarely), AVM, post-surgery;
   MRI immediately if available, CT myelography if not; immediate surgery (discectomy, laminectomy) for sphincter dysfunction or
   leg weakness; corticosteroids usually, systemic or epidural). Merck Spinal cord disorders index. Chan JJ & Oh JJ 2016 (image
   source case: epidural abscess causing cauda equina syndrome). */
registerPage({
id: "cauda-equina-syndrome",
title: "Cauda Equina Syndrome",
subtitle: "An emergency in which the bundle of nerves at the bottom of the spine is squashed — usually by a large slipped disc. Warning signs are numbness in the 'saddle' area (between the legs and around the back passage), new difficulty passing or holding urine or stool, sexual numbness, and weakness or sciatica in both legs. An MRI must be done immediately and the nerves decompressed by surgery; delay can leave permanent incontinence and paralysis.",
age: "Adults (any age)", specs: ["nsurg", "ortho", "emerg", "neuro"],
keywords: ["cauda equina syndrome", "CES", "saddle anaesthesia", "urinary retention back pain", "bilateral sciatica", "faecal incontinence back pain", "lumbar disc herniation emergency", "spinal emergency", "loss of anal tone"],
related: ["lbp-adult", "cord-compression-adult", "sci-rehab", "urinary-incontinence-adult", "spondylolisthesis"],
updated: "9 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Back pain plus saddle numbness, new urinary retention or incontinence, or weakness in both legs = cauda equina syndrome until an <b>immediate MRI</b> proves otherwise; it needs immediate surgical decompression (Merck).${r(1)}</p>
<div class="glance">
<div><h4>What</h4><p>≥ 2 lumbosacral roots compressed (Merck).</p></div>
<div><h4>Cause</h4><p>Commonest: lumbar disc herniation (Merck).</p></div>
<div><h4>Signs</h4><p>Saddle numbness, bladder/bowel, both legs (Merck).</p></div>
<div><h4>Exam</h4><p>Reduced anal tone and reflexes (Merck).</p></div>
<div><h4>Scan</h4><p>MRI now; CT myelogram if no MRI (Merck).</p></div>
<div><h4>Treat</h4><p>Immediate decompression (Merck).</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section. MRI is available at the national referral hospital (and some regional centres); spinal surgery is done there. A patient with back pain and urinary retention or saddle numbness at any BHU or district hospital needs same-day referral with a catheter in place — do not wait for "more" signs. Ask every back-pain patient about urine, stool and saddle sensation.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Feature", "Detail (Merck)"], [
["Definition", "≥ 2 of 18 nerve roots below conus compressed/damaged"],
["Causes", "Disc herniation (commonest), epidural abscess, tumour, trauma, stenosis (rarely), AVM, post-surgery, spina bifida"],
["Signs", "Lower motor neurone — reduced tone and reflexes"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Cauda equina syndrome", [F.s("Large central disc or mass"), F.a, F.e("Compresses lumbosacral roots"), F.a, F.e("Saddle numbness, sphincter failure, leg weakness"), F.a, F.b([["Early surgery", F.ok("Better recovery")], ["Delay", F.e("Permanent deficits")]])])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck", "This guide"], [
["Steroids", "Usually used, systemic or epidural", "Do not delay surgery for them"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Detail (Merck)"], [
["Legs", "Bilateral weakness L3–S1; sensory loss"],
["Saddle", "Sensory loss in saddle area"],
["Bladder", "Retention, frequency, incontinence"],
["Bowel", "Faecal incontinence; loss of rectal tone"],
["Sexual", "Erectile dysfunction"],
["Reflexes", "Abnormal bulbocavernosus and anal wink"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Simple sciatica", "One leg, normal bladder and saddle sensation"],
["Conus/cord compression", "Upper motor neurone signs (see cord compression)"],
["Spinal epidural abscess", "Fever, IV drug use, diabetes (Merck cause)"],
["Urinary retention from drugs/prostate", "No neuro signs"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Note (Merck)"], [
["MRI lumbosacral spine", "Immediately if available"],
["CT myelography", "If MRI unavailable"],
["Bladder scan / catheter volume", "Retention"],
["Blood count, CRP", "If infection possible"]])}
` },

{ id: "staging", title: "Cauda equina red-flag check", html: `
<p>Tick the findings in a patient with back pain or sciatica; the tool gives urgency (Merck).</p>
<div class="calc" data-calc="cescheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Immediate MRI</b>; CT myelography if MRI unavailable (Merck).${r(1)}</li>
<li><b>Immediate surgical decompression</b> (discectomy/laminectomy) for sphincter dysfunction or leg weakness (Merck).</li>
<li>Corticosteroids usually used (Merck) — e.g. ${dr("dexamethasone")} per neurosurgeon.</li>
<li>Catheterise retention; treat the cause (abscess → antibiotics + drainage).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use", "Notes"], [
[dr("dexamethasone"), "Corticosteroid (Merck: usually)", "Dose not in source; neurosurgeon"],
["Analgesia", "Pain", ""]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["After spinal surgery", "Possible cause (Merck)"],
["Fever / immunosuppression", "Epidural abscess (Merck)"],
["Known cancer", "Metastatic compression"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["40-year-old, sciatica both legs, can't pass urine", "Catheter, emergency MRI, neurosurgery"],
["Back pain + numb 'saddle' but bladder still working", "Still emergency MRI — incomplete CES"],
["Fever, back pain, leg weakness in diabetic", "Epidural abscess — MRI, antibiotics, surgery"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Permanent incontinence", "If decompression delayed"],
["Sexual dysfunction", "Merck"],
["Leg weakness, numbness", "Merck"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Neurosurgical, urology and rehabilitation follow-up; bladder and bowel programmes (see spinal cord injury rehabilitation).</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Cauda equina compression on MRI", src: "images/cauda-equina-mri.jpg", mod: "Sagittal MRI lumbar spine", ctx: "Epidural abscess with disc bulge", loc: "Lumbar spinal canal", find: "A posterior epidural collection and disc bulge narrow the thecal sac and compress the cauda equina", interp: "Any mass narrowing the lumbar canal with CES symptoms needs immediate decompression (Merck)", by: "Jing Jing Chan and Jen Jen Oh", page: "https://commons.wikimedia.org/wiki/File:MRI_of_the_lumbar_spine_with_abscess_in_the_posterior_epidural_space,_causing_cauda_equina_syndrome.jpg", lic: "CC BY 4.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Back pain or sciatica", [F.d("Saddle numbness, bladder/bowel change, bilateral leg signs?"), F.a, F.b([["Yes", F.e("Immediate MRI → surgery")], ["No", F.ok("Usual back-pain care; safety-net advice")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Not asking about bladder and saddle", "Missed early CES", "Ask every time"],
["Waiting for complete retention", "Worse outcome", "Act on early signs"],
["No safety-net advice", "Late return", "Tell patients the warning signs"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest cause?", "Lumbar disc herniation (Merck).")}
${qa("Intern/MO", "Imaging if no MRI?", "CT myelography (Merck).")}
${qa("Specialist", "Reflexes tested?", "Bulbocavernosus and anal wink (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Cauda equina syndrome. Mar 2025. <a href="https://www.merckmanuals.com/professional/neurologic-disorders/spinal-cord-disorders/cauda-equina-syndrome" target="_blank" rel="noopener">merckmanuals.com</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section"],
["Merck", "<span class='pass'>Read directly</span>", "Mar 2025"],
["Second source", "<span class='unv'>1 source</span>", "NHS page 404"],
["Calculator", "<span class='pass'>Tested</span>", "cescheck"]], "qc")}` }
]
});
