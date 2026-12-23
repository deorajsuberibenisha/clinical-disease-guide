/* Acute urinary retention — NEW (batch N-218, 22 Dec 2026). Related: bph-adult, urinary-catheter-care, cauda-equina-syndrome, cord-compression-adult, prostatitis, urethral-stricture, constipation-adult, aki-adult, prostate-cancer-adult, haematuria-adult. Sources (search summaries): Cochrane CD006744 Alpha blockers before catheter removal for AUR in men (cochrane.org evidence summary; Cochrane Library pub3): alpha blockers increased successful voiding after catheter removal and reduced recurrent retention; nine trials, 1–3 days (up to 8 or 32 days); further surgery, cost-effectiveness, post-TWOC duration unknown; AUR reviews (PMC11214126; network meta-analysis PMC10318332 — optimal regimen not established; PMC1477606; EMJ 28/2/161.2); clinical pathway study PubMed 30418678 — catheter duration reduced 5.5 days, loss to follow-up 32% vs 76%; trial NCT05094947 intermittent catheterisation vs TWOC with alpha blockers. Causes, assessment, catheter technique, post-obstructive diuresis, PSA timing recalled, marked. Calculator: aurcalc. */
registerPage({
id: "acute-urinary-retention",
title: "Acute urinary retention",
subtitle: "Acute urinary retention (AUR) is a sudden, usually painful inability to pass urine with a palpable or percussible bladder. It is common in older men, mostly from BPH, often precipitated by constipation, anticholinergics, opioids, sympathomimetics (decongestants), alcohol, surgery or anaesthesia, immobility or UTI. Other causes: Urethral stricture, clot retention (haematuria), prostate cancer, prostatitis; Neurological: cauda equina syndrome, spinal cord compression, MS, diabetic neuropathy; In women (uncommon): pelvic mass, prolapse, postpartum or post-epidural, herpes, Fowler syndrome; In children: posterior urethral valves, constipation; Chronic retention is painless and high-volume, may present with overflow incontinence, and on a background of high pressure can cause obstructive AKI. Assessment: bladder scan (> 300–500 mL), abdominal and rectal examination, perineal sensation, anal tone and leg neurology (red flag: cauda equina). Check urinalysis, U&E and drugs. Do not check PSA acutely (it is raised by retention and catheterisation). Management: urgent urethral catheterisation (14–16 Fr Foley; suprapubic if urethral fails or is contraindicated, e.g. stricture or trauma) and record the residual volume. Rapid complete drainage is acceptable. Watch for post-obstructive diuresis (> 200 mL/h) and haematuria if chronic. Treat precipitants (stop offending drugs, treat constipation and UTI). Start an alpha-blocker (tamsulosin 400 µg) at catheterisation; this improves trial-without-catheter (TWOC) success (Cochrane). TWOC after 2–3 days. If it fails: long-term catheter or clean intermittent self-catheterisation, then urology for TURP or other surgery. Add a 5-alpha reductase inhibitor (finasteride) for large prostates. Chronic high-pressure retention with AKI needs admission, monitoring and urology.",
age: "Adults (mainly older men)", specs: ["uro","surg","emerg"],
keywords: ["acute urinary retention","urinary retention","cannot pass urine","bladder scan","catheterisation","trial without catheter","TWOC","tamsulosin retention","post-obstructive diuresis","chronic retention","clot retention","suprapubic catheter"],
related: ["bph-adult","urinary-catheter-care","cauda-equina-syndrome","cord-compression-adult","urethral-stricture","constipation-adult","aki-adult","prostate-cancer-adult","haematuria-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Catheterise, treat precipitants, start an alpha-blocker before TWOC (improves voiding, reduces recurrence — Cochrane);${r(1)} always check for cauda equina; watch for post-obstructive diuresis.</p>
<div class="glance">
<div><h4>Who</h4><p>Older men, BPH.</p></div>
<div><h4>Triggers</h4><p>Drugs, constipation.</p></div>
<div><h4>Exclude</h4><p>Cauda equina.</p></div>
<div><h4>Do</h4><p>Catheter.</p></div>
<div><h4>Start</h4><p>Tamsulosin.</p></div>
<div><h4>Then</h4><p>TWOC 2–3 days.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Urethral catheterisation can be done at all hospitals and many BHUs; if it fails, suprapubic catheterisation or referral is needed — do not force the catheter ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>About 1 in 10 men over 70 develop AUR within 5 years ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Increased outflow resistance, impaired detrusor, or neurological interruption.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Alpha-blocker regimen and duration.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Suprapubic pain, distended bladder, restlessness; painless in chronic.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Anuria from AKI (empty bladder), bladder perforation.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Bladder scan; urinalysis; U&E.</li><li>Neurological exam; MRI if cauda equina suspected.</li></ul>
` },

{ id: "staging", title: "Retention tool", html: `
<p>Enter values: the tool flags chronic retention and risks.</p>
<div class="calc" data-calc="aurcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Catheterise; record residual.</li><li>Tamsulosin then TWOC.${r(1)}</li><li>Treat precipitants.</li><li>Urology if TWOC fails.${r(3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("tamsulosin")}; ${dr("finasteride")}; ${dr("lignocaine_gel")}; ${dr("lactulose")}; ${dr("senna")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Women: look for pelvic mass, neurological cause.</li><li>Postpartum: check bladder after delivery/epidural.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Retention + saddle anaesthesia", "Emergency MRI — cauda equina"],["Residual 1.8 L, creatinine 400", "Admit, monitor diuresis"],["Failed urethral catheter", "Suprapubic / urology"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Post-obstructive diuresis, haematuria, UTI, AKI, false passage.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Urology; PSA after 6 weeks if indicated.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Unable to void", [F.s("Bladder scan, neuro exam"), F.a, F.d("Neuro red flags?"), F.b([["Yes", F.e("Emergency MRI")], ["No", F.e("Catheter, tamsulosin, TWOC")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["No neuro exam", "Missed cauda equina", "Examine"],["PSA during retention", "False elevation", "Wait 6 weeks"],["Forcing catheter", "False passage", "Suprapubic"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest cause in men?", "BPH.")}
${qa("Intern/MO", "Drug before TWOC?", "Tamsulosin.")}
${qa("Specialist", "Post-obstructive diuresis threshold?", "&gt; 200 mL/h.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Cochrane CD006744. Alpha blockers before catheter removal for AUR (via search summary). <a href="https://www.cochrane.org/CD006744" target="_blank" rel="noopener">Cochrane</a></li>
<li id="ref-2">Alpha-blocker regimens for AUR network meta-analysis (PMC10318332) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10318332" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Clinical pathway for AUR (PubMed 30418678) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/30418678/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Alpha-blocker evidence, pathway data", "<span class='warn'>Search summary</span>", "Cochrane/studies"],["Causes, catheter care, diuresis", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "aurcalc"]], "qc")}
` }
]
});
