/* Kaposiform haemangioendothelioma — NEW (batch N-443, 22 Dec 2026). Related: kasabach-merritt-phenomenon, infantile-haemangioma, vascular-malformations, thrombocytopenia-approach, cloves-syndrome, klippel-trenaunay-syndrome, lymphoedema, pik3ca-related-overgrowth, genetic-counselling, parkes-weber-syndrome. Sources (search summaries): VASCERN-VASCA diagnostic and management pathways for kaposiform haemangioendothelioma, 2025 (PubMed 41389323 and the Freiburg VASCA patient pathway — level V expert consensus by nominal group technique; sirolimus with corticosteroids first line, vincristine second line or additive where vital structures are compressed or the response is insufficient, cyclophosphamide and other chemotherapy third line, haematologist involvement for the Kasabach-Merritt phenomenon, surgery only when complete resection without mutilation is feasible, sirolimus trough 5–10 ng/mL); PMC6039087, PubMed 30002799, OJRD 10.1186/s13023-020-1320-1 (no consensus from prospective trials, retrospective case series, vincristine with steroids, European practice of vincristine with aspirin and ticlopidine); PubMed 23796341 (2013 consensus practice standards). The nature of the lesion and its distinction from infantile haemangioma, the severity of the coagulopathy, the harm of transfusing platelets for a number, the futility of propranolol, imaging and histology, and the fibrotic residuum after treatment recalled, marked. Calculator: khecalc. */
registerPage({
id: "kaposiform-haemangioendothelioma",
title: "Kaposiform haemangioendothelioma",
subtitle: "VASCERN-VASCA pathway and reviews (via search summary): a 2025 VASCERN-VASCA diagnostic and management pathway for kaposiform haemangioendothelioma represents level V evidence derived from expert consensus, built through face-to-face and web meetings using the nominal group technique by the Vascular Anomalies Working Group; the pathway gives a stepwise approach in which sirolimus with corticosteroids is the first-line option, vincristine is added as a second-line or additive agent if vital structures are compressed or the response is insufficient, and other chemotherapy such as cyclophosphamide is third line, with supportive treatment of the Kasabach-Merritt phenomenon involving a haematologist, surgery considered only when complete resection without mutilation is feasible, and a sirolimus target trough of 5–10 ng/mL; older literature is weaker, with one review noting that no consensus or guideline for therapy has been reached because of the lack of prospective trials and that different standard care suggestions are based on retrospective case series, while vincristine has been used in a substantial share of patients especially alongside steroids, and an older European standard has been vincristine combined with aspirin and ticlopidine; a 2013 consensus-derived practice standards plan for complicated disease also exists. Recalled: the lesion itself is what trips clinicians up — it is not a haemangioma, does not involute, and is typically a firm, deeply infiltrative, violaceous, indurated and painful plaque or mass that crosses tissue planes, most often on a limb, the trunk or the retroperitoneum, appearing in infancy; the defining danger is the Kasabach-Merritt phenomenon, a profound consumptive coagulopathy with platelet counts often below 25 and sometimes in single figures, low fibrinogen and raised D-dimer, which occurs in the majority of large or deep lesions and carries real mortality; the single commonest and most damaging mistake is to transfuse platelets for the low count, because the platelets are consumed within the lesion and transfusion enlarges it and worsens the coagulopathy, so platelets are given only for active bleeding or before a procedure, not for a number; the other error is to treat it as an infantile haemangioma with propranolol, which does not work here, or to biopsy or operate on a bleeding infiltrative lesion without controlling the coagulopathy first; MRI shows an ill-defined enhancing lesion with stranding of surrounding fat, and histology shows infiltrating spindled endothelial nodules that are lymphatic-marker positive; with sirolimus the outlook has changed substantially, but the lesion usually persists as a fibrotic plaque with residual pain and stiffness rather than disappearing.",
age: "Newborns, infants and children", specs: ["paeds","onc","derm"],
keywords: ["kaposiform haemangioendothelioma","kasabach-merritt phenomenon","consumptive coagulopathy infant","do not transfuse platelets","indurated violaceous infiltrative plaque","sirolimus first line","vincristine second line","not an infantile haemangioma"],
related: ["kasabach-merritt-phenomenon","infantile-haemangioma","vascular-malformations","thrombocytopenia-approach","cloves-syndrome","klippel-trenaunay-syndrome","lymphoedema","pik3ca-related-overgrowth","genetic-counselling","parkes-weber-syndrome"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A firm, violaceous, painful indurated plaque infiltrating across tissue planes in an infant, with a platelet count often below 25 and a low fibrinogen, is kaposiform haemangioendothelioma with the Kasabach-Merritt phenomenon — not an infantile haemangioma; platelets are consumed inside the lesion, so transfusing for a low number enlarges it and worsens the coagulopathy, and treatment is sirolimus with corticosteroids, with vincristine added for compression or poor response.${r(1,2)}</p>
<div class="glance">
<div><h4>Lesion</h4><p>Hard, infiltrative.</p></div>
<div><h4>Platelets</h4><p>Very low.</p></div>
<div><h4>Never</h4><p>Transfuse for a number.</p></div>
<div><h4>Not</h4><p>A haemangioma.</p></div>
<div><h4>First</h4><p>Sirolimus, steroids.</p></div>
<div><h4>Trough</h4><p>5-10 ng/mL.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, the most important message is not to transfuse platelets for a low count in this condition — they are consumed within the lesion and transfusion makes things worse. Give platelets only for active bleeding or immediately before a necessary procedure. ${dr("propranolol")}, which works for infantile haemangioma, does not work here. Refer early, since sirolimus has transformed outcomes ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare infiltrative vascular tumour of infancy; does not involute ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Infiltrating lymphatic-marker-positive spindled endothelial nodules trap and destroy platelets and consume fibrinogen, producing a profound localised consumptive coagulopathy.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Evidence is expert consensus only.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Firm, violaceous, indurated painful plaque or mass crossing tissue planes, often limb, trunk or retroperitoneum.</li><li>Kasabach-Merritt phenomenon: severe thrombocytopenia, low fibrinogen, raised D-dimer.</li><li>Infancy onset; no spontaneous involution.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Infantile haemangioma", "Proliferates then involutes; responds to propranolol"],["Tufted angioma", "Related lesion; milder, may also cause the coagulopathy"],["Soft tissue sarcoma", "Histology distinguishes"],["Venous malformation", "Compressible, no consumptive coagulopathy"],["Neonatal sepsis with disseminated intravascular coagulation", "Systemically unwell, no mass"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Full blood count, fibrinogen, D-dimer and coagulation screen.</li><li>MRI showing an ill-defined enhancing lesion with stranding of surrounding fat.</li><li>Biopsy only after the coagulopathy is considered and discussed with haematology.</li></ul>
` },

{ id: "staging", title: "Kaposiform haemangioendothelioma tool", html: `
<p>Enter platelet count, fibrinogen and lesion size: the tool sets out treatment and transfusion rules.</p>
<div class="calc" data-calc="khecalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Sirolimus with corticosteroids as first-line treatment, targeting a trough of 5-10 ng/mL.${r(1,2)}</li><li>Add vincristine if vital structures are compressed or the response is insufficient; cyclophosphamide or other chemotherapy third line.</li><li>Haematologist involvement for the coagulopathy; platelets only for active bleeding or before a procedure.</li><li>Surgery only where complete resection without mutilation is feasible.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("propranolol")} does not work here; ${dr("prednisolone")} or ${dr("methylprednisolone")} is used alongside sirolimus.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Retroperitoneal or intrathoracic lesions: higher mortality and harder monitoring.</li><li>Children after treatment: expect a fibrotic plaque with residual pain and stiffness.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Platelets 9 with no bleeding", "Do NOT transfuse for the number — it worsens the lesion"],["Diagnosed as haemangioma on propranolol", "Reassess: this lesion is firm, infiltrative and does not involute"],["Biopsy planned", "Correct coagulopathy and plan with haematology first"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Haemorrhage, airway or organ compression, chronic pain and contracture, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Weekly blood counts while unstable, then 3-monthly with sirolimus levels and imaging.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Infant with a firm infiltrative violaceous mass", [F.s("Full blood count, fibrinogen, D-dimer; MRI"), F.a, F.d("Severe thrombocytopenia with low fibrinogen?"), F.b([["Yes", F.e("Kaposiform haemangioendothelioma with Kasabach-Merritt: sirolimus and steroids, no platelet transfusion for a number")], ["No", F.e("Other vascular tumours and malformations")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Transfusing platelets for a low count", "Lesion enlarges, coagulopathy worsens", "Transfuse only for bleeding or a procedure"],["Using propranolol", "Ineffective, delays real treatment", "Recognise it is not a haemangioma"],["Biopsy without haematology input", "Severe bleeding", "Plan jointly"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Does it involute?", "No.")}
${qa("Intern/MO", "What is first-line treatment?", "Sirolimus with corticosteroids.")}
${qa("Specialist", "Why avoid platelet transfusion?", "Platelets are consumed within the lesion and transfusion enlarges it.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">VASCERN-VASCA diagnostic and management pathways for kaposiform haemangioendothelioma (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/41389323/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">VASCA patient pathway: kaposiform haemangioendothelioma (via search summary). <a href="https://uniklinik-freiburg.de/fileadmin/mediapool/09_zentren/FZSE/VASCA-Patient-Pathway-Kaposiform-Hemangioendothelioma_KHE.pdf" target="_blank" rel="noopener">VASCERN</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Stepwise treatment, sirolimus trough, surgical criteria, evidence level", "<span class='warn'>Search summary</span>", "VASCERN 2025"],["Lesion character and distinction from haemangioma, severity of coagulopathy, transfusion harm, residuum", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "khecalc"]], "qc")}
` }
]
});
