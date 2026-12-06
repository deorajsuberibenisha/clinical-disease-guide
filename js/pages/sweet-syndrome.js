/* Sweet syndrome (acute febrile neutrophilic dermatosis). NEW disease (batch N-66, 6 Dec 2026).
   Source read: Merck Manual Professional, Acute Febrile Neutrophilic Dermatosis (Julia Benedetti, full review Sept 2026: classical (infection,
   IBD/autoimmune, pregnancy, vaccination), cancer-associated (~20%, AML, MDS; often precedes), drug-induced (G-CSF commonest; minocycline,
   co-trimoxazole, anticancer, antiseizure, azathioprine, abacavir, furosemide, hydralazine, NSAIDs, OCP, retinoids); VEXAS in older men;
   women 30–60; children 5–8%; fever with tender oedematous red-violet papules/plaques on face, neck, upper limbs, dorsal hands;
   pseudovesicular; pathergy; crops; eye, joint, organ involvement rare; diagnosis — both major criteria plus ≥ 2 minor (fever > 38 °C,
   associated condition/drug, excellent response to steroids or KI, raised ESR/CRP, leucocytosis/neutrophilia); biopsy; prednisone
   0.5–1.5 mg/kg daily tapered over 3 weeks; colchicine 0.5 mg tds or potassium iodide 300 mg tds; dapsone etc. for refractory).
   Single source. */
(function () {
const D = (id, t) => `<a href="#/fdb/${id}">${t}</a>`;
registerPage({
id: "sweet-syndrome",
title: "Sweet Syndrome (Acute Febrile Neutrophilic Dermatosis)",
subtitle: "Sudden fever with painful, swollen red-purple plaques on the face, neck and hands — dramatically steroid-responsive. One in five has an underlying cancer, usually a blood cancer, so always check the blood count.",
age: "Adults (women 30–60); older men; rarely children", specs: ["derm", "onc", "medicine"],
keywords: ["Sweet syndrome", "acute febrile neutrophilic dermatosis", "painful red plaques fever", "neutrophilic dermatosis", "paraneoplastic rash", "G-CSF rash", "VEXAS"],
related: ["pyoderma-gangrenosum", "erythema-nodosum", "myelodysplastic-syndromes", "leukaemia-lymphoma", "ssti-adult"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Tender, oedematous red-violet papules and plaques with fever and a dense neutrophil infiltrate; about 20% have an underlying cancer ${r(1)}.</p>
<div class="glance"><div><h4>Look</h4><p>Painful plaques on face, neck, upper limbs, backs of hands; may look blistered ${r(1)}.</p></div><div><h4>Causes</h4><p>Infection, IBD, pregnancy, drugs (G-CSF), blood cancers ${r(1)}.</p></div><div><h4>Confirm</h4><p>Skin biopsy; FBC, ESR/CRP ${r(1)}.</p></div><div><h4>Treat</h4><p>${D("prednisolone", "Prednisolone")} 0.5–1.5 mg/kg/day tapered over 3 weeks ${r(1)}.</p></div></div>
${box("bt", "Bhutan note", `<p>Often misdiagnosed as cellulitis and treated with repeated antibiotics. Fever plus tender plaques that do not respond to antibiotics — biopsy and check the blood count. ${D("dapsone", "Dapsone")} (NEML) is an option for refractory cases.</p>${LB.loc()}`)}` },
{ id: "overview", title: "Types", html: `${tbl(["Type", "Examples"], [["Classical", "After respiratory or GI infection, IBD/autoimmune disease, pregnancy, vaccination " + r(1)], ["Cancer-associated (~20%)", "AML, myelodysplastic syndromes; rash may precede the cancer " + r(1)], ["Drug-induced", "G-CSF (commonest), minocycline, co-trimoxazole, anticancer and antiseizure drugs, others " + r(1)], ["VEXAS", "Older men with relapsing Sweet syndrome, cytopenias, macrocytosis " + r(1)]])}` },
{ id: "patho", title: "What happens", html: `${F.chart("Sweet syndrome", [F.s("Trigger (infection, drug, cancer)"), F.a, F.d("IL-1, IL-17, interferon-γ"), F.a, F.e("Dermal oedema + neutrophils → painful plaques, fever")])}` },
{ id: "conflicts", title: "Where guidance differs", html: `<p>Single source read; steroids are first line, with colchicine or potassium iodide as alternatives ${r(1)}.</p>` },
{ id: "presentation", title: "Diagnostic criteria", html: `${tbl(["Criteria", "Details"], [["Major (both)", "Abrupt painful red plaques or nodules; neutrophilic dermal infiltrate on biopsy " + r(1)], ["Minor (≥ 2)", "Fever > 38 °C; associated condition or drug; excellent response to steroids or potassium iodide; raised ESR, CRP, leucocytosis or neutrophilia " + r(1)]])}<h3>The typical patient</h3><p>A 45-year-old woman develops fever and painful red plaques on her neck and hands a week after a sore throat. CRP is high, FBC shows neutrophilia. Biopsy, then prednisolone 0.5–1 mg/kg tapered over 3 weeks; she improves within days ${r(1)}.</p>` },
{ id: "ddx", title: "What else it could be", html: `${tbl(["Condition", "Clue (Merck)"], [["Cellulitis", "Single area, responds to antibiotics"], ["Erythema multiforme", "Target lesions"], ["Erythema nodosum", "Shin nodules (subcutaneous Sweet can mimic)"], ["Pyoderma gangrenosum", "Ulcer with undermined edge"], ["Subacute cutaneous lupus", "Annular scaly plaques, ANA/Ro"]])}` },
{ id: "invest", title: "Investigations", html: `<ul><li>Skin biopsy ${r(1)}.</li><li>FBC with film, ESR, CRP ${r(1)}.</li><li>Look for a cause: infection screen, drug history, IBD; repeat blood counts for haematologic cancer ${r(1)}.</li></ul>` },
{ id: "staging", title: "Criteria counter", html: `<div class="calc" data-calc="sweetcrit"></div>` },
{ id: "manage", title: "Treatment", html: `<ol><li>Systemic glucocorticoid: prednisone/${D("prednisolone", "prednisolone")} 0.5–1.5 mg/kg once daily tapered over 3 weeks ${r(1)}.</li><li>Treat the cause; stop the offending drug ${r(1)}.</li><li>Alternatives: ${D("colchicine", "colchicine")} 0.5 mg three times daily or potassium iodide 300 mg three times daily ${r(1)}.</li><li>Antipyretics ${r(1)}.</li><li>Refractory: dapsone, indometacin, clofazimine, ciclosporin; localised: potent topical or intralesional steroid ${r(1)}.</li></ol>` },
{ id: "drugs", title: "Medicines (NEML 2025)", html: `${tbl(["Medicine", "NEML"], [[D("prednisolone", "Prednisolone"), "Listed"], [D("dapsone", "Dapsone"), "50 mg tablet"], [D("colchicine", "Colchicine"), "Check stock"]])}` },
{ id: "populations", title: "Special groups", html: `<ul><li>Pregnancy: classical form ${r(1)}.</li><li>Children: 5–8% of cases ${r(1)}.</li><li>Older men with relapses and cytopenias: VEXAS ${r(1)}.</li></ul>` },
{ id: "scenarios", title: "Clinical scenarios", html: `${tbl(["Scenario", "Action"], [["Sweet syndrome with anaemia and low platelets", "Bone marrow assessment (MDS/AML)"]])}` },
{ id: "complications", title: "Complications", html: `<ul><li>Eye (conjunctivitis, episcleritis), joints, rarely lungs, bone, kidney, liver ${r(1)}.</li></ul>` },
{ id: "followup", title: "Follow-up", html: `<ul><li>Repeat FBC over months — the rash may precede a blood cancer ${r(1)}.</li></ul>` },
{ id: "flows", title: "Flowchart", html: `${F.chart("Fever + painful plaques", [F.s("Biopsy, FBC, CRP"), F.a, F.d("Criteria met?"), F.a, F.ok("Prednisolone taper; find cause; follow FBC")])}` },
{ id: "pearls", title: "Pearls and pitfalls", html: `${tbl(["Mistake", "Better"], [["Repeated antibiotics for 'cellulitis'", "Biopsy non-responding plaques"]])}` },
{ id: "qbank", title: "Question bank", html: `${qa("Intern/MO", "What fraction of Sweet syndrome is cancer-associated?", "About 20%, mostly haematologic (AML, MDS).")}` },
{ id: "refs", title: "References", html: `<ol><li id="ref-1">Benedetti J. Acute Febrile Neutrophilic Dermatosis. Merck Manual Professional Version, full review September 2026. <a href="https://www.merckmanuals.com/professional/dermatologic-disorders/hypersensitivity-and-reactive-skin-disorders/acute-febrile-neutrophilic-dermatosis" target="_blank" rel="noopener">merckmanuals.com</a></li></ol>` },
{ id: "qc", title: "Quality check", html: `${tbl(["Check", "Result"], [["Content and doses", "<span class='pass'>Merck</span>"], ["Second source", "<span class='unv'>Single source</span>"]], "qc")}` }
]
});
})();
