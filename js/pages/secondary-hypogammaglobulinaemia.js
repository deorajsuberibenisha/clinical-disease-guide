/* Secondary hypogammaglobulinaemia (secondary antibody deficiency) — NEW (batch N-353, 22 Dec 2026). Related: primary-immunodeficiency, chronic-lymphocytic-leukaemia, myeloma-adult, non-hodgkin-lymphoma, bronchiectasis-adult, adult-immunisation, splenectomy-asplenia, febrile-neutropenia, mgus, pure-red-cell-aplasia. Sources (search summaries): German retrospective analysis (PubMed 35257229 — IgRT recommended IgG < 4 g/L with > 3 infections or severe infection; ~22–23% adherence in CLL/myeloma); Support Care Cancer review (s00520-022-06920-y — trial of IgRT if infections despite prophylactic antibiotics and failed vaccination); Australian National Blood Authority criteria guidance 2025 (blood.gov.au — IRT for haematological malignancy/post-HSCT hypogammaglobulinaemia); Wijetilleka et al. rheumatology consensus (UCL — rituximab-associated; scant data; thresholds vary); Frontiers Immunol 2025 (myeloma immunoparesis IgM, IgG, IgA); Eur J Haematol (Cardiff ORCA ejh.13580); PMC6376447. Monitoring, exclusions, vaccine testing, measures recalled, marked. Calculator: secabcalc. */
registerPage({
id: "secondary-hypogammaglobulinaemia",
title: "Secondary hypogammaglobulinaemia (secondary antibody deficiency)",
subtitle: "Low IgG from B-cell cancers (CLL, myeloma, lymphoma), rituximab and other B-cell–depleting therapy, after stem cell transplant, steroids, or protein loss (via search summary). Via search summary: Guidelines advise immunoglobulin replacement for IgG below 4 g/L with more than 3 infections or a severe infection, after prophylactic antibiotics fail and with a poor vaccine response; Uptake is low (about 22%); Thresholds vary; Recalled: Check IgG before and during rituximab; Exclude protein loss (nephrotic, enteropathy); Test vaccine responses (pneumococcal, tetanus); Measures: vaccinate (no live vaccines), prophylactic antibiotics, early treatment of infections, screen for bronchiectasis;",
age: "Adults (also children after transplant/therapy)", specs: ["medicine","onc","id"],
keywords: ["secondary hypogammaglobulinaemia","secondary immunodeficiency","low IgG","rituximab hypogammaglobulinaemia","CLL infections","myeloma immunoparesis","immunoglobulin replacement","IVIG SCIG","vaccine response testing","prophylactic antibiotics","bronchiectasis","recurrent infections"],
related: ["primary-immunodeficiency","chronic-lymphocytic-leukaemia","myeloma-adult","non-hodgkin-lymphoma","bronchiectasis-adult","adult-immunisation","splenectomy-asplenia","febrile-neutropenia","mgus","pure-red-cell-aplasia"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Recurrent chest or sinus infections in someone with CLL, myeloma or lymphoma, or after rituximab or stem cell transplant, should prompt an IgG level: if IgG is low, exclude protein loss, vaccinate (no live vaccines) and test vaccine responses, give prophylactic antibiotics and treat infections early, and consider immunoglobulin replacement when IgG is below 4 g/L with more than three infections, or one severe infection, despite these measures.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Causes</h4><p>CLL, myeloma, rituximab.</p></div>
<div><h4>Test</h4><p>IgG.</p></div>
<div><h4>Exclude</h4><p>Protein loss.</p></div>
<div><h4>First</h4><p>Vaccines, antibiotics.</p></div>
<div><h4>IgRT</h4><p>&lt;4 g/L + infections.</p></div>
<div><h4>Screen</h4><p>Bronchiectasis.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, immunoglobulin products are costly and limited; vaccination, antibiotic prophylaxis and prompt treatment are the mainstay, with IgRT reserved for clear criteria ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Far commoner than primary immunodeficiency (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Impaired B-cell production or depletion; increased loss/catabolism.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>IgG thresholds for IgRT.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Recurrent bacterial respiratory infections, sinusitis, diarrhoea.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Primary immunodeficiency (CVID), neutropenia, structural lung disease.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>IgG, IgA, IgM, serum electrophoresis, urine protein, albumin, vaccine titres, CT chest.</li></ul>
` },

{ id: "staging", title: "Antibody deficiency tool", html: `
<p>Enter values: the tool suggests management.</p>
<div class="calc" data-calc="secabcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Vaccines, prophylaxis, IgRT if criteria met.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("cotrimoxazole")} or ${dr("azithromycin")} prophylaxis (specialist); ${dr("ivig")} or subcutaneous Ig.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Rheumatology patients on rituximab: check IgG before each course.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Severe sepsis, IgG < 4", "IgRT after recovery"],["Low IgG, low albumin, proteinuria", "Protein loss — treat cause"],["Infections despite IgRT", "Check trough, bronchiectasis"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Bronchiectasis, sepsis, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>IgG 3–6 monthly; review IgRT annually.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Recurrent infections + B-cell disease/therapy", [F.s("IgG level"), F.a, F.d("IgG < 4 + infections despite prophylaxis?"), F.b([["Yes", F.e("Immunoglobulin replacement")], ["No", F.e("Vaccines, antibiotics, monitor")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not checking IgG", "Missed cause", "Test in recurrent infection"],["Live vaccines", "Infection", "Avoid"],["No baseline before rituximab", "Unclear cause", "Check pre-treatment"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Common causes?", "CLL, myeloma, rituximab.")}
${qa("Intern/MO", "IgRT threshold?", "IgG < 4 g/L + infections.")}
${qa("Specialist", "Before IgRT?", "Vaccine responses, prophylaxis.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">IgRT guideline adherence CLL/myeloma (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/35257229/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Secondary immunodeficiency review (via search summary). <a href="https://link.springer.com/doi/10.1007/s00520-022-06920-y" target="_blank" rel="noopener">Springer</a></li>
<li id="ref-3">Rituximab hypogammaglobulinaemia consensus (via search summary). <a href="https://discovery.ucl.ac.uk/id/eprint/10084176/" target="_blank" rel="noopener">UCL</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["IgRT criteria", "<span class='warn'>Search summary</span>", "Guidelines"],["Monitoring, measures", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "secabcalc"]], "qc")}
` }
]
});
