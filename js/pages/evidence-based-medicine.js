/* Evidence-based medicine and critical appraisal — NEW (batch N-224, 22 Dec 2026). Related: informed-consent, medication-safety, cancer-screening-adult, clinical-handover, polypharmacy-deprescribing, spirometry-interpretation, early-warning-scores, iron-studies-interpretation, breaking-bad-news, amr-stewardship. Sources (search summaries): EBM resources (University of Minnesota 5 steps of EBP; Albany Medical College Schaffer Library EBM; RemNote EBM study guide; TTUHSC information literacy EBP; StatPearls NBK470182; AUB EBM principles; Oxford CEBM Heneghan &amp; Glasziou EBM tools; UCI EBM guidebook; Research Square preprint): five As ask, acquire, appraise, apply, assess (review how well previous steps done); PICO bridges clinical question and search; evidence graded by relative strength; GRADE confidence high/moderate/low/very low, separate from USPSTF grades; NNT = 1/ARR with ARR as proportion; NNT easier than RRR for patients; JAMA Users' guides and BMJ How to read a paper as appraisal references; p-value not equal to clinical importance — check effect size and CI. Hierarchy, GRADE domains, diagnostic statistics, biases recalled, marked. Calculator: ebmcalc. */
registerPage({
id: "evidence-based-medicine",
title: "Evidence-based medicine and critical appraisal",
subtitle: "Evidence-based medicine (EBM) integrates the best research evidence with clinical expertise and patient values. The five steps (the five As): Ask a focused question using PICO (Population, Intervention, Comparison, Outcome); Acquire evidence: start with pre-appraised sources (guidelines, systematic reviews such as Cochrane), then primary studies (PubMed); Appraise validity, results and applicability (CASP checklists, JAMA Users' Guides, CONSORT, PRISMA); Apply, with shared decision-making; Assess your own performance; Evidence hierarchy for therapy: systematic reviews and meta-analyses of RCTs, then RCTs, then cohort, then case-control, then case series, then expert opinion. GRADE rates certainty as high, moderate, low or very low (downgraded for risk of bias, inconsistency, indirectness, imprecision and publication bias) and recommendations as strong or conditional. Effect measures: Relative risk (RR), relative risk reduction (RRR = 1 − RR) and absolute risk reduction (ARR = control event rate − experimental event rate); NNT = 1/ARR (using a proportion, e.g. 0.05, so NNT = 20); NNH likewise. Relative effects exaggerate benefit when the baseline risk is low; Odds ratios and hazard ratios; A 95% confidence interval that crosses 1 (ratio) or 0 (difference) means no significant effect. Statistical significance is not clinical importance; Diagnostic tests: sensitivity, specificity, PPV and NPV (which depend on prevalence), likelihood ratios (LR+ = sens/(1−spec)), pre- to post-test probability. Biases: selection, performance, detection, attrition, reporting, confounding, lead-time and length-time (screening). Use intention-to-treat analysis. Watch for surrogate outcomes, subgroup over-interpretation and industry funding.",
age: "Not applicable (clinical skills)", specs: ["medicine","ph"],
keywords: ["evidence-based medicine","EBM","critical appraisal","PICO","NNT","number needed to treat","absolute risk reduction","relative risk","GRADE","levels of evidence","systematic review","sensitivity specificity likelihood ratio"],
related: ["informed-consent","medication-safety","clinical-handover","polypharmacy-deprescribing","spirometry-interpretation","early-warning-scores","iron-studies-interpretation","amr-stewardship"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Ask (PICO), acquire, appraise, apply, assess; judge effect with absolute risk reduction and NNT (1/ARR), confidence intervals and GRADE certainty — not p-values or relative risks alone.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Ask</h4><p>PICO.</p></div>
<div><h4>Best source</h4><p>Systematic reviews.</p></div>
<div><h4>NNT</h4><p>1/ARR.</p></div>
<div><h4>GRADE</h4><p>High→very low.</p></div>
<div><h4>CI</h4><p>Crosses 1?</p></div>
<div><h4>Tests</h4><p>Likelihood ratios.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Free access to evidence is available via WHO HINARI/Research4Life for Bhutanese institutions; apply international evidence with judgement about local resources, prevalence and patient values ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>EBM supports better, more consistent decisions ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Not applicable — method.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Hierarchies differ by question type (therapy, diagnosis, prognosis).${r(3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Not applicable.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Not applicable.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Search strategy, appraisal checklists.</li><li>Effect size and CI extraction.</li></ul>
` },

{ id: "staging", title: "EBM tool", html: `
<p>Enter event rates or test accuracy: the tool calculates NNT and post-test probability.</p>
<div class="calc" data-calc="ebmcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Five As.${r(1)}</li><li>Use absolute measures with patients.${r(2)}</li><li>Shared decision-making.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Not applicable.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Older/multimorbid: trial applicability limited.</li><li>Children/pregnancy: often excluded from trials.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Drug 'halves risk' (2% → 1%)", "ARR 1%, NNT 100"],["Positive test, low prevalence", "Low PPV — confirm"],["Conflicting trials", "Look for systematic review"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Misinterpretation leads to overtreatment.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Journal clubs, guideline updates.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Clinical question", [F.s("Frame PICO"), F.a, F.d("Pre-appraised evidence exists?"), F.b([["Yes", F.e("Use guideline/SR, apply")], ["No", F.e("Find and appraise primary studies")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Relying on RRR", "Exaggerated benefit", "Use ARR/NNT"],["p &lt; 0.05 = important", "Trivial effects", "Look at effect size"],["Ignoring prevalence", "Wrong PPV", "Use LRs"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "PICO stands for?", "Population, Intervention, Comparison, Outcome.")}
${qa("Intern/MO", "ARR 5% — NNT?", "20.")}
${qa("Specialist", "GRADE downgrading domains?", "Risk of bias, inconsistency, indirectness, imprecision, publication bias.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">University of Minnesota. 5 steps of EBP (via search summary). <a href="https://libguides.umn.edu/evidencebasedpractice" target="_blank" rel="noopener">UMN</a></li>
<li id="ref-2">StatPearls. Evidence-based medicine (NBK470182) (via search summary). <a href="https://ncbi.nlm.nih.gov/books/NBK470182" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-3">Oxford CEBM. Evidence-based medicine toolkit (via search summary). <a href="https://www.cebm.ox.ac.uk/files/ebm-tools/evidencebasedmedicinecheneghanpglasziou20110120_09181076-1.pdf" target="_blank" rel="noopener">CEBM</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Five As, PICO, GRADE levels, NNT, CI vs significance", "<span class='warn'>Search summary</span>", "EBM guides"],["Hierarchy, GRADE domains, diagnostic stats, biases", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "ebmcalc"]], "qc")}
` }
]
});
