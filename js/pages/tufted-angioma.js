/* Tufted angioma — NEW (batch N-451, 22 Dec 2026). Related: kasabach-merritt-phenomenon, kaposiform-haemangioendothelioma, infantile-haemangioma, vascular-malformations, thrombocytopenia-approach, klippel-trenaunay-syndrome, pik3ca-related-overgrowth, lymphoedema, skin-cancer, genetic-counselling. Sources (search summaries): PMC5428202, PMC5453004, PMC4538165, PMC4078199 and a Siriraj Medical Journal single-centre series (Kasabach-Merritt phenomenon as a life-threatening platelet-consuming coagulopathy tied mainly to kaposiform haemangioendothelioma and less often to tufted angioma; vincristine with steroids and surgery; a case treated with steroids, vincristine, surgery and propranolol over 18 months with vincristine plus propranolol added after surgery; propranolol with prednisolone apparently effective; sirolimus as salvage for recalcitrant disease; a French newborn case in which vincristine and corticosteroid failed and sirolimus gave a fast and impressive response); NCT02110069 trial record comparing sirolimus with vincristine for high-risk kaposiform haemangioendothelioma including tufted angioma, listed as terminated. The clinical appearance and the lesions it is mistaken for, the mandatory blood count and coagulation screen, the harm of transfusing platelets without bleeding, the unreliability of spontaneous regression and of propranolol alone, and the histology recalled, marked. Calculator: tacalc. */
registerPage({
id: "tufted-angioma",
title: "Tufted angioma",
subtitle: "Case reports, series and a trial record (via search summary): Kasabach-Merritt phenomenon is a life-threatening platelet-consuming coagulopathy tied mainly to kaposiform haemangioendothelioma and, less often, to tufted angioma; vincristine is one of the older options used alongside steroids and surgery, and one case report describes a one-year-old with the phenomenon from a tufted angioma treated with steroids, vincristine, surgery and propranolol over 18 months, the combination of vincristine and propranolol being introduced after surgery to improve a severely low platelet count; a Thai single-centre series suggested that the combination of propranolol and prednisolone seems to be effective, and that sirolimus may be considered for salvage therapy for disease recalcitrant to standard treatment, especially in cases secondary to kaposiform haemangioendothelioma; in a French newborn case the usual treatment of vincristine and corticosteroid was ineffective and life was compromised, and sirolimus was administered with a fast and impressive response; a trial comparing sirolimus with vincristine for high-risk kaposiform haemangioendothelioma, which also included tufted angioma as a high-risk entity, is listed as terminated with results not found; propranolol, vincristine and sirolimus are all used, often in combination or sequence, the authors call for larger studies, and management of tufted angioma is extrapolated largely from kaposiform haemangioendothelioma. Recalled: the lesion itself is usually unremarkable to look at and that is the trap — a dusky red to violaceous, firm, indurated plaque or patch, often on the neck, shoulder, trunk or thigh, that may be tender, sweaty and covered with fine hair, growing slowly over months and frequently mistaken for a bruise, a port-wine stain or an infantile haemangioma, from which it differs by being firm and indurated rather than soft and compressible and by not following the proliferation-then-involution course; the single thing that must be done when the lesion is recognised is a full blood count with platelets and a coagulation screen, because the Kasabach-Merritt phenomenon is a consumptive coagulopathy with profound thrombocytopenia, often below 25, with low fibrinogen and raised D-dimer, and it can appear suddenly in a lesion that has been stable; a crucial and often-repeated error is to transfuse platelets for the low count without an active bleed, which feeds the lesion and worsens the consumption, so platelets are given only for bleeding or before a procedure; the lesion does not regress reliably, unlike an infantile haemangioma, so propranolol alone is less dependable here than in that condition, and many children need a sequence of treatments; histologically the tufted appearance gives the name, with discrete cannonball lobules of capillaries scattered through the dermis, and the condition sits on a continuum with kaposiform haemangioendothelioma.",
age: "Infants and young children, sometimes adults", specs: ["derm","paeds","onc"],
keywords: ["tufted angioma","kasabach-merritt phenomenon","firm indurated violaceous plaque in an infant","consumptive coagulopathy with vascular tumour","do not transfuse platelets without bleeding","sirolimus for vascular tumour","cannonball lobules histology","mistaken for bruise or haemangioma"],
related: ["kasabach-merritt-phenomenon","kaposiform-haemangioendothelioma","infantile-haemangioma","vascular-malformations","thrombocytopenia-approach","klippel-trenaunay-syndrome","pik3ca-related-overgrowth","lymphoedema","skin-cancer","genetic-counselling"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A firm, indurated, dusky violaceous plaque on the neck, shoulder, trunk or thigh of an infant, often tender, sweaty and faintly hairy, is a tufted angioma — send a full blood count and coagulation screen at once, because Kasabach-Merritt phenomenon can appear suddenly; and do NOT transfuse platelets for a low count without bleeding, since that feeds the lesion and worsens the consumption.${r(1,2)}</p>
<div class="glance">
<div><h4>Feel</h4><p>Firm, indurated.</p></div>
<div><h4>Colour</h4><p>Dusky violaceous.</p></div>
<div><h4>Check</h4><p>Platelets, fibrinogen.</p></div>
<div><h4>Platelets</h4><p>Only if bleeding.</p></div>
<div><h4>Course</h4><p>Not self-limiting.</p></div>
<div><h4>Salvage</h4><p>Sirolimus.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, any firm indurated violaceous plaque in an infant needs a full blood count with platelets, fibrinogen and D-dimer before anything else — this is not a bruise. Withhold platelet transfusion unless there is bleeding or a procedure is planned. ${dr("propranolol")} with ${dr("prednisolone")} is a reasonable first combination, with referral for vincristine or sirolimus if the coagulopathy persists ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare vascular tumour on a continuum with kaposiform haemangioendothelioma ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Abnormal lobular capillary proliferation traps and consumes platelets and fibrinogen, producing the Kasabach-Merritt phenomenon.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Which treatment to use first; evidence is extrapolated from kaposiform haemangioendothelioma.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Firm, indurated, dusky red to violaceous plaque or patch, often on neck, shoulder, trunk or thigh; may be tender, sweaty and covered with fine hair.</li><li>Slow growth over months; does NOT proliferate then involute like an infantile haemangioma.</li><li>Kasabach-Merritt phenomenon with profound thrombocytopenia, low fibrinogen and raised D-dimer, sometimes appearing suddenly in a stable lesion.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Kaposiform haemangioendothelioma", "On the same continuum; deeper, more aggressive"],["Infantile haemangioma", "Soft, compressible, proliferates then involutes"],["Port-wine stain", "Flat, does not indurate"],["Bruise or non-accidental injury", "Resolves; no persistent induration"],["Soft tissue sarcoma", "Imaging and biopsy"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Full blood count with platelets, fibrinogen and D-dimer at presentation and whenever the lesion changes.</li><li>Ultrasound or magnetic resonance imaging to define extent.</li><li>Biopsy where the diagnosis is unclear, showing discrete cannonball lobules of capillaries in the dermis.</li></ul>
` },

{ id: "staging", title: "Tufted angioma tool", html: `
<p>Enter platelet count and fibrinogen, and note features: the tool grades the coagulopathy and sets treatment.</p>
<div class="calc" data-calc="tacalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>${dr("propranolol")} with ${dr("prednisolone")} as an initial combination.${r(1,2)}</li><li>Vincristine alongside steroids, with surgery where the lesion is resectable.</li><li>Sirolimus as salvage for disease recalcitrant to standard treatment; reported responses have been rapid.</li><li>Give platelets ONLY for active bleeding or before a procedure.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Many children need a sequence or combination of treatments; propranolol alone is less dependable here than in infantile haemangioma.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Neonates: the coagulopathy can be life-threatening and needs urgent referral.</li><li>Adults: lesions occur but rarely cause the coagulopathy.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Platelets below 25 without bleeding", "Do not transfuse; treat the lesion"],["No response to steroids and vincristine", "Consider sirolimus"],["Sudden change in a stable lesion", "Repeat the blood count and coagulation screen"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Life-threatening haemorrhage, disseminated intravascular coagulation, pain and functional loss, residual fibrosis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Blood count and coagulation monitoring during treatment, then periodic review; lesions do not reliably regress.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Firm indurated violaceous plaque in an infant", [F.s("Full blood count, fibrinogen and D-dimer; imaging; biopsy if unclear"), F.a, F.d("Thrombocytopenia with low fibrinogen?"), F.b([["Yes", F.e("Kasabach-Merritt phenomenon: urgent treatment, no platelets unless bleeding")], ["No", F.e("Monitor the lesion and repeat the count if it changes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Transfusing platelets for the number", "Feeds the lesion and worsens consumption", "Transfuse only for bleeding or a procedure"],["Calling it an infantile haemangioma", "Expecting involution that will not come", "It is firm and indurated"],["No coagulation screen", "Coagulopathy missed", "Check at presentation and on change"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which coagulopathy complicates it?", "Kasabach-Merritt phenomenon.")}
${qa("Intern/MO", "When are platelets given?", "Only for active bleeding or before a procedure.")}
${qa("Specialist", "Which drug is used as salvage?", "Sirolimus.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Kasabach-Merritt phenomenon in tufted angioma: case report and review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5428202" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Sirolimus for Kasabach-Merritt phenomenon (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4538165" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Association with the phenomenon, treatment options and sequences, series and case responses, terminated trial", "<span class='warn'>Search summary</span>", "Case reports/series"],["Clinical appearance and mimics, mandatory coagulation screen, harm of platelet transfusion, lack of reliable regression, histology", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "tacalc"]], "qc")}
` }
]
});
