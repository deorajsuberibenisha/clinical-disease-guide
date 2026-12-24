/* Pure red cell aplasia (acquired) — NEW (batch N-352, 22 Dec 2026). Related: anaemia-adult, pancytopenia-aplastic, thymoma, large-granular-lymphocyte-leukaemia, diamond-blackfan-anaemia, anaemia-of-ckd, haemolytic-anaemia, roseola-fifth-disease, vexas-syndrome, myelodysplastic-syndromes. Sources (search summaries): Means RT. Pure red cell aplasia (Blood 2016/2021 review; PMC8057257 — idiopathic T-cell mediated); ASH Education review (PMC6142432 — ciclosporin ± steroids most effective); Sawada K et al. Acquired PRCA: updated review of treatment (Br J Haematol 2008; PubMed 18510682 — steroids relapse; immune management if no response to cause); MSD/Merck Manual (LGL, lymphoproliferative, thymoma, ABO-mismatched HSCT, drugs; parvovirus IVIG; thymectomy; chest CT). Drug list, transfusion/chelation recalled, marked. Calculator: prcacalc. */
registerPage({
id: "pure-red-cell-aplasia",
title: "Pure red cell aplasia (acquired)",
subtitle: "A normocytic anaemia with severe reticulocytopenia and absent erythroid precursors in the marrow, with normal white cells and platelets (via search summary). Via search summary: Most cases are idiopathic and T-cell mediated; Secondary causes: parvovirus B19 (especially when immunocompromised), LGL leukaemia, other lymphoproliferative disorders, thymoma, ABO-mismatched transplant, drugs; Ciclosporin ± steroids is the most effective immunosuppression; IVIG for parvovirus; thymectomy for thymoma; Recalled: Drug causes include anti-EPO antibodies (erythropoietin), phenytoin, azathioprine and others; Transfusion support with iron chelation if long-term;",
age: "Adults (also children: transient erythroblastopenia, Diamond-Blackfan)", specs: ["onc","medicine"],
keywords: ["pure red cell aplasia","reticulocytopenia","erythroid aplasia","parvovirus B19","thymoma anaemia","LGL leukaemia","ciclosporin anaemia","IVIG parvovirus","anti-erythropoietin antibodies","normocytic anaemia","transient erythroblastopenia","transfusion dependent"],
related: ["anaemia-adult","pancytopenia-aplastic","thymoma","large-granular-lymphocyte-leukaemia","diamond-blackfan-anaemia","anaemia-of-ckd","haemolytic-anaemia","roseola-fifth-disease","vexas-syndrome","myelodysplastic-syndromes"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Severe normocytic anaemia with almost no reticulocytes but normal white cells and platelets suggests pure red cell aplasia: confirm on bone marrow (absent red-cell precursors), check parvovirus B19 PCR (treat with IVIG, especially if immunocompromised), image the chest for thymoma, look for LGL leukaemia and culprit drugs (including anti-EPO antibodies), and for idiopathic cases use ciclosporin with or without steroids, with transfusion support meanwhile.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Clue</h4><p>Retics ~0.</p></div>
<div><h4>Other lines</h4><p>Normal.</p></div>
<div><h4>Marrow</h4><p>No erythroid.</p></div>
<div><h4>Check</h4><p>Parvo, thymoma.</p></div>
<div><h4>Treat</h4><p>Ciclosporin.</p></div>
<div><h4>Parvo</h4><p>IVIG.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, parvovirus PCR and flow cytometry may need referral; a reticulocyte count is the key cheap first test in unexplained severe anaemia ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare acquired marrow failure (via search summary) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>T-cell or antibody attack on erythroid progenitors; parvovirus infects them.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Ciclosporin vs steroid first.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Fatigue, pallor, breathlessness; no bleeding or infections.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Aplastic anaemia, MDS, haemolysis with aplastic crisis, anaemia of CKD, nutritional deficiency.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FBC, retics, film, B12/folate, parvovirus PCR, marrow, CT chest, flow cytometry, LDH.</li></ul>
` },

{ id: "staging", title: "PRCA tool", html: `
<p>Enter values: the tool checks the pattern.</p>
<div class="calc" data-calc="prcacalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Cause; immunosuppression; transfusion.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("ciclosporin")} ± ${dr("prednisolone")}; ${dr("ivig")} for parvovirus (specialist).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Sickle cell/spherocytosis + parvovirus: transient aplastic crisis.</li><li>Children: transient erythroblastopenia of childhood resolves.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Thymoma found", "Thymectomy"],["On erythropoietin", "Anti-EPO antibodies — stop"],["Transfusion-dependent long term", "Iron chelation"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Iron overload, transfusion reactions, drug toxicity.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>FBC/retics weekly to monthly.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Severe anaemia, low retics", [F.s("WBC, platelets normal?"), F.a, F.d("Marrow erythroid aplasia?"), F.b([["Yes", F.e("Parvo, thymoma, LGL, drugs → treat")], ["No", F.e("Other marrow failure")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["No reticulocyte count", "Missed", "Always check"],["Missing parvovirus", "Treatable", "PCR"],["No CT chest", "Missed thymoma", "Image"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Key lab?", "Very low reticulocytes.")}
${qa("Intern/MO", "Tumour association?", "Thymoma.")}
${qa("Specialist", "Most effective drug?", "Ciclosporin.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">PRCA review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8057257/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">PRCA treatment review (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/18510682/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">MSD Manual PRCA (via search summary). <a href="https://www.msdmanuals.com/professional/hematology/anemias-caused-by-deficient-erythropoiesis/pure-red-blood-cell-aplasia" target="_blank" rel="noopener">MSD</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Causes, treatment", "<span class='warn'>Search summary</span>", "Reviews"],["Drugs, chelation", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "prcacalc"]], "qc")}
` }
]
});
