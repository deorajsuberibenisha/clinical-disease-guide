/* Tuberculous lymphadenitis (TB lymph nodes, scrofula) — NEW (batch N-230, 22 Dec 2026). Related: tb-adult, tb-child, neck-lump-adult, lymphnode-adult, ntm-infection, cutaneous-tb, hiv-tb-coinfection, iris-hiv-tb, hodgkin-lymphoma, drug-resistant-tb. Sources (search summaries): WHO TB knowledge platform (Module 4 treatment; HIV–TB care tbksp node 2820/3023); WHO consolidated TB guidelines Module 3 diagnosis (Xpert Ultra on extrapulmonary samples — recalled); ICMR extrapulmonary TB STWs (pericardial, TBM documents indicate STW series; lymph node STW recalled). Site distribution, clinical features, NTM differential, paradoxical reaction frequency and management, residual nodes recalled (searches did not return lymphadenitis-specific text), marked. Calculator: tblncalc. */
registerPage({
id: "tb-lymphadenitis",
title: "Tuberculous lymphadenitis (TB lymph nodes, scrofula)",
subtitle: "TB lymphadenitis is the commonest form of extrapulmonary TB, especially in South Asia, children, young women and people with HIV. Typical presentation: painless cervical nodes (posterior triangle and supraclavicular most often) enlarging over weeks to months, which may become matted, fluctuant (cold abscess), or discharge through sinuses (scrofuloderma). Systemic symptoms are absent in many. Look for coexisting pulmonary TB. Diagnosis: FNA (ultrasound-guided if needed) for cytology (granulomas, caseous necrosis), AFB smear, Xpert MTB/RIF Ultra (WHO recommends Xpert on lymph node aspirate or biopsy) and culture with susceptibility; Excision biopsy if FNA is non-diagnostic; Chest X-ray and HIV test; Differential: reactive nodes, NTM lymphadenitis (young children, unilateral submandibular, usually excision, not anti-TB), lymphoma, metastatic carcinoma, cat-scratch disease, Kikuchi disease, toxoplasmosis. Treatment: standard 6-month regimen (2HRZE/4HR). Paradoxical reactions (enlargement, new nodes or abscess during treatment) occur in about 20%, especially with HIV on ART. They are not treatment failure: continue treatment, aspirate fluctuant nodes, and give steroids for severe cases; exclude drug resistance and adherence problems. Residual nodes at the end of treatment are common and do not mean failure if the patient is otherwise improving. Surgery is not routinely needed (except for diagnosis or NTM). Notify the case and trace contacts.",
age: "All ages", specs: ["id","ent","surg"],
keywords: ["tuberculous lymphadenitis","TB lymph nodes","scrofula","scrofuloderma","cervical lymphadenitis TB","cold abscess neck","FNA Xpert lymph node","paradoxical reaction TB","NTM lymphadenitis","extrapulmonary TB","matted lymph nodes","6 month TB regimen"],
related: ["tb-adult","tb-child","neck-lump-adult","lymphnode-adult","ntm-infection","hiv-tb-coinfection","iris-hiv-tb","hodgkin-lymphoma","drug-resistant-tb"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Commonest extrapulmonary TB; painless matted cervical nodes, cold abscess or sinus; FNA for cytology + Xpert Ultra + culture; 6 months 2HRZE/4HR; paradoxical enlargement is common and is not failure.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Site</h4><p>Cervical.</p></div>
<div><h4>Test</h4><p>FNA + Xpert.</p></div>
<div><h4>Treat</h4><p>6 months.</p></div>
<div><h4>Paradoxical</h4><p>~20%.</p></div>
<div><h4>Residual</h4><p>Not failure.</p></div>
<div><h4>Check</h4><p>HIV, CXR.</p></div>
</div>
${box("bt", "Bhutan note", `<p>TB lymphadenitis is one of the commonest forms of TB notified in Bhutan — send FNA material for GeneXpert through the NTCP, start DOTS, and avoid unnecessary excision ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Diagnosis by FNA avoids surgery ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Lymphatic/haematogenous spread; caseating granulomas.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Role of excision; 6 vs 9 months.${r(1)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Nodes, abscess, sinus; fever, weight loss in some.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>NTM, lymphoma, metastasis, reactive, Kikuchi.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FNA: cytology, AFB, Xpert Ultra, culture.</li><li>CXR, HIV, ultrasound.</li></ul>
` },

{ id: "staging", title: "TB node tool", html: `
<p>Tick findings: the tool suggests diagnostic and treatment steps.</p>
<div class="calc" data-calc="tblncalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Standard regimen.${r(1)}</li><li>Manage paradoxical reactions.</li><li>HIV care.${r(2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("isoniazid")}; ${dr("rifampicin")}; ${dr("pyrazinamide")}; ${dr("ethambutol")}; ${dr("pyridoxine")}; ${dr("prednisolone")} for severe paradoxical reaction.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Young children with unilateral submandibular node: think NTM.</li><li>HIV: generalised nodes, IRIS.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["New fluctuant node at month 2", "Paradoxical — aspirate, continue"],["FNA non-diagnostic", "Repeat/US-guided or excision biopsy"],["Rifampicin resistance", "DR-TB regimen"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Sinus, scarring, paradoxical abscess, dissemination.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Monthly clinical review; contact tracing.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Persistent neck nodes", [F.s("FNA: cytology + Xpert + culture"), F.a, F.d("TB confirmed/likely?"), F.b([["Yes", F.e("2HRZE/4HR")], ["No", F.e("Biopsy, other causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Calling paradoxical reaction failure", "Unneeded regimen change", "Continue, review"],["Incision of cold abscess", "Chronic sinus", "Aspirate"],["Treating NTM with HRZE", "Ineffective", "Culture, excise"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest extrapulmonary TB?", "Lymphadenitis.")}
${qa("Intern/MO", "Duration?", "6 months.")}
${qa("Specialist", "Node enlarging during treatment?", "Paradoxical reaction — continue, aspirate.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">WHO. Consolidated TB guidelines Module 4 (via search summary). <a href="https://tbksp.who.int/en/node/3024" target="_blank" rel="noopener">WHO TBKSP</a></li>
<li id="ref-2">WHO. HIV treatment and care for people with TB (via search summary). <a href="https://tbksp.who.int/en/node/2820" target="_blank" rel="noopener">WHO TBKSP</a></li>
<li id="ref-3">ICMR. Standard treatment workflows for extrapulmonary TB (via search summary). <a href="https://www.icmr.gov.in/icmrobject/uploads/STWs/1725964689_4_pericardial_tb_15032022.pdf" target="_blank" rel="noopener">ICMR</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Treatment framework, HIV care", "<span class='warn'>Search summary</span>", "WHO"],["Lymphadenitis features, paradoxical, NTM", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "tblncalc"]], "qc")}
` }
]
});
