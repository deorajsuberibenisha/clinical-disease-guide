/* Hypoxic (ischaemic) hepatitis — NEW (batch N-349, 22 Dec 2026). Related: abnormal-lfts, hf-adult, acute-heart-failure, sepsis-adult, cardiogenic-shock, paracetamol-poisoning, acute-liver-failure-adult, aki-adult, portal-vein-thrombosis, chylous-ascites. Sources (search summaries): Hypoxic hepatitis reviews (PMC5075010, PMC6089478 — massive rapid rise from reduced O2 delivery; ~80% heart failure; septic shock, respiratory failure, cardiogenic shock; mortality > 50%; "shock liver" discouraged); ICU definition ≥ 10× ULN within 48 h (PMC7144769); pooled 28-day mortality 45.0% (PubMed 34846975); peak AST 5–10/10–20/> 20× ULN mortality 33.2/44.4/55.4%; predictors AST, LDH, INR, ammonia, jaundice. Time course, LDH ratio, exclusions, treatment recalled, marked. Calculator: hhcalc. */
registerPage({
id: "hypoxic-hepatitis",
title: "Hypoxic (ischaemic) hepatitis",
subtitle: "A massive, rapid, transient rise in aminotransferases (usually 10 or more times the upper limit) from reduced hepatic oxygen delivery in heart failure, cardiogenic or septic shock, or respiratory failure; \"shock liver\" is discouraged because shock is not always present (via search summary). Via search summary: About 80% have heart failure; 28-day mortality about 45% (over 50% in some series); Mortality rises with peak AST: 33% at 5–10×, 44% at 10–20×, 55% above 20× ULN; Other poor markers: LDH, INR, ammonia, jaundice; Recalled: ALT/AST peak within 1–3 days and fall by about 50% in 72 hours; Very high LDH (ALT/LDH ratio under 1.5); Exclude paracetamol toxicity and viral or drug causes; Treatment is the underlying cause: restore perfusion and oxygenation;",
age: "Adults, usually critically ill or with heart failure", specs: ["medicine","cardio","gi"],
keywords: ["hypoxic hepatitis","ischaemic hepatitis","shock liver","aminotransferases very high","cardiogenic shock liver","heart failure liver injury","LDH ratio","paracetamol differential","ICU liver injury","transaminase peak fall","congestive hepatopathy","mortality hypoxic hepatitis"],
related: ["abnormal-lfts","hf-adult","acute-heart-failure","sepsis-adult","cardiogenic-shock","paracetamol-poisoning","acute-liver-failure-adult","aki-adult","portal-vein-thrombosis","chylous-ascites"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A sudden, very high rise in ALT/AST (often thousands) within 1–3 days of hypotension, heart failure decompensation, sepsis or hypoxaemia — with very high LDH and a rapid fall once circulation recovers — is hypoxic hepatitis: exclude paracetamol, viral and drug causes, treat the underlying cardiac, circulatory or respiratory failure, and recognise it as a marker of high mortality (about 45% at 28 days, higher with peaks above 20× normal).${r(1,2,3)}</p>
<div class="glance">
<div><h4>Rise</h4><p>≥10× ULN.</p></div>
<div><h4>Cause</h4><p>Heart failure 80%.</p></div>
<div><h4>LDH</h4><p>Very high.</p></div>
<div><h4>Course</h4><p>Rapid fall.</p></div>
<div><h4>Exclude</h4><p>Paracetamol.</p></div>
<div><h4>Mortality</h4><p>~45%.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, rheumatic heart disease with low output is a common setting — check the paracetamol history and repeat LFTs at 48–72 hours ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>~1–2.5% of ICU admissions (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Centrilobular necrosis from low flow, venous congestion and hypoxaemia.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Threshold 10× vs 20× ULN.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Often silent; features of shock or heart failure; jaundice later.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Paracetamol toxicity, acute viral hepatitis, drug-induced liver injury, Budd-Chiari, biliary obstruction.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>LFTs serial, LDH, INR, paracetamol level, viral serology, echo, lactate.</li></ul>
` },

{ id: "staging", title: "Hypoxic hepatitis tool", html: `
<p>Enter values: the tool checks the pattern and risk.</p>
<div class="calc" data-calc="hhcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Treat underlying cause; supportive.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No specific drug; ${dr("acetylcysteine")} only if paracetamol cannot be excluded.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Chronic congestive hepatopathy: susceptible to recurrent episodes.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Paracetamol level detectable", "Treat with NAC"],["INR rising, encephalopathy", "Acute liver failure pathway"],["No haemodynamic event", "Reconsider diagnosis"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Acute liver failure, hypoglycaemia, hepatopulmonary syndrome.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>LFTs every 24–48 h until falling.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Very high transaminases", [F.s("Haemodynamic/hypoxic event?"), F.a, F.d("Yes + LDH high, rapid fall?"), F.b([["Yes", F.e("Hypoxic hepatitis — treat cause")], ["No", F.e("Viral/drug/paracetamol work-up")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Assuming viral hepatitis", "Missed shock", "Look for event"],["Missing paracetamol", "Untreated toxicity", "Level"],["Ignoring prognosis", "Poor planning", "High mortality"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest setting?", "Heart failure.")}
${qa("Intern/MO", "LDH?", "Markedly raised.")}
${qa("Specialist", "Mortality > 20× ULN?", "~55%.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Hypoxic hepatitis review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5075010/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Hypoxic hepatitis ICU cohort (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7144769/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Hypoxic hepatitis mortality meta-analysis (via search summary). <a href="https://www.pubmed.gov/34846975/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Causes, mortality", "<span class='warn'>Search summary</span>", "Reviews"],["Time course, LDH", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "hhcalc"]], "qc")}
` }
]
});
