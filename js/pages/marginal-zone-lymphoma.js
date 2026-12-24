/* Marginal zone lymphoma (MALT, splenic, nodal) — NEW (batch N-330, 22 Dec 2026). Related: non-hodgkin-lymphoma, follicular-lymphoma, gastric-cancer-adult, functional-dyspepsia, sjogren-syndrome, hepatitis-c-serology, splenomegaly-approach, thyroid-adult, mantle-cell-lymphoma, ugib-adult. Sources (search summaries): Gastric MALT lymphoma and H. pylori (PubMed 30424932); diagnosis and treatment of gastric MALT (PMC9820981 — eradication first line, remission 60–90%, 10–15% relapse); guideline table (PMC10626381 — first line for stomach-confined, strong recommendation); resistance factors t(11;18), serosal penetration, high-grade (PubMed 16503853); GPnotebook (residual: rituximab-chemo or radiotherapy); NCCN vs ESMO for H. pylori-negative (PMC4789472). Sites, splenic/nodal types, HCV antivirals, non-gastric RT, endoscopic follow-up recalled, marked. Calculator: mzlcalc. */
registerPage({
id: "marginal-zone-lymphoma",
title: "Marginal zone lymphoma (MALT, splenic, nodal)",
subtitle: "Indolent B-cell lymphomas driven by chronic antigen stimulation (recalled). Extranodal MALT: stomach (H. pylori), ocular adnexa, salivary gland (Sjögren), thyroid (Hashimoto), lung; Splenic MZL: splenomegaly, villous lymphocytes, hepatitis C association; Nodal MZL; Gastric MALT (via search summary): H. pylori eradication is first line, with remission in 60–90% and durable responses; Resistance predictors: t(11;18), deep invasion, high-grade component; Residual disease: radiotherapy or rituximab-based therapy; Recalled: Localised non-gastric MALT: radiotherapy; Splenic MZL: HCV antivirals if HCV-positive, rituximab, or splenectomy; Repeat endoscopy with biopsies after eradication;",
age: "Adults (60s)", specs: ["onc","gi","medicine"],
keywords: ["marginal zone lymphoma","MALT lymphoma","gastric MALT Helicobacter pylori","H pylori eradication lymphoma","t(11;18) MALT","splenic marginal zone lymphoma","villous lymphocytes","hepatitis C lymphoma","ocular adnexal lymphoma","Sjogren lymphoma","involved site radiotherapy","rituximab indolent lymphoma"],
related: ["non-hodgkin-lymphoma","follicular-lymphoma","gastric-cancer-adult","functional-dyspepsia","sjogren-syndrome","hepatitis-c-serology","splenomegaly-approach","thyroid-adult","mantle-cell-lymphoma","ugib-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A gastric biopsy showing MALT lymphoma in an H. pylori-positive patient is treated first by eradicating H. pylori (most remit), with radiotherapy or rituximab for t(11;18), deep or persistent disease; non-gastric MALT lymphoma (eye, salivary, thyroid, lung) is often treated with local radiotherapy, and splenic marginal zone lymphoma with HCV therapy, rituximab or splenectomy.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Driver</h4><p>Chronic antigen.</p></div>
<div><h4>Gastric</h4><p>Eradicate HP.</p></div>
<div><h4>Resistant</h4><p>t(11;18).</p></div>
<div><h4>Local</h4><p>Radiotherapy.</p></div>
<div><h4>Splenic</h4><p>HCV, rituximab.</p></div>
<div><h4>Course</h4><p>Indolent.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, H. pylori and gastric disease are common; endoscopy and eradication therapy are available at JDWNRH and regional hospitals; radiotherapy needs referral ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>~7–8% of NHL; gastric most common site (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Antigen-driven B-cell proliferation becomes autonomous with genetic events.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Eradication in H. pylori-negative disease.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Dyspepsia, bleeding, eye mass, parotid swelling, splenomegaly.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Gastritis, gastric cancer, DLBCL, reactive lymphoid hyperplasia.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Endoscopy + biopsies, H. pylori testing, t(11;18) FISH, EUS, CT, HCV serology.</li></ul>
` },

{ id: "staging", title: "MZL tool", html: `
<p>Enter details: the tool suggests a pathway.</p>
<div class="calc" data-calc="mzlcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Treat the antigen driver first.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("omeprazole")} + ${dr("clarithromycin")} + ${dr("amoxicillin")} (eradication per local resistance); rituximab (specialist).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Sjögren: lymphoma risk — persistent parotid swelling needs biopsy.</li><li>HCV: antivirals can induce remission.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["HP+ gastric MALT stage I", "Eradicate; endoscopy 3 months"],["t(11;18) positive", "Radiotherapy likely needed"],["Persistent after eradication", "Wait or RT"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Bleeding, transformation to DLBCL, relapse.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Endoscopy with biopsies periodically.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Gastric MALT lymphoma", [F.s("Test H. pylori; stage"), F.a, F.d("HP positive, localised?"), F.b([["Yes", F.e("Eradicate; re-scope")], ["No", F.e("Radiotherapy / rituximab")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["No HP test", "Missed cure", "Test"],["Early re-treatment", "Slow response", "Wait months"],["No t(11;18) test", "Failure unexpected", "FISH"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Gastric MALT cause?", "H. pylori.")}
${qa("Intern/MO", "First treatment?", "Eradication.")}
${qa("Specialist", "Resistance marker?", "t(11;18).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Gastric MALT diagnosis and treatment (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9820981/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Gastric MALT and H. pylori (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/30424932/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">Eradication outcome by HP status (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC4789472/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Gastric MALT treatment", "<span class='warn'>Search summary</span>", "Reviews"],["Splenic/nodal, HCV", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "mzlcalc"]], "qc")}
` }
]
});
