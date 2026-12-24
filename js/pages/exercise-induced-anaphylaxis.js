/* Exercise-induced and food-dependent exercise-induced anaphylaxis — NEW (batch N-327, 22 Dec 2026). Related: anaphylaxis-adult, anaphylaxis-child, food-allergy, urticaria, chronic-inducible-urticaria, allergy-testing, asthma-adult, coeliac-malabsorption, pollen-food-syndrome, allergen-immunotherapy. Sources (search summaries): FDEIA review (J Asthma Allergy 2021; PMC8068513 — definition; latency 1–4 h; management varies, avoid food vs separate timing; survey of 43 patients); omega-5 gliadin case report and cofactors (PMC12043355); Sci Rep 2022 (s41598-022-25368-y); CMAJ case review (reduce combinations of exposures); interaction of foods, NSAIDs and exercise (PubMed 29889141); AAAAI omega-5 gliadin multicentre 132 adults. Specific IgE, auto-injector, partner, NSAID avoidance, antihistamine limits recalled, marked. Calculator: eiacalc. */
registerPage({
id: "exercise-induced-anaphylaxis",
title: "Exercise-induced and food-dependent exercise-induced anaphylaxis",
subtitle: "Anaphylaxis triggered by exercise, often only when exercise follows a specific food within a few hours (FDEIA) (via search summary). Triggers (via search summary): wheat omega-5 gliadin is commonest; latency 1–4 hours; other cofactors are NSAIDs, alcohol, stress and tiredness, which matter in up to 30% of anaphylaxis. Diagnosis (via search summary): negative tests do not exclude it; combined food-exercise challenge only in specialist settings. Management (via search summary): no standard approach; either avoid the food or separate food from exercise. Recalled: Specific IgE to omega-5 gliadin (Tri a 19); Adrenaline auto-injector, exercise with a partner, and stop at the first symptoms; Avoid NSAIDs before exercise; Antihistamines do not reliably prevent attacks;",
age: "Adolescents and adults", specs: ["medicine","emerg","resp"],
keywords: ["exercise-induced anaphylaxis","food-dependent exercise-induced anaphylaxis","wheat omega-5 gliadin","cofactor anaphylaxis NSAID alcohol","anaphylaxis during sport","Tri a 19 IgE","urticaria during exercise","adrenaline auto-injector athlete","exercise after meal collapse","negative allergy tests anaphylaxis","separate food and exercise","idiopathic anaphylaxis workup"],
related: ["anaphylaxis-adult","anaphylaxis-child","food-allergy","urticaria","chronic-inducible-urticaria","allergy-testing","asthma-adult","coeliac-malabsorption","pollen-food-syndrome","allergen-immunotherapy"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Itching, hives, breathlessness or collapse during exercise — especially within a few hours of eating wheat or after NSAIDs or alcohol — suggests exercise-induced or food-dependent exercise-induced anaphylaxis: treat with IM adrenaline, test for omega-5 gliadin and other food IgE, and advise avoiding the food (or separating it from exercise by several hours), avoiding NSAIDs before exercise, carrying adrenaline and exercising with a partner.${r(1,2,3)}</p>
<div class="glance">
<div><h4>When</h4><p>During exercise.</p></div>
<div><h4>Food</h4><p>Wheat (ω5-gliadin).</p></div>
<div><h4>Cofactors</h4><p>NSAID, alcohol.</p></div>
<div><h4>Latency</h4><p>1–4 h.</p></div>
<div><h4>Treat</h4><p>IM adrenaline.</p></div>
<div><h4>Prevent</h4><p>Separate/avoid.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, adrenaline ampoules are available in all health facilities; auto-injectors may need importing — teach ampoule-and-syringe use; specific IgE tests may need sending out ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Uncommon but probably underdiagnosed ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Exercise increases gut permeability and allergen absorption; mast cell threshold lowered.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Avoidance vs timing strategy.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Pruritus, urticaria, angioedema, wheeze, GI upset, hypotension, collapse.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Exercise-induced bronchoconstriction, cholinergic urticaria, arrhythmia, vasovagal, heat illness.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Tryptase within 1–4 h, food sIgE (ω5-gliadin), skin tests, supervised challenge (specialist).</li></ul>
` },

{ id: "staging", title: "EIA tool", html: `
<p>Enter details: the tool assesses likelihood.</p>
<div class="calc" data-calc="eiacalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Acute anaphylaxis care; cofactor avoidance.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("adrenaline_im")}; ${dr("cetirizine")} (adjunct only); ${dr("salbutamol")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Athletes: emergency plan with coach.</li><li>Children: school action plan.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Collapse on run after bread + ibuprofen", "FDEIA: adrenaline; ω5-gliadin IgE"],["Tests negative, recurrent episodes", "Specialist challenge"],["Wheeze only on exercise", "Exercise-induced bronchoconstriction"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Fatal anaphylaxis, exercise avoidance.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Allergy clinic; action plan review yearly.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Anaphylaxis during exercise", [F.s("Adrenaline; tryptase"), F.a, F.d("Food/NSAID within 4 h?"), F.b([["Yes", F.e("FDEIA: test, avoid/separate")], ["No", F.e("EIA: modify exercise, partner")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelled asthma", "No adrenaline", "Ask about hives"],["Relying on antihistamine", "Fails", "Carry adrenaline"],["Ignoring NSAIDs", "Cofactor", "Avoid pre-exercise"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest food?", "Wheat.")}
${qa("Intern/MO", "Allergen component?", "Omega-5 gliadin.")}
${qa("Specialist", "Cofactors?", "NSAIDs, alcohol, stress.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">FDEIA review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8068513/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Foods, NSAIDs and exercise in anaphylaxis (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/29889141/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">Omega-5 gliadin and cofactors (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12043355/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Triggers, management options", "<span class='warn'>Search summary</span>", "Reviews"],["Tests, prevention", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "eiacalc"]], "qc")}
` }
]
});
