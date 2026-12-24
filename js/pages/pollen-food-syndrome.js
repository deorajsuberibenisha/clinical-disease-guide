/* Pollen food syndrome (oral allergy syndrome) — NEW (batch N-327, 22 Dec 2026). Related: allergic-rhinitis, food-allergy, anaphylaxis-adult, allergy-testing, allergen-immunotherapy, latex-allergy, eosinophilic-oesophagitis, urticaria, exercise-induced-anaphylaxis, allergic-conjunctivitis. Sources (search summaries): Pollen-food syndrome review (PMC4479449 — usually local, rare systemic, increasing anaphylaxis reports); Curr Treat Options Allergy 2015 (s40521-015-0045-1 — PR-10 heat/pepsin labile, LTP stable and severe); birch pollen-related food allergy (PubMed 21251701 — 73% of 225 birch-allergic had food allergy; apple, hazelnut; OAS main presentation); LTP in peel (Utrecht thesis); GPnotebook oral birch allergy (occasional systemic reactions). Diagnosis, management, auto-injector criteria, soy, immunotherapy effect recalled, marked. Calculator: pfscalc. */
registerPage({
id: "pollen-food-syndrome",
title: "Pollen food syndrome (oral allergy syndrome)",
subtitle: "Itching and swelling of the lips, mouth and throat within minutes of eating raw fruit, vegetables or nuts, in people with pollen allergy, from cross-reacting proteins (via search summary). Allergens (via search summary): Birch PR-10 (Bet v 1-like) proteins are heat- and pepsin-labile, so reactions are usually local and cooked food is often tolerated; Lipid transfer proteins (LTP, in peel; Mediterranean) are stable and cause more systemic reactions; 73% of birch-allergic people in one study had food allergy (apple, hazelnut); Systemic reactions are occasional but increasing; Recalled: Diagnosis is clinical, supported by component testing; Avoid the raw trigger; peeling or cooking often helps; Antihistamine for local symptoms; Adrenaline auto-injector if there are systemic features, LTP, or reactions to peanut, tree nuts or soy (Gly m 4 in soy milk); Birch immunotherapy has inconsistent effect on food symptoms;",
age: "Adolescents and adults with hay fever", specs: ["medicine","ent"],
keywords: ["pollen food syndrome","oral allergy syndrome","itchy mouth raw apple","birch pollen cross reactivity","Bet v 1 PR-10","lipid transfer protein allergy","cooked fruit tolerated","hazelnut apple allergy hay fever","component resolved diagnostics","soy milk Gly m 4 reaction","lip swelling raw vegetables","systemic reaction LTP"],
related: ["allergic-rhinitis","food-allergy","anaphylaxis-adult","allergy-testing","allergen-immunotherapy","latex-allergy","eosinophilic-oesophagitis","urticaria","exercise-induced-anaphylaxis","allergic-conjunctivitis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Itchy mouth, lips or throat within minutes of raw apple, cherry, carrot or hazelnut in someone with hay fever is pollen food syndrome — usually mild because birch-related proteins are destroyed by cooking and digestion; advise avoiding the raw trigger (cooked or peeled often fine), give antihistamine, and prescribe adrenaline only if systemic symptoms, LTP sensitisation, or peanut/nut/soy-milk reactions.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Who</h4><p>Hay fever.</p></div>
<div><h4>Food</h4><p>Raw fruit/nuts.</p></div>
<div><h4>Symptom</h4><p>Itchy mouth.</p></div>
<div><h4>PR-10</h4><p>Heat-labile.</p></div>
<div><h4>LTP</h4><p>More severe.</p></div>
<div><h4>Advice</h4><p>Cook/peel.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, pollen allergy (pine, grass) is common in spring; most mouth-itch reactions to raw fruit are mild; component testing needs referral ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Commonest food allergy in adults in northern Europe (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Pollen-sensitised IgE cross-reacts with homologous plant food proteins.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Who needs an auto-injector.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Oral pruritus, lip/tongue swelling, throat tightness; rarely urticaria, wheeze, anaphylaxis.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Primary food allergy (storage proteins), LTP syndrome, contact irritation, angioedema.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Skin prick (fresh fruit prick-to-prick), components (Bet v 1, Pru p 3 LTP, Ara h 8 vs Ara h 2).</li></ul>
` },

{ id: "staging", title: "PFS tool", html: `
<p>Enter details: the tool estimates risk.</p>
<div class="calc" data-calc="pfscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Avoid raw triggers; risk-based adrenaline.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("cetirizine")}; ${dr("adrenaline_im")} if systemic risk.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Peanut Ara h 8 only: usually mild.</li><li>Soy milk in birch-allergic: can be systemic.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Mouth itch with raw apple only", "Avoid raw; cooked OK"],["Throat tightness + hives with peach", "Consider LTP; adrenaline"],["Reaction to large soy smoothie", "Gly m 4; auto-injector"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Rare anaphylaxis; dietary restriction.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>As needed; allergy review if systemic.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Mouth itch with raw plant food", [F.s("History: pollen allergy?"), F.a, F.d("Systemic features or LTP?"), F.b([["Yes", F.e("Allergy clinic; adrenaline")], ["No", F.e("Avoid raw; antihistamine")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Banning all fruit", "Poor diet", "Cooked often fine"],["Missing LTP", "Severe reactions", "Components"],["Ignoring soy milk", "Systemic", "Warn"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Typical trigger?", "Raw apple.")}
${qa("Intern/MO", "Why cooked tolerated?", "PR-10 heat-labile.")}
${qa("Specialist", "Severe-risk protein?", "LTP.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Pollen food syndrome review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4479449/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Birch pollen-related food allergy (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/21251701/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">Plant food allergens review (via search summary). <a href="https://rd.springer.com/content/pdf/10.1007/s40521-015-0045-1.pdf" target="_blank" rel="noopener">Springer</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Allergens, risk", "<span class='warn'>Search summary</span>", "Reviews"],["Management, auto-injector", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "pfscalc"]], "qc")}
` }
]
});
