/* Raised lactate dehydrogenase (LDH): approach — NEW (batch N-353, 22 Dec 2026). Related: haemolytic-anaemia, non-hodgkin-lymphoma, abnormal-lfts, raised-ck-approach, rhabdomyolysis, testicular-cancer, pneumocystis-pneumonia, vitamin-b12-deficiency, hypoxic-hepatitis, fbc-interpretation. Sources (search summaries): Investigative algorithms for disorders affecting plasma LDH: narrative review (J Lab Precis Med; jlpm.amegroups — nonspecific; isoenzymes rarely localise; in vitro haemolysis false positive; drugs); PMC7313120; MedlinePlus LDH and LDH isoenzymes tests (LDH-1 heart/red cells; follow with ALT/AST/ALP; time course); Lab Tests Online UK LDH; UCSF Health LDH isoenzyme. Specific causes and very high patterns, prognostic role recalled, marked. Calculator: ldhcalc. */
registerPage({
id: "raised-ldh-approach",
title: "Raised lactate dehydrogenase (LDH): approach",
subtitle: "LDH is a non-specific marker of cell damage, found in red cells, liver, muscle, heart, lung and tumours. A raised total value does not say which tissue is involved (via search summary). Via search summary: In-vitro haemolysis from a difficult draw is a common false positive; Drugs can raise it; Isoenzymes rarely pinpoint the organ; ALT, AST, ALP, CK and haemolysis screen are more useful; Recalled: Very high levels suggest haemolysis (with low haptoglobin, high bilirubin, reticulocytes), lymphoma or germ cell tumour, tumour lysis, PJP pneumonia, TTP or HELLP, hypoxic or ischaemic injury, rhabdomyolysis, or megaloblastic anaemia (very high); LDH is a prognostic marker in lymphoma, melanoma and germ cell tumours;",
age: "Adults and children", specs: ["medicine","onc"],
keywords: ["raised LDH","lactate dehydrogenase","haemolysis screen","haptoglobin","tumour marker LDH","lymphoma LDH","germ cell tumour","tumour lysis","PJP LDH","megaloblastic anaemia LDH","TTP LDH","in vitro haemolysis"],
related: ["haemolytic-anaemia","non-hodgkin-lymphoma","abnormal-lfts","raised-ck-approach","rhabdomyolysis","testicular-cancer","pneumocystis-pneumonia","vitamin-b12-deficiency","hypoxic-hepatitis","fbc-interpretation"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A raised LDH tells you cells are being damaged somewhere, not where: first exclude a haemolysed sample, then pair it with a haemolysis screen (haptoglobin, bilirubin, reticulocytes, film), liver enzymes, CK, FBC/B12 and the clinical picture — very high levels point toward haemolysis or TTP, megaloblastic anaemia, lymphoma or other fast-growing tumours, tumour lysis, Pneumocystis pneumonia or ischaemic tissue injury.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Marker</h4><p>Non-specific.</p></div>
<div><h4>First</h4><p>Sample haemolysed?</p></div>
<div><h4>Pair</h4><p>Haptoglobin, LFT, CK.</p></div>
<div><h4>Very high</h4><p>Haemolysis, tumour.</p></div>
<div><h4>Also</h4><p>PJP, B12.</p></div>
<div><h4>Prognosis</h4><p>Lymphoma.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, haemolysed samples after long transport are common — repeat a carefully drawn sample before investigating an isolated high LDH ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Found in almost all tissues (via search summary) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Cytoplasmic enzyme released on cell injury or high turnover.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Value of isoenzymes.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Those of the cause.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Haemolysis, liver, muscle, cardiac, lung, malignancy, artefact.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Repeat sample; haptoglobin, bilirubin, retics, film, LFT, CK, B12, uric acid, imaging as indicated.</li></ul>
` },

{ id: "staging", title: "LDH tool", html: `
<p>Enter values: the tool suggests likely sources.</p>
<div class="calc" data-calc="ldhcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Find and treat the cause.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Review drugs that raise LDH (statins, steroids, colchicine).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: high LDH with low platelets — HELLP.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Schistocytes + low platelets", "TTP/HUS — urgent"],["HIV, hypoxia, high LDH", "PJP"],["Young man, testicular mass", "Germ cell tumour markers"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Depend on cause.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Trend with treatment.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Raised LDH", [F.s("Repeat if haemolysed"), F.a, F.d("Haemolysis screen positive?"), F.b([["Yes", F.e("Haemolytic anaemia/TTP pathway")], ["No", F.e("LFT, CK, imaging, tumour search")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Investigating artefact", "Waste", "Repeat sample"],["Isoenzymes first", "Low yield", "Targeted tests"],["Missing TTP", "Fatal", "Film, platelets"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Specific?", "No.")}
${qa("Intern/MO", "Common artefact?", "Haemolysed sample.")}
${qa("Specialist", "Very high + macrocytosis?", "Megaloblastic anaemia.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">LDH investigative algorithms review (via search summary). <a href="https://jlpm.amegroups.org/article/view/8567/html" target="_blank" rel="noopener">JLPM</a></li>
<li id="ref-2">MedlinePlus LDH test (via search summary). <a href="https://medlineplus.gov/ency/article/003499.htm" target="_blank" rel="noopener">MedlinePlus</a></li>
<li id="ref-3">Lab Tests Online LDH (via search summary). <a href="https://labtestsonline.org.uk/tests/ldh" target="_blank" rel="noopener">LTO</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Non-specificity, artefact", "<span class='warn'>Search summary</span>", "Reviews"],["Specific causes", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "ldhcalc"]], "qc")}
` }
]
});
