/* Schnitzler syndrome — NEW (batch N-304, 22 Dec 2026). Related: urticaria, mgus, waldenstrom-macroglobulinaemia, amyloidosis, periodic-fever-child, adult-onset-still-disease, vasculitis-adult, fever-unknown-origin, chronic-inducible-urticaria, non-hodgkin-lymphoma. Sources (search summaries): Simon A et al. Schnitzler's syndrome: diagnosis, treatment, and follow-up (Allergy 2013, PubMed 23480774 — Strasbourg criteria; anakinra first-line with QoL impact or persistent inflammation); de Koning HD review (Orphanet J Rare Dis 2010); case reports (rapid response, relapse on stopping). Probable criteria, rash character, alternatives, lymphoproliferative risk recalled, marked. Calculator: schnitzlercalc. */
registerPage({
id: "schnitzler-syndrome",
title: "Schnitzler syndrome",
subtitle: "A rare acquired autoinflammatory disorder of later adulthood: chronic urticarial rash plus a monoclonal IgM (rarely IgG) gammopathy (via search summary). Strasbourg criteria (via search summary): Obligate: chronic urticarial rash and monoclonal IgM or IgG; Minor: recurrent fever, abnormal bone remodelling (bone pain, sclerosis on imaging), neutrophilic dermal infiltrate on biopsy, leukocytosis, raised CRP; Definite: IgM plus 2 minor, or IgG plus 3 minor. Probable: IgM plus 1, or IgG plus 2 (recalled); Clinical: the rash is usually non-itchy or mildly itchy and does not respond to antihistamines (recalled). Also arthralgia, lymphadenopathy, fatigue. Treatment (via search summary; 2013 expert consensus): anakinra (IL-1 blockade) is first line when quality of life is affected or inflammation persists, with dramatic, rapid response; symptoms recur on stopping. Recalled: canakinumab or rilonacept alternatives; colchicine or NSAIDs for mild disease. Monitoring: about 15–20% develop lymphoproliferative disease (Waldenström, lymphoma) (recalled), so follow the paraprotein and screen for AA amyloidosis.",
age: "Adults (median ~50s)", specs: ["rheum","derm","onc"],
keywords: ["Schnitzler syndrome","chronic urticarial rash IgM paraprotein","Strasbourg criteria","monoclonal gammopathy urticaria fever","autoinflammatory syndrome adult","anakinra IL-1 blockade","neutrophilic urticarial dermatosis","bone pain osteosclerosis urticaria","Waldenström macroglobulinaemia risk","AA amyloidosis autoinflammatory","antihistamine-resistant urticaria","canakinumab"],
related: ["urticaria","mgus","waldenstrom-macroglobulinaemia","amyloidosis","periodic-fever-child","adult-onset-still-disease","vasculitis-adult","fever-unknown-origin","chronic-inducible-urticaria","non-hodgkin-lymphoma"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">An older adult with chronic urticarial rash that doesn't respond to antihistamines, plus fever, bone pain, raised CRP and an IgM paraprotein, has Schnitzler syndrome until proven otherwise — apply the Strasbourg criteria (skin biopsy, bone imaging), treat with anakinra (dramatic response), and follow the paraprotein lifelong for Waldenström/lymphoma and amyloidosis.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Rash</h4><p>Urticarial.</p></div>
<div><h4>Paraprotein</h4><p>IgM.</p></div>
<div><h4>Inflammation</h4><p>Fever, CRP.</p></div>
<div><h4>Criteria</h4><p>Strasbourg.</p></div>
<div><h4>Treat</h4><p>Anakinra.</p></div>
<div><h4>Watch</h4><p>Lymphoma.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, serum protein electrophoresis is available at JDWNRH; anakinra is not routinely available — refer, and use colchicine/NSAIDs for mild disease meanwhile ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare, underdiagnosed ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>IL-1-driven autoinflammation (link to gammopathy unclear).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Criteria vs clinical judgement.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Rash, fever, bone pain, arthralgia, lymphadenopathy.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Chronic urticaria, urticarial vasculitis, AOSD, CAPS, Waldenström.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>SPEP/immunofixation, CRP, FBC, skin biopsy, bone scan/MRI, haematology review.</li></ul>
` },

{ id: "staging", title: "Strasbourg tool", html: `
<p>Tick criteria: the tool classifies.</p>
<div class="calc" data-calc="schnitzlercalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>IL-1 blockade; monitoring.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Anakinra (specialist); ${dr("colchicine")}; ${dr("ibuprofen")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Elderly: infection risk on IL-1 blockade.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Urticaria unresponsive to high-dose antihistamines + fever", "SPEP"],["Rising IgM, lymphadenopathy", "Haematology — lymphoma work-up"],["Proteinuria", "AA amyloidosis"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Lymphoproliferative disease, AA amyloidosis, anaemia.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Paraprotein and CRP every 6–12 months.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Chronic urticaria + systemic symptoms", [F.s("SPEP/immunofixation"), F.a, F.d("IgM/IgG paraprotein?"), F.b([["Yes", F.e("Strasbourg criteria; anakinra")], ["No", F.e("Other urticaria causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Endless antihistamines", "Missed diagnosis", "Check SPEP"],["No haematology follow-up", "Missed lymphoma", "Monitor"],["Stopping anakinra", "Relapse", "Continue"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Paraprotein type?", "IgM (usually).")}
${qa("Intern/MO", "Criteria?", "Strasbourg.")}
${qa("Specialist", "First-line therapy?", "Anakinra.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Simon A et al. Schnitzler's syndrome (Allergy 2013) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/23480774/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">de Koning HD. Schnitzler syndrome review (via search summary). <a href="https://link.springer.com/content/pdf/10.1186/1750-1172-5-38.pdf" target="_blank" rel="noopener">OJRD</a></li>
<li id="ref-3">Schnitzler syndrome review (via search summary). <a href="https://link.springer.com/article/10.1186/2045-7022-4-41" target="_blank" rel="noopener">CTA</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Criteria, anakinra", "<span class='warn'>Search summary</span>", "Consensus 2013"],["Probable criteria, risks", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "schnitzlercalc"]], "qc")}
` }
]
});
