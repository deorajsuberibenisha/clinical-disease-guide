/* Kaposi sarcoma — NEW (batch N-180, 22 Dec 2026). Related: hiv-adult, hiv-child, soft-tissue-sarcoma, liver-transplant-recipient, kidney-transplant-adult, oral-lesions, iris-hiv-tb, lymphnode-adult, palliative-care. Sources (search summaries): WHO Guidelines on the treatment of skin and oral HIV-associated conditions (2014, NCBI Books whohivskor ch4; BIGG listing): conditional recommendation, paclitaxel or pegylated liposomal doxorubicin for HIV-associated KS (low-quality evidence); chemotherapy only after histopathological confirmation (23–42% of clinical diagnoses not KS); ABV (vincristine, bleomycin, doxorubicin) or BV where first-line unavailable; oral etoposide; avoid chemo in first trimester. Cochrane CD003256.pub2 (2014): no clear difference among liposomal doxorubicin, daunorubicin and paclitaxel on ART; paclitaxel vs PLD single trial 49 participants; moderate quality. NCI-2022-04732 / NCT05411237 trial PLD vs paclitaxel in resource-limited settings. ACTG TIS staging, KS-IRIS, steroids worsen KS, transplant — reduce immunosuppression, switch to sirolimus, local therapy recalled, marked. Calculator: kscheck. */
registerPage({
id: "kaposi-sarcoma",
title: "Kaposi sarcoma",
subtitle: "Kaposi sarcoma is a vascular tumour caused by human herpesvirus 8 (KSHV). Most cases are HIV-associated (AIDS-defining), and other forms are classic (older Mediterranean men), endemic African, and iatrogenic (transplant). It presents as purple macules, plaques or nodules on the skin, mouth and legs, and may involve the lymph nodes, gut or lungs. Confirm by biopsy, since 23–42% of clinical diagnoses are wrong. ART is the foundation of treatment. WHO conditionally recommends paclitaxel or pegylated liposomal doxorubicin for severe or progressive disease.",
age: "Adults with HIV; transplant recipients; older men (classic)", specs: ["id","onc","derm"],
keywords: ["Kaposi sarcoma","KS","HHV-8","KSHV","AIDS-defining","purple skin nodules","oral Kaposi","pulmonary Kaposi","IRIS Kaposi","paclitaxel","liposomal doxorubicin","transplant Kaposi"],
related: ["hiv-adult","hiv-child","soft-tissue-sarcoma","liver-transplant-recipient","kidney-transplant-adult","oral-lesions","iris-hiv-tb","lymphnode-adult","palliative-care"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Confirm by biopsy before chemotherapy;${r(1)} ART for all; paclitaxel or PLD for severe/progressive disease;${r(1)} chemo agents perform similarly on ART.${r(2)}</p>
<div class="glance">
<div><h4>Cause</h4><p>HHV-8.</p></div>
<div><h4>Look</h4><p>Purple lesions.</p></div>
<div><h4>Biopsy</h4><p>Always.</p></div>
<div><h4>Base</h4><p>ART.</p></div>
<div><h4>Severe</h4><p>Paclitaxel/PLD.</p></div>
<div><h4>Avoid</h4><p>Steroids if possible.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Any purple skin or palate lesion in a person living with HIV: biopsy, start/optimise ART promptly and refer to oncology at JDWNRH ${LB.loc()}. Check palate and feet at every HIV visit ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Commonest HIV-associated cancer in sub-Saharan Africa; incidence fell sharply with ART ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>HHV-8 infects endothelial cells; immunosuppression permits angioproliferation; HHV-8 also causes multicentric Castleman disease and primary effusion lymphoma.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Chemotherapy choice depends on availability; ACTG staging vs simple severity grading.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Painless purple/brown macules → plaques → nodules (legs, face, palate, genitals), lymphoedema, GI bleeding, cough/haemoptysis/effusion (pulmonary — poor prognosis).</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Bacillary angiomatosis, pyogenic granuloma, haemangioma, dermatofibroma, lymphoma, melanoma.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Skin/oral biopsy (LANA-1 staining).${r(1)}</li><li>CD4, HIV viral load; CXR (± bronchoscopy), stool occult blood/endoscopy if symptoms.</li></ul>
` },

{ id: "staging", title: "KS severity tool", html: `
<p>Tick features: the tool suggests a treatment tier.</p>
<div class="calc" data-calc="kscheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>All HIV-associated: start ART immediately; ART alone for limited cutaneous disease.</li><li>Advanced (extensive skin, oedema, visceral) or progressive: paclitaxel or PLD + ART.${r(1)}</li><li>Alternatives where unavailable: ABV/BV, oral etoposide.${r(1)}</li><li>Local: radiotherapy, intralesional vinblastine, cryotherapy.</li><li>Transplant: reduce immunosuppression, switch to mTOR inhibitor.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>ART (see HIV chapter); paclitaxel, liposomal doxorubicin (specialist, plain text); ${dr("cotrimoxazole")} prophylaxis per CD4.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: avoid chemotherapy in first trimester.${r(1)}</li><li>Children with HIV: lymphadenopathic KS.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["KS worsens 6 weeks after ART start", "KS-IRIS — continue ART, chemotherapy"],["Steroids needed for other reason", "Use cautiously — worsen KS"],["Kidney transplant patient with new purple nodules", "Biopsy; reduce immunosuppression"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Lymphoedema, ulceration, bleeding, respiratory failure, IRIS.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Lesion photographs/counts, viral load, CD4.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Purple lesion in person with HIV", [F.s("Biopsy; CD4/VL; CXR"), F.a, F.d("Extensive/visceral?"), F.b([["Yes", F.e("ART + paclitaxel or PLD")], ["No", F.e("ART ± local therapy")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating without biopsy", "23–42% misdiagnosed", "Histology"],["Delaying ART", "Progression", "Start promptly"],["Not examining palate", "Missed lesions", "Oral exam"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Causative virus?", "HHV-8 (KSHV).")}
${qa("Intern/MO", "Mainstay of HIV-KS therapy?", "ART.")}
${qa("Specialist", "WHO first-line chemo?", "Paclitaxel or pegylated liposomal doxorubicin.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">WHO. Guidelines on treatment of skin and oral HIV-associated conditions 2014 (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/n/whohivskor/ch4" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">Cochrane. Treatment of severe or progressive Kaposi's sarcoma in HIV-infected adults (CD003256.pub2) (via search summary). <a href="https://cochranelibrary.com/cdsr/doi/10.1002/14651858.CD003256.pub2" target="_blank" rel="noopener">Cochrane</a></li>
<li id="ref-3">NCI trial: paclitaxel or liposomal doxorubicin for HIV-positive persons with KS (via search summary). <a href="https://www.cancer.gov/clinicaltrials/NCI-2022-04732" target="_blank" rel="noopener">NCI</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Biopsy, paclitaxel/PLD, alternatives, Cochrane", "<span class='warn'>Search summary</span>", "WHO/Cochrane"],["Staging, IRIS, transplant", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "kscheck"]], "qc")}
` }
]
});
