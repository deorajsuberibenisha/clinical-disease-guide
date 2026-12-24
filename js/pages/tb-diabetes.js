/* TB and diabetes comorbidity — NEW (batch N-286, 22 Dec 2026). Related: tb-adult, dm-adult, latent-tb-infection, hba1c-interpretation, insulin-therapy-adult, neuropathy-adult, drug-resistant-tb, att-hepatotoxicity, ckd-adult, malnutrition-older. Sources (search summaries): WHO/The Union Collaborative framework for care and control of TB and diabetes (2011): three objectives incl. bidirectional screening; WHO Global TB Report 2021 featured topic TB-diabetes; WHO 2022 Framework for collaborative action on TB and comorbidities; Harries AD, et al. Diabetes mellitus and tuberculosis: programmatic management issues (IJTLD 2015; PubMed 26162352; yield 1.9–35%). Threefold risk (Jeon & Murray 2008), drug interactions, glycaemic management and extension rules recalled, marked. Calculator: tbdmcalc. */
registerPage({
id: "tb-diabetes",
title: "TB and diabetes comorbidity",
subtitle: "Diabetes roughly triples the risk of active TB (recalled). TB with diabetes causes slower sputum conversion, more treatment failure, death and relapse. TB and its drugs also worsen glycaemic control: rifampicin induces the metabolism of sulfonylureas and DPP-4 inhibitors, and infection causes stress hyperglycaemia. WHO collaborative framework (2011, via search summary): establish collaboration mechanisms; detect and manage TB in people with diabetes; detect and manage diabetes in people with TB (bidirectional screening). Diabetes yield among TB patients ranges from 1.9% to 35% by setting. The 2022 WHO framework for collaborative action on TB and comorbidities extends this. Practice points (recalled): Screen every TB patient for diabetes at diagnosis (HbA1c, or fasting or random glucose). TB-related hyperglycaemia can be transient, so repeat HbA1c after 3 months; Screen people with diabetes for TB symptoms at each visit (cough over 2 weeks, fever, weight loss, night sweats); chest X-ray where available; Treat TB with the standard regimen. Monitor closely: sputum at 2 months; consider extending treatment if conversion is delayed (expert opinion). Give pyridoxine with isoniazid (higher neuropathy risk in diabetes); Glycaemic control: metformin is first line (watch for lactic acidosis with renal impairment and for GI intolerance with TB drugs). Insulin is preferred for severe hyperglycaemia, very ill or underweight patients. Rifampicin lowers sulfonylurea, pioglitazone and DPP-4 levels; avoid relying on them. Rifampicin has little effect on insulin or metformin; Diabetic nephropathy: adjust ethambutol and pyrazinamide dosing; Latent TB: consider TB preventive treatment in people with diabetes who are contacts; Joint care: integrated clinics, nutrition support, adherence;",
age: "Adults", specs: ["id","endo","resp"],
keywords: ["TB diabetes comorbidity","bidirectional screening TB diabetes","WHO collaborative framework TB diabetes","diabetes triples TB risk","HbA1c screening TB patients","rifampicin sulfonylurea interaction","metformin insulin TB","delayed sputum conversion diabetes","pyridoxine isoniazid neuropathy diabetes","transient hyperglycaemia TB","TB preventive treatment diabetes","integrated TB diabetes clinic"],
related: ["tb-adult","dm-adult","latent-tb-infection","hba1c-interpretation","insulin-therapy-adult","neuropathy-adult","drug-resistant-tb","att-hepatotoxicity","ckd-adult","malnutrition-older"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Diabetes triples TB risk and worsens TB outcomes — screen all TB patients for diabetes (HbA1c, repeat at 3 months for transient hyperglycaemia) and people with diabetes for TB symptoms; treat TB with standard regimens plus pyridoxine and close sputum monitoring, control glucose with metformin or insulin (rifampicin reduces sulfonylurea/DPP-4 effect), adjust for renal function and run joint care.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Risk</h4><p>~3×.</p></div>
<div><h4>Screen</h4><p>Both ways.</p></div>
<div><h4>Glucose</h4><p>Metformin/insulin.</p></div>
<div><h4>Interaction</h4><p>Rifampicin.</p></div>
<div><h4>Neuropathy</h4><p>Pyridoxine.</p></div>
<div><h4>Monitor</h4><p>2-month sputum.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan's rising diabetes prevalence and ongoing TB transmission make bidirectional screening important — check HbA1c or glucose for every TB patient registered under the National TB Control Programme and ask diabetes clinic attendees about cough and weight loss ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Converging epidemics ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Hyperglycaemia impairs macrophage and T-cell function.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Screening test choice; extending TB treatment.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Often more cavitary, lower-lobe disease; higher bacillary load.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Diabetic foot/lung infections, malignancy.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>HbA1c, glucose, creatinine, sputum Xpert/culture, CXR.</li></ul>
` },

{ id: "staging", title: "TB–diabetes co-management tool", html: `
<p>Enter HbA1c and features: the tool suggests management.</p>
<div class="calc" data-calc="tbdmcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Standard ATT, glucose control, monitoring.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("rifampicin")}; ${dr("isoniazid")}; ${dr("pyridoxine")}; ${dr("metformin")}; ${dr("insulin_nph")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>CKD: dose adjust.</li><li>MDR-TB: linezolid neuropathy risk.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["HbA1c 11% at TB diagnosis, thin", "Insulin"],["Glucose worsening on gliclazide after rifampicin", "Switch to insulin/metformin"],["Sputum positive at 2 months", "Check adherence, DST, consider extension"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Treatment failure, relapse, death, neuropathy.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Monthly glucose, HbA1c at 3 months, sputum.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("TB diagnosed", [F.s("HbA1c/glucose"), F.a, F.d("Diabetes?"), F.b([["Yes", F.e("Standard ATT + pyridoxine; metformin/insulin")], ["No", F.e("Repeat if borderline at 3 months")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Ignoring rifampicin interaction", "Hyperglycaemia", "Use insulin/metformin"],["No screening", "Missed diabetes", "Bidirectional"],["Labelling transient hyperglycaemia as diabetes", "Overtreatment", "Repeat at 3 months"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Diabetes effect on TB risk?", "About threefold.")}
${qa("Intern/MO", "Drug interaction?", "Rifampicin lowers sulfonylureas/DPP-4i.")}
${qa("Specialist", "Why pyridoxine?", "Isoniazid neuropathy risk higher in diabetes.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">WHO. TB–diabetes featured topic (Global TB Report 2021) (via search summary). <a href="https://www.who.int/publications/digital/global-tuberculosis-report-2021/featured-topics/tb-diabetes" target="_blank" rel="noopener">WHO</a></li>
<li id="ref-2">Harries AD, et al. DM and TB programmatic issues (2015) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/26162352/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">Jeon CY, Murray MB. Diabetes increases TB risk (PLoS Med 2008) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/18630984/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Framework, bidirectional screening", "<span class='warn'>Search summary</span>", "WHO"],["Risk, interactions, glucose management", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "tbdmcalc"]], "qc")}
` }
]
});
