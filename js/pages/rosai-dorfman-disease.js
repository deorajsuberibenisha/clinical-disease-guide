/* Rosai–Dorfman disease — NEW (batch N-301, 22 Dec 2026). Related: langerhans-cell-histiocytosis, lymphnode-adult, neck-lump-adult, non-hodgkin-lymphoma, hodgkin-lymphoma, igg4-related-disease, tb-lymphadenitis, haemophagocytic-lymphohistiocytosis, kikuchi-fujimoto-disease, castleman-disease. Sources (search summaries): Abla O et al. Consensus recommendations for RDD (Blood 2018, PMC6024636 — rare non-LCH; first multidisciplinary consensus; most cases observed or treated locally; refractory/multifocal morbidity; > 10% RDD morphology for neoplasia-associated); PMC4680514 / PMC3608083 / DermNet (S100+, CD68+, CD1a−, emperipolesis hallmark); Mayo series (median 7 months to diagnosis); review (many need no treatment; surgery mainstay symptomatic; tertiary referral). Extranodal frequency, MAPK mutations and systemic agents recalled, marked. Calculator: rddcalc. */
registerPage({
id: "rosai-dorfman-disease",
title: "Rosai–Dorfman disease",
subtitle: "A rare non-Langerhans cell histiocytosis with accumulation of activated histiocytes (via search summary; Abla et al., Blood 2018 consensus). Classic presentation: massive painless bilateral cervical lymphadenopathy with fever, raised ESR, polyclonal hypergammaglobulinaemia and anaemia in children and young adults (\"sinus histiocytosis with massive lymphadenopathy\"). Extranodal disease occurs in about 40% (recalled): skin, nasal sinuses, orbit, bone, CNS (dural masses mimicking meningioma), kidney and airway. Pathology (via search summary): large histiocytes that are S100 positive, CD68 positive and CD1a negative, with emperipolesis (engulfed intact lymphocytes or plasma cells). Some carry MAPK pathway mutations (KRAS, MAP2K1, recalled). It may be associated with IgG4-related disease, autoimmune disease or lymphoma. Management (via search summary): many patients need no treatment; observation suits uncomplicated nodal or cutaneous disease, as spontaneous remission is common. Surgical resection is the mainstay for symptomatic unifocal disease. Treatment for refractory or multifocal disease (recalled): corticosteroids, radiotherapy, sirolimus, methotrexate or 6-mercaptopurine, cladribine or cytarabine, and MEK inhibitors when MAPK-mutated. Refer to a tertiary centre.",
age: "Children and young adults (any age)", specs: ["onc","medicine"],
keywords: ["Rosai-Dorfman disease","sinus histiocytosis massive lymphadenopathy","emperipolesis","S100 positive CD1a negative histiocytes","non-Langerhans histiocytosis","painless bilateral cervical lymphadenopathy child","extranodal Rosai-Dorfman skin orbit CNS","dural mass meningioma mimic","polyclonal hypergammaglobulinaemia","MAPK KRAS MEK inhibitor histiocytosis","observation spontaneous remission","Blood 2018 consensus histiocytosis"],
related: ["langerhans-cell-histiocytosis","lymphnode-adult","neck-lump-adult","non-hodgkin-lymphoma","hodgkin-lymphoma","igg4-related-disease","tb-lymphadenitis","haemophagocytic-lymphohistiocytosis","kikuchi-fujimoto-disease","castleman-disease"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Massive painless bilateral neck lymphadenopathy with fever, raised ESR and hypergammaglobulinaemia in a child or young adult suggests Rosai–Dorfman disease — biopsy shows S100+/CD68+/CD1a− histiocytes with emperipolesis; observe uncomplicated disease (often remits), resect symptomatic unifocal lesions, and refer multifocal or organ-threatening disease to a histiocytosis centre for steroids, sirolimus, chemotherapy or MEK inhibitors.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Nodes</h4><p>Massive, painless.</p></div>
<div><h4>Hallmark</h4><p>Emperipolesis.</p></div>
<div><h4>IHC</h4><p>S100+, CD1a−.</p></div>
<div><h4>Extranodal</h4><p>~40%.</p></div>
<div><h4>Often</h4><p>Observe.</p></div>
<div><h4>Refractory</h4><p>Tertiary centre.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, massive neck nodes are usually TB or lymphoma — biopsy with histology, culture and GeneXpert; S100/CD1a immunohistochemistry may require referral of blocks abroad ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare (~100 new US cases/year, recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Clonal (MAPK) or reactive histiocyte proliferation.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Best systemic therapy.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Neck masses, fever, night sweats, extranodal symptoms (proptosis, nasal obstruction, skin nodules).</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Lymphoma, TB, LCH, IgG4-RD, Castleman, Kikuchi.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Excision biopsy with IHC, FBC, ESR, immunoglobulins, PET-CT, MRI brain/orbit if indicated.</li></ul>
` },

{ id: "staging", title: "Rosai–Dorfman tool", html: `
<p>Tick findings: the tool suggests management intensity.</p>
<div class="calc" data-calc="rddcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Observation, surgery, systemic therapy.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("prednisolone")}; ${dr("dexamethasone")}; ${dr("methotrexate")}; sirolimus; cladribine.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: observation common.</li><li>CNS disease: surgery ± radiotherapy.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Huge neck nodes, airway compromise", "Steroids, surgery, urgent ENT"],["Dural mass like meningioma", "Resection; histology"],["Relapsing multifocal disease", "MAPK testing; MEK inhibitor/chemo"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Airway obstruction, organ dysfunction, autoimmune cytopenias.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Clinical and imaging surveillance.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Massive painless lymphadenopathy", [F.s("Excision biopsy + IHC"), F.a, F.d("S100+, CD1a−, emperipolesis?"), F.b([["Yes", F.e("RDD — stage, observe/treat")], ["No", F.e("Lymphoma/TB/other pathway")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelled lymphoma", "Unneeded chemo", "IHC review"],["Overtreating", "Toxicity", "Observe uncomplicated"],["Missing extranodal disease", "Organ damage", "Stage fully"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Histological hallmark?", "Emperipolesis.")}
${qa("Intern/MO", "IHC pattern?", "S100+, CD68+, CD1a−.")}
${qa("Specialist", "Targeted therapy?", "MEK inhibitors (MAPK-mutated).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Abla O et al. RDD consensus (Blood 2018) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6024636/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">RDD review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4680514/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">DermNet. RDD pathology (via search summary). <a href="https://pro.dermnetnz.org/topics/rosai-dorfman-disease-pathology" target="_blank" rel="noopener">DermNet</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Pathology, observation, surgery", "<span class='warn'>Search summary</span>", "Consensus, reviews"],["Extranodal rates, systemic therapy", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "rddcalc"]], "qc")}
` }
]
});
