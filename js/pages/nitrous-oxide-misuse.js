/* Recreational nitrous oxide misuse — NEW (batch N-366, 22 Dec 2026). Related: subacute-combined-degeneration, vitamin-b12-deficiency, neuropathy-adult, substance-use-adult, volatile-substance-misuse, psychosis-adult, hallucinogen-dissociative-toxicity, vte-adult, ghb-toxicity, synthetic-cannabinoid-toxicity. Sources (search summaries): ABN guidance on N2O-induced subacute combined degeneration 2023 (B12, MMA, homocysteine normalise with abstinence + hydroxocobalamin); Practical Neurology 2023;23:222 (recognition, investigation, treatment); systematic review "Clinical manifestations and outcomes of chronic nitrous oxide misuse" 2022 (PubMed 35695047 — dose-dependent, functional B12 deficiency, need for research on B12/methionine); case series PubMed 39940065; Frontiers Neurol 2024 fneur.2024.1381938; PMC12066286, PMC11236749 (months to recover, residual symptoms; neuroprotective adjuncts; normal-B12 motor neuropathy case). Cylinders, symptoms, MRI, thrombosis, psychosis, frostbite recalled, marked. Calculator: n2ocalc. */
registerPage({
id: "nitrous-oxide-misuse",
title: "Recreational nitrous oxide misuse",
subtitle: "N2O oxidises the cobalt in B12, causing a functional B12 deficiency even when serum B12 is normal. Raised MMA and homocysteine help diagnosis. Harm is dose-dependent (via search summary). Consequences: subacute combined degeneration and neuropathy. Treatment: stop N2O and give hydroxocobalamin. Recovery takes months, often incomplete (ABN 2023 guidance). Recalled: Large cylinders; growing youth use; Paraesthesia, ataxia, leg weakness, falls; MRI: dorsal column \"inverted V\"; Also: venous thrombosis (homocysteine), psychosis, frostbite, barotrauma; Methionine supplementation is sometimes used;",
age: "Adolescents and young adults", specs: ["neuro","psych","emerg"],
keywords: ["nitrous oxide","laughing gas","whippets","nos cylinders","functional B12 deficiency","subacute combined degeneration","myelopathy","peripheral neuropathy","methylmalonic acid","homocysteine","hydroxocobalamin","thrombosis nitrous"],
related: ["subacute-combined-degeneration","vitamin-b12-deficiency","neuropathy-adult","substance-use-adult","volatile-substance-misuse","psychosis-adult","hallucinogen-dissociative-toxicity","vte-adult","ghb-toxicity","synthetic-cannabinoid-toxicity"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A young person with tingling feet and hands, unsteady walking or leg weakness who inhales "laughing gas" has nitrous oxide–induced B12 inactivation until proven otherwise — serum B12 can be normal, so check methylmalonic acid and homocysteine and an MRI of the spine, stop the gas completely and start hydroxocobalamin injections promptly; recovery takes months and may be incomplete, and heavy users are also at risk of blood clots, psychosis, frostbite from cylinders and falls.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Clue</h4><p>Tingling + ataxia.</p></div>
<div><h4>B12</h4><p>May be normal.</p></div>
<div><h4>Test</h4><p>MMA, homocysteine.</p></div>
<div><h4>Image</h4><p>MRI spine.</p></div>
<div><h4>Treat</h4><p>Stop + hydroxocobalamin.</p></div>
<div><h4>Also</h4><p>Clots, psychosis.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, recreational nitrous oxide is uncommon, but medical N2O exposure (repeated anaesthesia, dental) can unmask B12 deficiency in vegetarians — check B12 status in at-risk patients ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rising cause of myelopathy in young people in Europe (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Cobalt oxidation → methionine synthase failure → myelin damage, raised homocysteine.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Role of methionine; B12 dose/duration.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Paraesthesia, sensory ataxia, positive Romberg, weakness, Lhermitte, mood change.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>GBS, MS, cord compression, copper deficiency, dietary B12 deficiency.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FBC (macrocytosis), B12, folate, MMA, homocysteine, copper; MRI spine; nerve conduction.</li></ul>
` },

{ id: "staging", title: "N2O tool", html: `
<p>Enter details: the tool gives the plan.</p>
<div class="calc" data-calc="n2ocalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Abstinence, B12, rehabilitation, addiction support.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Hydroxocobalamin 1 mg IM (e.g. alternate days until no further improvement, then every 2 months — specialist); ${dr("vitamin_b12")}; ${dr("folic_acid")} after B12 started.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: fetal risk; urgent treatment.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Normal B12, high MMA, ataxia", "Functional deficiency — treat"],["DVT in young N2O user", "Anticoagulate; homocysteine"],["Relapse to use after improvement", "Addiction support; repeat assessment"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Permanent neurological deficit, VTE, psychosis, injuries.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Neurology/rehab; repeat MMA/homocysteine.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Neuropathy + N2O use", [F.s("B12, MMA, homocysteine, MRI"), F.a, F.d("Myelopathy/neuropathy?"), F.b([["Yes", F.e("Hydroxocobalamin, stop N2O, rehab")], ["No", F.e("Advice; monitor")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Reassured by normal B12", "Missed diagnosis", "Check MMA"],["Folate first", "Worsens neuro", "B12 first"],["Not asking about N2O", "Missed cause", "Ask directly"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Mechanism?", "Oxidises cobalt in B12.")}
${qa("Intern/MO", "Best tests?", "MMA and homocysteine.")}
${qa("Specialist", "MRI sign?", "Inverted V in dorsal columns.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ABN N2O SACD guidance 2023 (via search summary). <a href="https://cdn.ymaws.com/www.theabn.org/resource/collection/6750BAE6-4CBC-4DDB-A684-116E03BFE634/23-02-22_ABN_N2O_SACD.pdf" target="_blank" rel="noopener">ABN</a></li>
<li id="ref-2">Practical Neurology N2O review (via search summary). <a href="https://pn.bmj.com/content/practneurol/23/3/222.full.pdf" target="_blank" rel="noopener">BMJ</a></li>
<li id="ref-3">Chronic N2O misuse systematic review (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/35695047/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Mechanism, treatment", "<span class='warn'>Search summary</span>", "ABN/reviews"],["Dosing, MRI, thrombosis", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "n2ocalc"]], "qc")}
` }
]
});
