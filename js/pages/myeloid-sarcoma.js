/* Myeloid sarcoma (granulocytic sarcoma, chloroma) — NEW (batch N-333, 22 Dec 2026). Related: acute-myeloid-leukaemia, myelodysplastic-syndromes, chronic-myeloid-leukaemia, chronic-myelomonocytic-leukaemia, leukaemia-lymphoma, cord-compression-adult, non-hodgkin-lymphoma, idiopathic-orbital-inflammation, febrile-neutropenia, tumour-lysis-syndrome. Sources (search summaries): Myeloid sarcoma reviews (Ann Hematol 2023 'more and less than a distinct entity' — molecular/cytogenetic analysis of MS tissue; systemic treatment for all as AML progression common; PMC10345021; PMC3573418 Yilmaz 2013; PMC3875275 — biopsy, up to 30% not green, systemic chemo first-line, local therapy if persistent; isolated → AML median 7 months; PubMed 33213985 'eAML' terminology). Sites, genetic associations, lymphoma misdiagnosis, transplant recalled, marked. Calculator: mscalc. */
registerPage({
id: "myeloid-sarcoma",
title: "Myeloid sarcoma (granulocytic sarcoma, chloroma)",
subtitle: "A tumour mass of myeloid blasts outside the bone marrow, usually with AML and rarely isolated (via search summary). Diagnosis (via search summary): Biopsy with molecular and cytogenetic analysis; Up to 30% are not green; \"Isolated\" if the marrow is negative; isolated cases usually progress to AML within months (median ~7); Treatment (via search summary): Systemic AML-type chemotherapy for all patients, including isolated disease; Radiotherapy or surgery for persistent masses or urgent compression; Recalled: Common sites: skin (leukaemia cutis), orbit, bone, lymph nodes, CNS, spine; Associated with t(8;21), inv(16), monocytic AML and CML/MDS transformation; Often misdiagnosed as lymphoma (CD34, CD117, MPO stains); Allogeneic transplant per AML risk;",
age: "Any age; children and adults with AML", specs: ["onc","medicine"],
keywords: ["myeloid sarcoma","granulocytic sarcoma","chloroma","extramedullary AML","leukaemia cutis","isolated myeloid sarcoma","orbital mass leukaemia","MPO CD117 immunohistochemistry","t(8;21) extramedullary","blast crisis extramedullary","AML induction chemotherapy","spinal cord compression leukaemia"],
related: ["acute-myeloid-leukaemia","myelodysplastic-syndromes","chronic-myeloid-leukaemia","chronic-myelomonocytic-leukaemia","leukaemia-lymphoma","cord-compression-adult","non-hodgkin-lymphoma","idiopathic-orbital-inflammation","febrile-neutropenia","tumour-lysis-syndrome"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A soft-tissue, skin, orbital or bone mass in someone with AML, MDS or CML — or in an otherwise well person whose biopsy shows myeloid blasts — is myeloid sarcoma: confirm with immunohistochemistry (MPO, CD117, CD34) and genetics, assess the marrow, and treat as AML with systemic induction chemotherapy (even if isolated), adding radiotherapy for residual or compressive masses and transplant according to AML risk.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Mass</h4><p>Extramedullary blasts.</p></div>
<div><h4>Sites</h4><p>Skin, orbit, bone.</p></div>
<div><h4>Stains</h4><p>MPO, CD117.</p></div>
<div><h4>Treat</h4><p>As AML.</p></div>
<div><h4>Isolated</h4><p>Still systemic.</p></div>
<div><h4>Local</h4><p>RT if needed.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, immunohistochemistry for myeloid markers may need referral; AML treatment is through referral abroad — avoid delay by sending biopsy blocks early ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>In 2–8% of AML (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Myeloid blasts home to tissues via adhesion molecules (CD56).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Terminology; role of local therapy.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Mass, skin nodules, proptosis, bone pain, cord compression, gum infiltration.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Lymphoma (DLBCL, lymphoblastic), small round cell tumours, histiocytic sarcoma.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Biopsy + IHC + cytogenetics/NGS, FBC, film, marrow, PET-CT, LP if CNS signs.</li></ul>
` },

{ id: "staging", title: "Myeloid sarcoma tool", html: `
<p>Enter details: the tool suggests a pathway.</p>
<div class="calc" data-calc="mscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>AML-directed therapy.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Cytarabine-based induction (specialist); ${dr("allopurinol")}; ${dr("dexamethasone")} for cord compression.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: orbit/skull common.</li><li>Post-transplant relapse: may present as isolated mass.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Isolated mass, normal marrow", "Still give AML chemotherapy"],["Cord compression", "Dexamethasone, urgent RT/surgery"],["Mass after transplant", "Relapse workup"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Compression, progression to AML, relapse.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Haematology; marrow and imaging per protocol.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Mass with myeloid blasts", [F.s("IHC, genetics, marrow"), F.a, F.d("Compression/emergency?"), F.b([["Yes", F.e("Steroids + RT, then AML chemo")], ["No", F.e("AML induction ± RT later")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Called lymphoma", "Wrong therapy", "Myeloid stains"],["Local therapy only", "AML follows", "Systemic chemo"],["Ignoring marrow", "Mis-staging", "Marrow biopsy"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Other name?", "Chloroma.")}
${qa("Intern/MO", "Key stain?", "MPO/CD117.")}
${qa("Specialist", "Isolated disease treatment?", "AML-type chemotherapy.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Myeloid sarcoma review 2023 (via search summary). <a href="https://link.springer.com/10.1007/s00277-023-05288-1" target="_blank" rel="noopener">Springer</a></li>
<li id="ref-2">Myeloid sarcoma review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3875275/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Extramedullary AML tumour (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/33213985/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Diagnosis, treatment", "<span class='warn'>Search summary</span>", "Reviews"],["Sites, genetics", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "mscalc"]], "qc")}
` }
]
});
