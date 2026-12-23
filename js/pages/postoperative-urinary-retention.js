/* Postoperative urinary retention (POUR) — NEW (batch N-285, 22 Dec 2026). Related: acute-urinary-retention, bph-adult, perioperative-care, spinal-anaesthesia, acute-postoperative-pain, urinary-catheter-care, postoperative-ileus, uti-adult, haemorrhoids-adult, delirium-adult. Sources: no search run for this topic this batch — content recalled from Baldini G, et al. Postoperative urinary retention (Anesthesiology 2009), ERAS Society guidance on urinary catheters, Darrah DM, et al. POUR (Anesthesiol Clin 2009), meta-analyses of tamsulosin prophylaxis (e.g. Ghuman A 2018), marked. Calculator: pourcalc. */
registerPage({
id: "postoperative-urinary-retention",
title: "Postoperative urinary retention (POUR)",
subtitle: "Inability to void after surgery despite a full bladder (often defined as bladder volume over 600 mL on ultrasound with inability to void). Incidence is about 5–70% depending on the definition and the surgery. Risk factors (recalled): age over 50, male sex, BPH or prior LUTS, anorectal surgery (haemorrhoidectomy), hernia repair, joint replacement, spinal or pelvic surgery, spinal or epidural anaesthesia (especially long-acting agents or intrathecal opioids), large IV fluid volumes (over 750 mL), long operations, opioids, anticholinergics, and pain. Consequences: bladder overdistension can cause detrusor injury and long-term voiding dysfunction, UTI, discomfort, agitation (delirium in older people) and delayed discharge. Prevention: identify risk; limit unnecessary fluids; use short-acting spinal agents in day surgery; give opioid-sparing analgesia; mobilise early; stop anticholinergics; ensure privacy and positioning to void; continue alpha-blockers; consider prophylactic tamsulosin in high-risk men (evidence mixed but supportive in some meta-analyses). Assessment: bladder scan before and after voiding (protocol: scan if no void within 6–8 hours after surgery or catheter removal; scan if symptomatic). Note that a palpable bladder is unreliable, especially in obesity or after abdominal surgery. Management (recalled; typical protocols): Bladder volume under 600 mL with no discomfort: encourage voiding (privacy, standing, running water, analgesia); rescan in 1–2 hours; Bladder volume 600 mL or more, or symptomatic: in–out (intermittent) catheterisation, which has lower UTI risk than an indwelling catheter in many settings. An indwelling catheter for very large volumes (over 1000 mL), repeated retention, or when monitoring is needed. Start tamsulosin in men; trial without catheter (TWOC) in 24–72 hours; Persistent retention after discharge: urology follow-up, with intermittent self-catheterisation if needed; Day-surgery discharge criteria: many units allow discharge without voiding for low-risk patients, with advice to return if unable to void within 8 hours;",
age: "Adults (older men highest risk)", specs: ["surg","uro","emerg"],
keywords: ["postoperative urinary retention","POUR bladder scan","spinal anaesthesia urinary retention","haemorrhoidectomy hernia repair retention","bladder volume 600 mL catheterisation","intermittent in-out catheter","tamsulosin prophylaxis POUR","trial without catheter TWOC","opioids anticholinergics retention","day surgery voiding discharge","bladder overdistension injury","older men BPH surgery"],
related: ["acute-urinary-retention","bph-adult","perioperative-care","spinal-anaesthesia","acute-postoperative-pain","urinary-catheter-care","postoperative-ileus","uti-adult","haemorrhoids-adult","delirium-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">After surgery (especially spinal anaesthesia, anorectal, hernia or joint surgery in older men), scan the bladder if no void in 6–8 h: under 600 mL without discomfort → encourage voiding and rescan; ≥ 600 mL or symptomatic → in–out catheterisation (indwelling if > 1000 mL or recurrent), tamsulosin in men and TWOC in 24–72 h; prevent with fluid restraint, opioid-sparing analgesia, early mobilisation and stopping anticholinergics.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Scan</h4><p>No void 6–8 h.</p></div>
<div><h4>Threshold</h4><p>600 mL.</p></div>
<div><h4>Catheter</h4><p>In–out first.</p></div>
<div><h4>Men</h4><p>Tamsulosin.</p></div>
<div><h4>TWOC</h4><p>24–72 h.</p></div>
<div><h4>Prevent</h4><p>Fluids, opioids.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Where bladder scanners are unavailable in Bhutanese district hospitals, use clinical assessment with in–out catheterisation and measure the drained volume; spinal anaesthesia for hernia repair is common, so check voiding before discharge ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common, preventable surgical complication ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Anaesthetic interruption of micturition reflex, sympathetic overactivity, overdistension.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Volume thresholds; tamsulosin prophylaxis.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Suprapubic discomfort, inability to void, dribbling, agitation.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Oliguria (AKI, hypovolaemia), blocked catheter, delirium.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Bladder scan; U&amp;E if prolonged.</li></ul>
` },

{ id: "staging", title: "POUR action tool", html: `
<p>Enter bladder volume and timing: the tool suggests action.</p>
<div class="calc" data-calc="pourcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Scan-guided catheterisation, alpha-blocker, TWOC.${r(1,2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("tamsulosin")}; opioid-sparing ${dr("paracetamol")}/${dr("ibuprofen")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Older adults: delirium.</li><li>Neurological disease: chronic retention.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["750 mL, uncomfortable, 6 h post hernia repair", "In–out catheter, tamsulosin, rescan"],["1200 mL after hip replacement", "Indwelling catheter, TWOC 48 h"],["Day-case, low risk, not voided", "Discharge with return advice per protocol"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Detrusor damage, UTI, delirium, delayed discharge.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Urology if TWOC fails.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("No void post-op", [F.s("Bladder scan"), F.a, F.d("≥ 600 mL or symptomatic?"), F.b([["Yes", F.e("In–out catheter ± tamsulosin")], ["No", F.e("Encourage voiding, rescan 1–2 h")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Relying on palpation", "Missed retention", "Scan"],["Leaving overdistension for hours", "Detrusor injury", "Time-based protocol"],["Large IV fluids in day cases", "Retention", "Restrain fluids"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Common threshold for catheterisation?", "600 mL.")}
${qa("Intern/MO", "Highest-risk surgery?", "Anorectal, hernia, joint replacement.")}
${qa("Specialist", "Drug for prophylaxis in men?", "Tamsulosin.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Baldini G, et al. Postoperative urinary retention (Anesthesiology 2009) (recalled, not searched). <a href="https://pubmed.ncbi.nlm.nih.gov/19339798/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">ERAS Society guidance (recalled). <a href="https://erassociety.org/" target="_blank" rel="noopener">ERAS</a></li>
<li id="ref-3">Tamsulosin prophylaxis meta-analysis (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["All content", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "pourcalc"]], "qc")}
` }
]
});
