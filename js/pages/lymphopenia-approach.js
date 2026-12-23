/* Lymphopenia (low lymphocyte count): approach in adults — NEW (batch N-170, 22 Dec 2026). Related: fbc-interpretation, hiv-adult, sle-adult, leukaemia-lymphoma, tb-adult, primary-immunodeficiency, nutrition-adult, sarcoidosis, peripheral-blood-film, leukocytosis-approach. Sources (search summaries): MSD/Merck Manual — Lymphocytopenia: adult count &lt; 1000/µL; lymphocytes 20–40% of WBC; commonest causes late HIV, COVID-19, undernutrition; also inherited, infections, drugs, autoimmune; long-term glucocorticoids/Cushing; often transient with infection, sepsis, steroids, stress; test after acute illness resolves; flow cytometry subsets; recurrent infections need full immunodeficiency evaluation. Idiopathic CD4 lymphocytopenia (PMC review): CD4 ≤ 300/mm³ or ≤ 20% without HIV, described 1992, OIs, malignancy, autoimmunity. Severity grades, PJP prophylaxis thresholds, chemotherapy/alemtuzumab causes recalled, marked. Calculator: lymphocheck. */
registerPage({
id: "lymphopenia-approach",
title: "Lymphopenia (low lymphocyte count): approach in adults",
subtitle: "Lymphopenia is a lymphocyte count below 1.0 × 10⁹/L. It is common and usually transient, seen with acute infection, sepsis, stress, corticosteroids, surgery and alcohol. Persistent lymphopenia needs evaluation for HIV, malnutrition, autoimmune disease (SLE), lymphoma, TB, drugs and, rarely, primary immunodeficiency or idiopathic CD4 lymphocytopenia. Check CD4 if the low count is persistent or the patient has opportunistic infections.",
age: "Adults", specs: ["medicine","id","onc"],
keywords: ["lymphopenia","lymphocytopenia","low lymphocytes","low lymphocyte count","CD4 lymphopenia","idiopathic CD4 lymphocytopenia","lymphocyte subsets","persistent lymphopenia"],
related: ["fbc-interpretation","hiv-adult","sle-adult","leukaemia-lymphoma","tb-adult","primary-immunodeficiency","nutrition-adult","sarcoidosis","peripheral-blood-film","leukocytosis-approach"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Lymphopenia &lt; 1.0 × 10⁹/L;${r(1)} often transient with infection, steroids or stress;${r(1)} persistent → HIV, nutrition, autoimmune, malignancy; subsets by flow cytometry once acute illness resolves.${r(1)}</p>
<div class="glance">
<div><h4>Define</h4><p>&lt; 1.0 × 10⁹/L.</p></div>
<div><h4>Transient</h4><p>Infection, steroids.</p></div>
<div><h4>Test</h4><p>HIV always.</p></div>
<div><h4>Persistent</h4><p>Repeat 4–6 wk.</p></div>
<div><h4>CD4</h4><p>If OI/persistent.</p></div>
<div><h4>ICL</h4><p>CD4 ≤ 300, HIV −.</p></div>
</div>
${box("bt", "Bhutan note", `<p>CD4 counts are available at JDWNRH and through the national HIV programme; TB is an important cause of lymphopenia locally — screen with symptoms, CXR and GeneXpert ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Lymphopenia is associated with increased infection risk and mortality in hospitalised patients ${LB.exp()}.</p>
` },

{ id: "patho", title: "Causes", html: `
${tbl(["Group", "Examples"], [["Infection", "HIV, TB, viral (COVID-19, influenza, dengue), sepsis"],["Drugs", "Corticosteroids, chemotherapy, rituximab, alemtuzumab, azathioprine, radiotherapy"],["Autoimmune", "SLE, rheumatoid arthritis, sarcoidosis"],["Malignancy", "Hodgkin and other lymphoma, advanced cancer"],["Nutritional", "Protein-energy malnutrition, zinc deficiency, alcohol"],["Other", "Renal failure, protein-losing enteropathy, chylothorax, Cushing syndrome"],["Primary", "SCID, DiGeorge, CVID, idiopathic CD4 lymphocytopenia"]])}
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Severity grading thresholds differ between oncology (CTCAE) and general medicine ${LB.exp()}.</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Often none; recurrent or opportunistic infections (PJP, cryptococcus, CMV, zoster), lymphadenopathy, weight loss, rash/arthritis.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Lab artefact, transient stress lymphopenia, ethnic variation, lymphocytes counted low with high neutrophils.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Repeat FBC and film after acute illness.${r(1)}</li><li>HIV test (always), CD4/lymphocyte subsets, immunoglobulins.</li><li>ANA, albumin, renal/liver function, CXR, TB tests; CT/biopsy if lymphoma suspected.</li></ul>
` },

{ id: "staging", title: "Lymphopenia assessment", html: `
<p>Enter count and context: the tool suggests cause and next steps.</p>
<div class="calc" data-calc="lymphocheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Treat cause; review drugs.</li><li>PJP prophylaxis (co-trimoxazole) if CD4 &lt; 200 or prolonged high-dose steroids with lymphopenia ${LB.exp()}.</li><li>Vaccinate (inactivated vaccines); avoid live vaccines if severe.</li><li>Idiopathic CD4 lymphocytopenia: OI prophylaxis by CD4, cancer screening.${r(2)}</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("cotrimoxazole")} for PJP prophylaxis; ${dr("aciclovir")} for zoster prophylaxis in selected patients.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Elderly: mild lymphopenia common.</li><li>Pregnancy: mild fall normal.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Lymphocytes 0.6 during pneumonia", "Repeat after recovery"],["Persistent 0.5, weight loss, sweats", "HIV, TB, lymphoma work-up"],["HIV-negative, cryptococcal meningitis, CD4 150", "Idiopathic CD4 lymphocytopenia"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Opportunistic infections, malignancy, autoimmunity.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Repeat counts; specialist (haematology/immunology) if persistent unexplained.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Lymphocytes &lt; 1.0", [F.s("Acute illness/steroids?"), F.a, F.d("Persistent after 4–6 weeks?"), F.b([["Yes", F.e("HIV, CD4, Ig, ANA, TB, imaging")], ["No", F.e("Transient — no further action")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Ignoring persistent lymphopenia", "Missed HIV/lymphoma", "Investigate"],["Not testing HIV", "Missed diagnosis", "Always test"],["Investigating during acute sepsis", "Misleading", "Repeat later"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Lymphopenia threshold?", "&lt; 1.0 × 10⁹/L.")}
${qa("Intern/MO", "Common drug cause?", "Corticosteroids.")}
${qa("Specialist", "Define idiopathic CD4 lymphocytopenia?", "CD4 ≤ 300/µL or ≤ 20% without HIV or other cause.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">MSD Manual Professional. Lymphocytopenia (via search summary). <a href="https://www.msdmanuals.com/professional/hematology-and-oncology/leukopenias/lymphocytopenia" target="_blank" rel="noopener">MSD</a></li>
<li id="ref-2">Idiopathic CD4 lymphocytopenia review (PMC7239889) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7239889" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Definition, causes, work-up, ICL", "<span class='warn'>Search summary</span>", "MSD/PMC"],["PJP thresholds, grading", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "lymphocheck"]], "qc")}
` }
]
});
