/* Newborn hearing screening — NEW (batch N-150, 22 Dec 2026, session fac334e4). Sources (search summaries): JCIH 2019 Position Statement (1-3-6 benchmarks; programmes meeting them should aim for 1-2-3; risk-factor table — family history, NICU > 5 days, hyperbilirubinaemia with exchange, aminoglycosides > 5 days, asphyxia/HIE, ECMO, in-utero infections incl. CMV, syndromes, culture-positive meningitis; recommended diagnostic follow-up by 3–9 months; parental concern always prompts evaluation); StatPearls hearing assessment in children (1 diagnosis per 811 babies screened without risk factors); ASHA practice portal (screen by 1 month, diagnosis by 3 months, aids within 1 month of confirmation). Bhutan IMNCI 2024: hearing assessment after meningitis and cleft repair. Marked: Bhutan screening availability (local adaptation). */
registerPage({
id: "newborn-hearing-screening",
title: "Newborn and Infant Hearing Screening",
subtitle: "About 1 in 800 babies without risk factors has permanent hearing loss, and they look and behave normally. Screen every baby by 1 month, confirm by 3 months, and start help by 6 months so speech and language can develop.",
age: "Newborns and infants", specs: ["neo","paeds","ent"],
keywords: ["newborn hearing screening","infant hearing loss","OAE","otoacoustic emissions","AABR","automated ABR","1-3-6","congenital hearing loss","deaf baby","hearing risk factors","CMV hearing loss"],
related: ["hearing-loss","speech-language-delay","cytomegalovirus","neojaundice-child","meningitis-child","newborn-examination"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead"><b>1-3-6</b>: screen by 1 month, diagnose by 3 months, intervene by 6 months (aim for 1-2-3 where possible).${r(1,2)} Universal screening finds about 1 permanent loss per 811 babies without risk factors.${r(3)} Babies with risk factors need follow-up even if they pass.${r(1)}</p>
<div class="glance">
<div><h4>Screen</h4><p>OAE or AABR by 1 month.</p></div>
<div><h4>NICU baby</h4><p>AABR (finds neural loss).</p></div>
<div><h4>Refer</h4><p>Diagnostic ABR by 3 months.</p></div>
<div><h4>Help</h4><p>Aids/early intervention by 6 months.</p></div>
<div><h4>Risk factors</h4><p>Re-test by 9 months.</p></div>
<div><h4>Parent worried</h4><p>Always test.</p></div>
</div>
${box("bt", "Bhutan note", `<p>IMNCI 2024 asks for hearing assessment one month after meningitis and follow-up after cleft repair.${r(4)} Audiology is at JDWNRH and regional referral hospitals; where universal screening is not yet in place, screen all babies with risk factors and act on any parental concern ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Methods", html: `
${tbl(["Test", "Notes"], [["OAE (otoacoustic emissions)", "Quick, cheap; misses auditory neuropathy; affected by debris in first day"],["AABR (automated ABR)", "Preferred for NICU babies; detects neural loss"],["Diagnostic ABR", "Confirms type and degree"],["Behavioural (VRA)", "From ~6–9 months"]])}
<p>${r(1)} ${LB.exp()}</p>
` },

{ id: "patho", title: "Why early", html: `
<p>Hearing in the first months shapes language pathways; late detection leads to speech, learning and social difficulties ${LB.exp()}.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
${tbl(["Topic", "Position", "This guide"], [["Timeline", "1-3-6 standard; 1-2-3 if achievable (JCIH)", "1-3-6 minimum"],["NICU screen", "AABR (JCIH)", "AABR where available"]])}
` },

{ id: "presentation", title: "Risk factors (screen and follow up)", html: `
<ul><li>Family history of childhood hearing loss.</li><li>NICU stay > 5 days; aminoglycosides > 5 days; exchange transfusion for jaundice.</li><li>Asphyxia/HIE; ECMO.</li><li>In-utero infections (CMV, rubella, syphilis, toxoplasmosis); bacterial/viral meningitis.</li><li>Craniofacial anomalies, syndromes; parental concern.${r(1)}</li></ul>
` },

{ id: "ddx", title: "Causes of failed screen", html: `
${tbl(["Cause", "Clue"], [["Debris/fluid in ear", "Repeat before discharge or at 2 weeks"],["Permanent sensorineural loss", "Repeat fail → diagnostic ABR"],["Auditory neuropathy", "OAE pass, AABR fail"],["Middle-ear effusion (cleft)", "Tympanometry"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "When"], [["Repeat screen", "First fail"],["Diagnostic ABR", "Second fail, by 3 months"],["CMV PCR (urine/saliva) within 3 weeks", "Failed screen " + LB.exp()],["Genetics, imaging", "Confirmed loss"]])}
` },

{ id: "staging", title: "Hearing screen tool", html: `
<p>Enter age and screen results and tick risk factors: the tool gives the next step and timing.</p>
<div class="calc" data-calc="hearscreen"></div>
` },

{ id: "manage", title: "Management", html: `
<ol><li>Screen all babies before discharge or by 1 month.${r(2)}</li><li>Refer for diagnostic audiology by 3 months after a failed rescreen.${r(2)}</li><li>Hearing aids within 1 month of confirmation; early intervention and family support by 6 months.${r(5)}</li><li>Risk-factor babies who pass: diagnostic follow-up by 9 months (earlier for CMV, meningitis, ECMO).${r(1)}</li></ol>
` },

{ id: "drugs", title: "Drugs", html: `
<p>None for screening. Valganciclovir for symptomatic congenital CMV is a specialist decision ${LB.exp()}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<p>Preterm/NICU: AABR before discharge. Cleft palate: middle-ear effusions common (IMNCI).${r(4)}</p>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [["Home-born baby seen at 3 weeks, never screened", "Screen now"],["Passed screen, NICU 10 days on gentamicin", "Follow-up audiology by 9 months"],["Mother says baby doesn't startle at 4 months", "Diagnostic audiology now"]])}
` },

{ id: "complications", title: "If missed", html: `
<p>Delayed speech and language, learning problems ${LB.exp()}.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Check hearing milestones at each visit (startles, turns to sounds, babbling) ${LB.exp()}.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Hearing screen", [F.s("OAE/AABR by 1 month"), F.a, F.b([["Pass", F.e("Risk factors? follow-up by 9 mo")], ["Fail ×2", F.e("Diagnostic ABR by 3 mo → help by 6 mo")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["'Passed at birth' so ignore concern", "Progressive loss missed", "Test on concern"],["OAE only in NICU", "Missed neuropathy", "AABR"],["Waiting to 'see if speech comes'", "Lost window", "Refer early"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "1-3-6 means?", "Screen 1 month, diagnose 3 months, intervene 6 months.")}
${qa("Intern/MO", "Preferred NICU screen?", "AABR.")}
${qa("Specialist", "Passed but risk factors?", "Diagnostic follow-up by 9 months.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Joint Committee on Infant Hearing. Year 2019 Position Statement (and Table 1 risk factors) — summaries.</li>
<li id="ref-2">ASHA Practice Portal: Newborn hearing screening — summary.</li>
<li id="ref-3">StatPearls: Hearing loss assessment in children — summary.</li>
<li id="ref-4">Ministry of Health Bhutan. Hospital-based IMNCI, 2024.</li>
<li id="ref-5">JCIH 2019 / EHDI benchmarks via ASHA — summary.</li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Sources", "<span class='warn'>Search summaries</span>", "JCIH, ASHA"],["Bhutan IMNCI", "<span class='pass'>Read</span>", "Meningitis/cleft follow-up"],["CMV testing, local availability", "<span class='warn'>Expert/local</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "hearscreen"]], "qc")}
` }
]
});
