/* Non-Hodgkin lymphoma (DLBCL and follicular lymphoma) — NEW (batch N-179, 22 Dec 2026). Related: leukaemia-lymphoma, hodgkin-lymphoma, lymphnode-adult, hiv-adult, apd-adult, oncology-emergencies, febrile-neutropenia, tb-adult, cancer-survivorship, chronic-lymphocytic-leukaemia. Sources (search summaries): Tilly H, et al. DLBCL: ESMO Clinical Practice Guidelines 2015 (PubMed 26314773; BIDMC PDF; ESMO page): IPI and age-adjusted IPI should be calculated [I, A]; treatment stratified by IPI/bulk (R-CHOP21 young low-risk no bulk); 6–8 cycles CHOP + 8 rituximab every 21 days most used [III, B]; dose-dense R-CHOP14 no survival benefit. ESMO follicular lymphoma 2021: watch and wait for selected (low tumour burden), spontaneous regression 10–20%, B symptoms prompt evaluation for transformation. IPI factors (age &gt; 60, LDH raised, ECOG ≥ 2, stage III–IV, &gt; 1 extranodal site), GELF criteria, Pola-R-CHP, CNS-IPI, HBV reactivation with rituximab, H. pylori eradication for gastric MALT, Burkitt TLS, CAR-T recalled, marked. Calculator: ipicalc. */
registerPage({
id: "non-hodgkin-lymphoma",
title: "Non-Hodgkin lymphoma (DLBCL and follicular lymphoma)",
subtitle: "Non-Hodgkin lymphomas are a diverse group of B- and T-cell cancers. Diffuse large B-cell lymphoma (DLBCL) is the commonest aggressive type: it presents with rapidly enlarging nodes or extranodal masses, is risk-scored with the IPI, and is curable in about 60–70% of patients with R-CHOP. Follicular lymphoma is the commonest indolent type and is often watched until it causes a high tumour burden. HIV, hepatitis C/B, H. pylori (gastric MALT) and immunosuppression raise the risk. Diagnosis needs an excision or core biopsy.",
age: "Adults, risk rising with age", specs: ["onc","medicine"],
keywords: ["non-Hodgkin lymphoma","NHL","diffuse large B-cell lymphoma","DLBCL","follicular lymphoma","R-CHOP","International Prognostic Index","IPI","MALT lymphoma","Burkitt lymphoma","primary CNS lymphoma","lymphoma biopsy"],
related: ["leukaemia-lymphoma","hodgkin-lymphoma","lymphnode-adult","hiv-adult","apd-adult","oncology-emergencies","febrile-neutropenia","tb-adult","cancer-survivorship","chronic-lymphocytic-leukaemia"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Calculate IPI for DLBCL;${r(1)} R-CHOP every 21 days × 6 is standard;${r(1)} follicular lymphoma with low burden can be watched.${r(2)}</p>
<div class="glance">
<div><h4>Aggressive</h4><p>DLBCL.</p></div>
<div><h4>Indolent</h4><p>Follicular.</p></div>
<div><h4>Biopsy</h4><p>Excision/core.</p></div>
<div><h4>Score</h4><p>IPI.</p></div>
<div><h4>Treat</h4><p>R-CHOP.</p></div>
<div><h4>Check</h4><p>HBV before rituximab.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Hepatitis B is common — screen HBsAg and anti-HBc before rituximab and give antiviral prophylaxis if positive ${LB.loc()}. Distinguish lymphoma from TB with excision biopsy; R-CHOP is available at JDWNRH oncology or by referral ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>~90% of lymphomas; B-cell ~85%. DLBCL ~30–40%, follicular ~20% ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Clonal lymphocyte proliferation; t(14;18) BCL2 in follicular; MYC in Burkitt; infection-driven (EBV, HTLV-1, H. pylori, HCV) ${LB.exp()}.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Watch-and-wait criteria for follicular lymphoma and first-line regimen updates (Pola-R-CHP) vary.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Painless nodes, B symptoms, extranodal disease (gut, skin, CNS, bone), hepatosplenomegaly, cytopenias, SVC obstruction, cord compression.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Hodgkin lymphoma, TB, reactive nodes, metastatic carcinoma, sarcoidosis, CLL.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Excision/core biopsy with immunohistochemistry.</li><li>PET-CT staging; FBC, LDH, urate, renal/liver function, HIV, HBV, HCV.</li><li>Echo before anthracycline; LP/MRI if CNS risk.</li></ul>
` },

{ id: "staging", title: "IPI calculator", html: `
<p>Enter details: the tool gives IPI risk group.</p>
<div class="calc" data-calc="ipicalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>DLBCL: R-CHOP × 6 (± RT for bulk); CNS prophylaxis if high CNS-IPI; relapse — salvage + ASCT or CAR-T.${r(1)}</li><li>Follicular: watch and wait if low burden; rituximab ± chemotherapy if high burden/symptoms; RT for localised.${r(2)}</li><li>Gastric MALT: H. pylori eradication.</li><li>Burkitt: intensive regimens, TLS prevention.</li><li>HBV prophylaxis with rituximab; PCP prophylaxis per regimen.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("cyclophosphamide")}; ${dr("prednisolone")}; ${dr("allopurinol")}; rituximab, doxorubicin, vincristine (specialist, plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>HIV: ART with chemotherapy.</li><li>Older adults: R-mini-CHOP.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Rapidly enlarging neck mass, LDH high", "Urgent biopsy — DLBCL/Burkitt"],["Follicular lymphoma, small nodes, no symptoms", "Watch and wait"],["Jaundice after rituximab", "HBV reactivation"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>TLS, infection, cardiotoxicity, neuropathy, transformation of indolent lymphoma, second cancers.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Clinical review; imaging only if symptoms; survivorship.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Persistent lymphadenopathy", [F.s("Excision/core biopsy"), F.a, F.d("Aggressive (DLBCL) or indolent?"), F.b([["Aggressive", F.e("PET-CT, IPI, R-CHOP")], ["Indolent", F.e("Watch and wait or rituximab-based")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["FNA only", "Can't subtype", "Core/excision"],["Rituximab without HBV screen", "Fulminant hepatitis", "HBsAg/anti-HBc"],["Treating asymptomatic FL", "Toxicity", "Watch and wait"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest aggressive NHL?", "DLBCL.")}
${qa("Intern/MO", "Standard regimen?", "R-CHOP.")}
${qa("Specialist", "IPI factors?", "Age &gt; 60, raised LDH, ECOG ≥ 2, stage III–IV, &gt; 1 extranodal site.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Tilly H, et al. DLBCL: ESMO Clinical Practice Guidelines (PubMed 26314773) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/26314773/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">ESMO Diffuse large B-cell lymphoma guideline page (via search summary). <a href="https://www.esmo.org/Guidelines/Haematological-Malignancies/Diffuse-Large-B-Cell-Lymphoma" target="_blank" rel="noopener">ESMO</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["IPI, R-CHOP schedule, FL watch-and-wait", "<span class='warn'>Search summary</span>", "ESMO"],["IPI factors, GELF, HBV, MALT", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "ipicalc"]], "qc")}
` }
]
});
