/* Prostatitis — NEW (batch N-149, 22 Dec 2026, session fac334e4). Sources (search summaries): AAFP 2024 Acute and chronic prostatitis (NIH categories I–IV; I+II = 10%; III + IV = 90%; acute lacks flank pain, perineal/suprapubic pain and storage symptoms; fluoroquinolone first line, co-trimoxazole, doxycycline; 4 weeks for fluoroquinolone, 6 weeks for others; consider post-void residual); JAMA review 2025 PubMed 40788632 (acute: IV piperacillin-tazobactam, ceftriaxone or oral ciprofloxacin, 92–97% success over 2–4 weeks; chronic bacterial: ≥ 4 weeks levofloxacin/ciprofloxacin; CP/CPPS ≥ 3 months pain; NIH-CPSI 0–43); AAFP 2010 (2-glass test; 6 weeks for acute); AMBOSS (CPPS 90–95%). Bhutan STG: no section. Marked: prostate massage avoidance in acute (expert), CPPS treatments. */
registerPage({
id: "prostatitis",
title: "Prostatitis — Acute, Chronic Bacterial and Chronic Pelvic Pain",
subtitle: "Acute bacterial prostatitis is a febrile UTI in a man with perineal pain and a tender, boggy prostate — treat for weeks, not days. Most 'chronic prostatitis' is not infection at all but chronic pelvic pain syndrome, where repeated antibiotics do not help.",
age: "Men", specs: ["uro","id"],
keywords: ["prostatitis","acute bacterial prostatitis","chronic bacterial prostatitis","chronic pelvic pain syndrome","CPPS","prostate abscess","perineal pain","painful ejaculation","recurrent UTI men","NIH-CPSI"],
related: ["uti-adult","bph-adult","sti-adult","haematospermia","interstitial-cystitis","ed-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">NIH categories: I acute bacterial, II chronic bacterial, III chronic pelvic pain syndrome (CPPS), IV asymptomatic. Categories I and II are only about 10%; CPPS is most common.${r(1)} Acute: fever, perineal/suprapubic pain, storage symptoms, tender prostate — <b>ciprofloxacin 2–4 weeks</b> (or IV ceftriaxone if ill).${r(2)}</p>
<div class="glance">
<div><h4>Acute</h4><p>Fever, perineal pain, tender prostate.</p></div>
<div><h4>Treat</h4><p>Ciprofloxacin 2–4 weeks.</p></div>
<div><h4>Retention</h4><p>Check residual.</p></div>
<div><h4>Chronic bacterial</h4><p>Same organism recurs; ≥ 4 weeks.</p></div>
<div><h4>CPPS</h4><p>Pain ≥ 3 months, no bacteria.</p></div>
<div><h4>Young man</h4><p>Think STI too.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No STG section. Ciprofloxacin 500 mg tablets are on the NEML at district level; IV ceftriaxone at all hospitals ${LB.loc()}. Before prescribing a fluoroquinolone for weeks, exclude TB where there is cough or weight loss ${LB.exp()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "NIH categories", html: `
${tbl(["Category", "Features", "Treatment"], [["I Acute bacterial", "Febrile UTI, tender prostate", "Antibiotics 2–4 (–6) weeks"],["II Chronic bacterial", "Recurrent UTI same strain", "Fluoroquinolone ≥ 4 weeks"],["III CPPS (inflammatory/non-)", "Pelvic pain ≥ 3 months, no infection", "Multimodal, not repeated antibiotics"],["IV Asymptomatic", "Incidental inflammation", "None"]])}
<p>${r(1,2)}</p>
` },

{ id: "patho", title: "Mechanism", html: `
<p>Reflux of infected urine into prostatic ducts (E. coli and other Gram-negatives in up to 74% of chronic bacterial cases); CPPS involves pelvic floor, nerve and inflammatory mechanisms.${r(2)}</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
${tbl(["Topic", "Position", "This guide"], [["Acute duration", "2–4 weeks (JAMA 2025, AAFP 2024); 6 weeks (AAFP 2010)", "Ciprofloxacin 2–4 weeks; longer if slow response"],["Agents", "Fluoroquinolone first; co-trimoxazole, doxycycline 6 weeks", "As AAFP"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Acute: abrupt fever, chills, dysuria, frequency, perineal or suprapubic pain, poor stream or retention; no flank pain usually.${r(1)}</li><li>Chronic bacterial: recurrent UTIs, perineal/back pain.</li><li>CPPS: pelvic, perineal, testicular, penile or ejaculatory pain for ≥ 3 months with urinary symptoms.${r(2)}</li></ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [["Pyelonephritis", "Flank pain, CVA tenderness"],["Epididymo-orchitis", "Scrotal pain, swollen epididymis"],["Urethritis (STI)", "Discharge, young, sexually active"],["Prostate abscess", "Not improving, fluctuant prostate — imaging"],["BPH, stones, bladder cancer", "Chronic symptoms, haematuria"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Use"], [["Urine dipstick and culture", "All"],["Blood cultures", "Febrile, ill"],["Gentle DRE", "Tender, boggy (no vigorous massage in acute) " + LB.exp()],["Post-void residual", "Retention"],["STI NAAT", "Under 35 / risk"],["Transrectal US/CT", "Suspected abscess"],["2-glass test", "Chronic bacterial"]])}
` },

{ id: "staging", title: "Prostatitis tool", html: `
<p>Tick the features: the tool assigns the NIH category and a treatment plan.</p>
<div class="calc" data-calc="prostatitis"></div>
` },

{ id: "manage", title: "Management", html: `
<ol><li>Acute, well: ${dr("ciprofloxacin")} 500 mg twice daily for 2–4 weeks (co-trimoxazole or doxycycline for 6 weeks if needed).${r(1,2)}</li><li>Acute, septic or unable to take oral: IV ${dr("ceftriaxone")} or ${dr("piptazo")}, then oral to complete.${r(2)}</li><li>Retention: suprapubic catheter preferred over urethral ${LB.exp()}.</li><li>Abscess: drainage (urology).</li><li>Chronic bacterial: fluoroquinolone ≥ 4 weeks by culture.${r(2)}</li><li>CPPS: explain, alpha-blocker (${dr("tamsulosin")}) for urinary symptoms, analgesia, pelvic floor physiotherapy, psychological support; avoid repeated antibiotics.${r(1)}</li></ol>
` },

{ id: "drugs", title: "Drugs", html: `
${tbl(["Drug", "Dose", "Note"], [[dr("ciprofloxacin"), "500 mg BD 2–4 weeks", "Tendon, QT cautions"],[dr("cotrimoxazole"), "960 mg BD 6 weeks", "Alternative"],[dr("doxycycline"), "100 mg BD 6 weeks", "Alternative"],[dr("ceftriaxone"), "IV when ill", "Then oral"],[dr("tamsulosin"), "0.4 mg", "Voiding symptoms, CPPS"]])}
` },

{ id: "populations", title: "Special groups", html: `
<p>Young sexually active men: test and treat gonorrhoea/chlamydia (see sti-adult). Older men: BPH and cancer coexist (see bph-adult).</p>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [["55-year-old, fever 39 °C, perineal pain, retention", "Cultures, IV ceftriaxone, suprapubic catheter, then ciprofloxacin to complete 2–4 weeks"],["Still febrile at 72 h", "Imaging for prostate abscess"],["Third antibiotic course for 'prostatitis', cultures always negative", "CPPS — stop antibiotics, multimodal care"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Prostate abscess, sepsis, retention, chronic bacterial prostatitis.${r(2)}</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review at 1–2 weeks and end of treatment; urine culture if symptoms recur ${LB.exp()}.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Prostatitis", [F.s("Fever + perineal pain?"), F.a, F.b([["Yes", F.e("Acute: culture, ciprofloxacin 2–4 wk / IV if ill")], ["No, ≥ 3 mo pain", F.e("Cultures +: chronic bacterial; −: CPPS")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["5-day course for acute prostatitis", "Relapse, chronic infection", "2–4 weeks"],["Repeated antibiotics for CPPS", "Resistance, no benefit", "Culture first"],["Missing retention", "Kidney harm", "Check residual"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Four NIH categories?", "Acute bacterial, chronic bacterial, CPPS, asymptomatic.")}
${qa("Intern/MO", "Acute prostatitis duration?", "2–4 weeks of a fluoroquinolone.")}
${qa("Specialist", "Most common category?", "CPPS (about 90%).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Acute and chronic prostatitis. Am Fam Physician 2024;110(1):45–51 — summary.</li>
<li id="ref-2">Prostatitis: a review. JAMA 2025 (PubMed 40788632) — abstract.</li>
<li id="ref-3">Sharp VJ et al. Am Fam Physician 2010;82:397–406 — summary.</li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Sources", "<span class='warn'>Search summaries</span>", "AAFP, JAMA"],["Bhutan STG", "<span class='warn'>No section</span>", "—"],["DRE technique, catheter route", "<span class='warn'>Expert</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "prostatitis"]], "qc")}
` }
]
});
