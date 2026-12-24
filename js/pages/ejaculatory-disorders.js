/* Delayed, absent and retrograde ejaculation — NEW (batch N-295, 22 Dec 2026). Related: premature-ejaculation, male-infertility, ed-adult, diabetic-neuropathy, bph-adult, prostatitis, spinal-injury-adult, sci-rehab, infertility-adult, haematospermia. Sources: no search run this batch — recalled from EAU Guidelines on Sexual and Reproductive Health (2023: delayed ejaculation, anejaculation, retrograde ejaculation), AUA/SMSNA disorders of ejaculation guideline (2020 premature; others), ISSM definitions, BPH surgery outcome literature (retrograde ejaculation rates), marked. Calculator: ejaccalc. */
registerPage({
id: "ejaculatory-disorders",
title: "Delayed, absent and retrograde ejaculation",
subtitle: "Ejaculatory dysfunction other than premature ejaculation, which has its own chapter (recalled; EAU Sexual and Reproductive Health guideline 2023, AUA). Delayed ejaculation or anorgasmia: marked delay, infrequency or absence of ejaculation despite adequate stimulation; Anejaculation: no emission at all; Retrograde ejaculation: semen passes back into the bladder because the bladder neck fails to close, giving \"dry orgasm\" and cloudy post-orgasm urine; Painful ejaculation; Haematospermia (separate chapter); Causes: Drugs: SSRIs and SNRIs (the most common), antipsychotics, alpha-blockers (tamsulosin, silodosin, which cause anejaculation or retrograde ejaculation), opioids, 5-ARIs; Surgery: TURP and BPH procedures (retrograde ejaculation in up to 65–75%), retroperitoneal lymph node dissection, pelvic and rectal surgery; Neurological: diabetic autonomic neuropathy, spinal cord injury, multiple sclerosis; Endocrine: hypogonadism, hypothyroidism; Psychological and relationship factors; ageing; Assessment: sexual and medication history; examination; testosterone, TSH and glucose. Post-orgasm urinalysis showing sperm (more than 10–15 per high-power field) confirms retrograde ejaculation. Management: Address the cause: switch or reduce the SSRI (consider bupropion or mirtazapine); change the alpha-blocker (alfuzosin has a lower risk) or use a drug holiday; Sex therapy and psychosexual counselling; Retrograde ejaculation: sympathomimetics (pseudoephedrine, imipramine, midodrine) to close the bladder neck (off-label). For fertility: sperm retrieval from alkalinised post-orgasm urine for IUI or ICSI; Anejaculation in spinal cord injury: penile vibratory stimulation, electroejaculation, surgical sperm retrieval; Hypogonadism: testosterone, unless fertility is desired; Counsel about retrograde ejaculation before BPH surgery; ejaculation-preserving techniques are available;",
age: "Adult men", specs: ["uro","psych"],
keywords: ["delayed ejaculation","anejaculation","retrograde ejaculation dry orgasm","anorgasmia men","SSRI sexual dysfunction ejaculation","tamsulosin silodosin anejaculation","TURP retrograde ejaculation","diabetic autonomic neuropathy ejaculation","post-orgasm urinalysis sperm","pseudoephedrine imipramine retrograde","penile vibratory stimulation spinal cord injury","sperm retrieval urine IUI ICSI"],
related: ["premature-ejaculation","male-infertility","ed-adult","diabetic-neuropathy","bph-adult","prostatitis","spinal-injury-adult","sci-rehab","infertility-adult","haematospermia"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A man with very delayed, absent or "dry" ejaculation needs a drug review (SSRIs, alpha-blockers, antipsychotics), surgical history (TURP, RPLND), and screening for diabetes, neuropathy and hypogonadism; confirm retrograde ejaculation with post-orgasm urine sperm, change offending drugs, offer psychosexual therapy, and use sympathomimetics or sperm retrieval when fertility is the goal.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Commonest</h4><p>SSRIs.</p></div>
<div><h4>Dry orgasm</h4><p>Retrograde.</p></div>
<div><h4>Test</h4><p>Post-orgasm urine.</p></div>
<div><h4>Surgery</h4><p>TURP.</p></div>
<div><h4>Fertility</h4><p>Urine sperm retrieval.</p></div>
<div><h4>SCI</h4><p>Vibratory stimulation.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, men may be reluctant to raise sexual symptoms — ask routinely when starting SSRIs or tamsulosin, and counsel about retrograde ejaculation before prostate surgery; fertility services are limited, so refer early ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Under-reported, often drug-related ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Emission (sympathetic T10–L2), bladder neck closure, expulsion (somatic S2–4).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Pharmacotherapy evidence weak.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Delay, absence, dry orgasm, cloudy urine, infertility.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Hypogonadism, ejaculatory duct obstruction, low-volume ejaculate.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Post-orgasm urinalysis, testosterone, TSH, glucose/HbA1c, semen analysis if fertility.</li></ul>
` },

{ id: "staging", title: "Ejaculatory disorder tool", html: `
<p>Tick features: the tool suggests cause and management.</p>
<div class="calc" data-calc="ejaccalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Drug change, therapy, sympathomimetics, sperm retrieval.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("tamsulosin")} (cause); pseudoephedrine; imipramine; midodrine; bupropion.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Spinal cord injury: vibratory stimulation, autonomic dysreflexia risk.</li><li>Diabetes: progressive neuropathy.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Dry orgasm after TURP, wants children", "Urine sperm retrieval, ICSI"],["Delayed ejaculation on sertraline", "Switch (bupropion/mirtazapine) or dose reduction"],["Anejaculation on silodosin", "Switch to alfuzosin"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Infertility, relationship distress.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review after drug change.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Absent/delayed ejaculation", [F.s("Drug + surgical history"), F.a, F.d("Sperm in post-orgasm urine?"), F.b([["Yes", F.e("Retrograde: sympathomimetic / retrieval")], ["No", F.e("Anejaculation/delayed: drug, neuro, endocrine, psych")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not asking about SSRIs", "Missed cause", "Drug history"],["No pre-TURP counselling", "Distress", "Counsel"],["Ignoring fertility goals", "Wrong plan", "Ask"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Test for retrograde ejaculation?", "Post-orgasm urinalysis for sperm.")}
${qa("Intern/MO", "Commonest drug cause?", "SSRIs.")}
${qa("Specialist", "Drug to close bladder neck?", "Pseudoephedrine/imipramine.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">EAU. Sexual and Reproductive Health guideline (recalled, not searched). <a href="https://uroweb.org/" target="_blank" rel="noopener">EAU</a></li>
<li id="ref-2">AUA/SMSNA. Disorders of ejaculation (recalled). <a href="https://www.auanet.org/" target="_blank" rel="noopener">AUA</a></li>
<li id="ref-3">ISSM definitions (recalled). <a href="https://www.issm.info/" target="_blank" rel="noopener">ISSM</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["All content", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "ejaccalc"]], "qc")}
` }
]
});
