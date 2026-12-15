/* Medical certificates for work and sick leave (fitness for work) — NEW (batch N-116, 15 Dec 2026).
   Related: occupational-health, depression-adult, low-back-pain, assault-medicolegal, death-certification.
   Sources read: UK Department for Work and Pensions, Getting the most out of the fit note: guidance for healthcare professionals (being in or
   returning to work is an important health outcome; issue only if the condition affects fitness for work; 'not fit' or 'may be fit' with
   phased return, altered hours, amended duties, workplace adaptations; describe functional effects; shorter durations where appropriate;
   consider health risks of long-term worklessness; people need not be 100% fit to do some work). Bhutan: RCSC / labour rules on sick leave
   and medical boards not read — marked local. No image used. */
registerPage({
id: "medical-certification",
title: "Medical certificates and fitness for work",
subtitle: "Writing a sick-leave or fitness certificate is a clinical act: certify only what you have assessed, give the shortest realistic period, and say what the person can do as well as what they cannot. Work is usually good for health, and a 'may be fit with changes' note helps many people return sooner.",
age: "Working adults", specs: ["medicine"],
keywords: ["medical certificate", "sick leave certificate", "fit note", "fitness for work", "sickness certificate", "return to work", "phased return", "medical board", "leave certificate", "unfit for duty"],
related: ["occupational-health", "depression-adult", "lbp-adult", "assault-medicolegal", "death-certification"],
updated: "15 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Issue a certificate only if the condition affects fitness for work (DWP).${r(1)} Options: <b>not fit</b>, or <b>may be fit</b> with phased return, altered hours, amended duties or workplace adaptations (DWP). Being in work is an important health outcome; use shorter periods and review (DWP).${r(1)}</p>
<div class="glance">
<div><h4>Assess</h4><p>Function.</p></div>
<div><h4>Options</h4><p>Not / may be fit.</p></div>
<div><h4>Short</h4><p>Then review.</p></div>
<div><h4>Honest</h4><p>No backdating.</p></div>
<div><h4>Private</h4><p>Consent.</p></div>
<div><h4>Long</h4><p>Medical board.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Certificates are issued on the facility's official form with the doctor's BMHC registration, signature, stamp and dates ${LB.loc()}. Civil servants' long sick leave is approved through a medical board under RCSC rules — check current BCSR ${LB.loc()}. Requests for certificates without illness, or backdating, are common pressures ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Types of certificate", html: `
${tbl(["Type", "Point"], [
["Sick leave", "Dates, functional effects"],
["Fitness (job, driving, study abroad)", "Examine against job demands " + LB.exp()],
["Return to work", "Adjustments"],
["Medico-legal / injury", "See assault-medicolegal"]])}
` },

{ id: "patho", title: "Why it matters", html: `<p>Long absence worsens health; people do not need to be 100% fit to do some work (DWP) ${r(1)}.</p>` },

{ id: "conflicts", title: "Where practice differs", html: `
${tbl(["Point", "Option A", "Option B", "This guide"], [
["Diagnosis on certificate", "Exact", "General", "As specific as consent allows " + LB.exp()]])}
` },

{ id: "presentation", title: "Assessment", html: `<ul><li>Condition, job demands, functional limits, expected recovery, adjustments possible (DWP).</li></ul>` },

{ id: "ddx", title: "Difficult requests", html: `
${tbl(["Request", "Response"], [
["Backdate / not examined", "Certify only what you assessed " + LB.exp()],
["Work conflict, not illness", "Not a medical issue — management (DWP case study)"],
["Repeated long certificates", "Review; rehabilitation plan"]])}
` },

{ id: "invest", title: "What to record", html: `<ul><li>Date seen, findings, diagnosis (with consent), period, advice, review date ${LB.exp()}.</li></ul>` },

{ id: "staging", title: "Fit note tool", html: `
<p>Choose your assessment and tick adjustments: the tool suggests the wording (DWP).</p>
<div class="calc" data-calc="fitnote"></div>
` },

{ id: "manage", title: "How to write it", html: `
<ul>
<li>State 'not fit' or 'may be fit' and the period (DWP).</li>
<li>Describe functional effects (e.g. 'cannot lift &gt; 5 kg') (DWP).</li>
<li>Suggest adjustments (DWP).</li>
<li>Sign, stamp, registration number ${LB.loc()}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines and work", html: `<p>Sedating drugs (opioids, ${dr("amitriptyline")}, antihistamines) may affect driving and machinery — mention ${LB.exp()}.</p>` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Pregnancy", "Adjust duties " + LB.exp()],
["Mental illness", "Graded return (DWP case study)"],
["Drivers", "Post-op driving restrictions (DWP case study)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Driver after hernia repair", "'May be fit' — non-driving duties"],
["Back pain, wants 1 month", "Short period, review, activity"],
["Asks for leave to attend wedding", "Decline politely"]])}
` },

{ id: "complications", title: "Risks", html: `<p>False certificates: professional misconduct; long absence: deconditioning ${LB.exp()}.</p>` },

{ id: "followup", title: "Follow-up", html: `<p>Review before the period ends (DWP).</p>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Certificate request", [F.s("Condition affects work?"), F.a, F.b([["No", F.e("No certificate")], ["Yes", F.d("Can work with changes?")]]), F.a, F.b([["Yes", F.e("May be fit + adjustments")], ["No", F.e("Not fit, short period")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Long open-ended leave", "Deconditioning", "Short and review"],
["Diagnosis only, no function", "Employer cannot adjust", "Describe function"],
["Backdating", "Misconduct", "Dates seen"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Two fit note options?", "Not fit; may be fit (DWP).")}
${qa("Intern/MO", "Four adjustments?", "Phased return, altered hours, amended duties, workplace adaptations (DWP).")}
${qa("Specialist", "When is no certificate needed?", "When fitness for work is not impaired (DWP).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Department for Work and Pensions (UK). Getting the most out of the fit note: guidance for healthcare professionals. <a href="https://www.gov.uk/government/publications/fit-note-guidance-for-healthcare-professionals/getting-the-most-out-of-the-fit-note-guidance-for-healthcare-professionals" target="_blank" rel="noopener">gov.uk</a></li>
<li id="ref-2">Royal Civil Service Commission, Bhutan. Bhutan Civil Service Rules (leave; not read — local).</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["DWP fit note guidance", "<span class='pass'>Read directly</span>", "Principles"],
["Bhutan forms, BCSR, medical board", "<span class='warn'>Local, not verified</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "fitnote"]], "qc")}` }
]
});
