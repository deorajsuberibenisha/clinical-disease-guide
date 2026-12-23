/* Procalcitonin: interpretation and antibiotic stewardship — NEW (batch N-232, 22 Dec 2026). Related: sepsis-adult, amr-stewardship, pneumonia-adult, febinfant-child, raised-crp-esr-approach, blood-culture-interpretation, copd-adult, meningitis-adult, lactate-interpretation, bronchiolitis-child. Sources (search summaries): Reviews on procalcitonin-guided therapy (PMC12957930, PMC7874409, PMC7874404, PMC5414114, PMC9909738, PMC11864458, PMC6306569; OFID ofw249 and ofy327; Harvard DASH): in critically ill suspected sepsis do not initially withhold antibiotics; PCT &lt; 0.5 µg/L or ≥ 80% fall from peak can guide discontinuation once stable; LRTI threshold 0.25 µg/L, sepsis 0.5 µg/L; SAPS largest trial — reduced antibiotic exposure and mortality; PROGRESS (266 sepsis patients) — fewer infection-associated adverse events, lower costs; ProHOSP RCT (JAMA 2009) LRTI; FDA approval 2017 for sepsis and LRTI. IDSA/ATS 2019 CAP, interpretation bands, false positives/negatives, infant rules recalled, marked. Calculator: pctcalc. */
registerPage({
id: "procalcitonin-interpretation",
title: "Procalcitonin: interpretation and antibiotic stewardship",
subtitle: "Procalcitonin (PCT) rises within 6–12 hours in bacterial infection (driven by IL-6, TNF and endotoxin) and is suppressed by interferon-gamma in viral infection. It supports, but never replaces, clinical judgement. Main evidence-based use is stopping antibiotics (stewardship): Lower respiratory tract infection: discourage or stop antibiotics if PCT is under 0.25 ng/mL in stable patients (ProHOSP); Sepsis or ICU: stop when PCT is under 0.5 ng/mL or has fallen ≥ 80% from peak once the patient is stable (SAPS: less antibiotic exposure and lower mortality; PROGRESS: fewer infection-related adverse events). In critically ill suspected sepsis, never withhold initial antibiotics on the basis of PCT; IDSA/ATS CAP 2019: start empirical antibiotics for clinically and radiologically confirmed CAP regardless of initial PCT. Interpretation bands (approximate): under 0.1 bacterial infection very unlikely; 0.1–0.25 unlikely; 0.25–0.5 possible; over 0.5 likely; over 2 high risk of sepsis or bacteraemia. False positives: major surgery, trauma, burns, cardiogenic shock, cardiac arrest, pancreatitis, medullary thyroid carcinoma and small-cell lung cancer, neonates in the first 48 hours (physiological rise), OKT3 and anti-lymphocyte therapy, severe malaria, renal failure (slower clearance). False negatives: early infection (repeat at 6–24 hours), localised infection (abscess, empyema), atypical organisms (Mycoplasma), and some fungal infections. Infants with fever: PCT is part of risk rules (Step-by-Step, PECARN; PCT over 0.5 is high risk). Cost and availability limit use in many LMIC settings; CRP is a cheaper alternative with less specificity.",
age: "Adults and children", specs: ["id","emerg","medicine"],
keywords: ["procalcitonin","PCT","antibiotic stewardship procalcitonin","stop antibiotics procalcitonin","ProHOSP","SAPS trial","PCT 0.25 0.5 ng/mL","80% decrease procalcitonin","bacterial vs viral infection","sepsis biomarker","febrile infant procalcitonin","CAP procalcitonin IDSA"],
related: ["sepsis-adult","amr-stewardship","pneumonia-adult","febinfant-child","raised-crp-esr-approach","blood-culture-interpretation","copd-adult","meningitis-adult","lactate-interpretation","bronchiolitis-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Use procalcitonin mainly to stop antibiotics: LRTI &lt; 0.25 ng/mL, sepsis &lt; 0.5 or ≥ 80% fall from peak once stable; never withhold initial antibiotics in sepsis or confirmed CAP; know the false positives (surgery, trauma, shock).${r(1,2,3)}</p>
<div class="glance">
<div><h4>LRTI stop</h4><p>&lt; 0.25.</p></div>
<div><h4>Sepsis stop</h4><p>&lt; 0.5 or ↓80%.</p></div>
<div><h4>Start</h4><p>Clinical, not PCT.</p></div>
<div><h4>Rise</h4><p>6–12 h.</p></div>
<div><h4>False +</h4><p>Surgery, trauma.</p></div>
<div><h4>False −</h4><p>Early, local.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Procalcitonin is available at JDWNRH but costly; where unavailable, use clinical review at 48–72 hours with CRP to shorten antibiotic courses, in line with the national AMR/AWaRe stewardship programme ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>A stewardship tool, not a diagnostic oracle ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Calcitonin precursor produced by many tissues in bacterial sepsis.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Role in initiating antibiotics (not recommended in CAP).${r(2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Interpret with infection syndrome and severity.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>CRP, WBC, lactate, cultures.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>PCT baseline and at 24–72 h.</li><li>Cultures, imaging.</li></ul>
` },

{ id: "staging", title: "PCT tool", html: `
<p>Enter PCT values and setting: the tool advises on continuing antibiotics.</p>
<div class="calc" data-calc="pctcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Clinical start decisions.${r(1)}</li><li>PCT-guided stopping.${r(2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Antibiotics per syndrome (e.g. ${dr("amoxicillin")}, ${dr("ceftriaxone")}).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Neonates: physiological rise first 48 h.</li><li>CKD: slower clearance.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["COPD exacerbation, PCT 0.08", "Antibiotics usually not needed if stable"],["ICU sepsis day 5, PCT 12 → 2", "≥ 80% fall — consider stopping if stable"],["Post-op day 1, PCT 3", "Surgery itself raises PCT — interpret clinically"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Undertreatment if misused to withhold antibiotics in sepsis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Repeat 24–48 h for trends.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("On antibiotics, stable", [F.s("PCT now vs peak"), F.a, F.d("&lt; threshold or ↓ ≥ 80%?"), F.b([["Yes", F.e("Stop antibiotics")], ["No", F.e("Continue, reassess")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Withholding antibiotics in sepsis", "Death", "Treat first"],["Single early PCT", "False negative", "Repeat"],["Ignoring false positives", "Overtreatment", "Context"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "PCT rises in?", "Bacterial infection.")}
${qa("Intern/MO", "LRTI stop threshold?", "&lt; 0.25 ng/mL.")}
${qa("Specialist", "Sepsis stopping rule?", "&lt; 0.5 or ≥ 80% fall from peak.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Review: procalcitonin-guided antibiotic therapy (PMC7874409) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7874409" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">OFID: procalcitonin in practice (via search summary). <a href="https://academic.oup.com/ofid/article/5/12/ofy327/5227985" target="_blank" rel="noopener">OFID</a></li>
<li id="ref-3">Review: procalcitonin stewardship (PMC5414114) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5414114" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Stopping thresholds, SAPS, PROGRESS, ProHOSP", "<span class='warn'>Search summary</span>", "Reviews"],["IDSA CAP, bands, false results, infants", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "pctcalc"]], "qc")}
` }
]
});
