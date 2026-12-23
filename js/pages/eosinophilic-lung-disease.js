/* Eosinophilic pneumonias (Löffler, acute and chronic eosinophilic pneumonia) — NEW (batch N-172, 22 Dec 2026). Related: hypereosinophilic-syndrome, abpa, asthma-adult, strongyloidiasis, worms-child, vasculitis-adult, ards-adult, ild-adult, filariasis-lymphoedema. Sources (search summaries): Eosinophilic lung diseases reviews (PMC5794373, PubMed 27514599, PMC11070545, PMC3485750): secondary EP mostly drugs/toxins, also parasites, fungi; BAL eosinophils &gt; 25% diagnostic, biopsy rarely needed; prior steroids lower BAL %. StatPearls: drugs — phenytoin, ampicillin, nitrofurantoin, ranitidine, paracetamol, iodides. AMBOSS: Löffler — Ascaris, hookworm, Strongyloides; ~30% idiopathic; self-limiting within a month; CEP more in women, atopy/asthma. Frontiers Med 2024: AEP fever, bilateral infiltrates, hypoxaemia, mimics ARDS; linked to smoking. Steroid dosing/duration, CEP relapse, photographic negative of pulmonary oedema, TPE (DEC) recalled, marked. Calculator: eplcheck. */
registerPage({
id: "eosinophilic-lung-disease",
title: "Eosinophilic pneumonias (Löffler, acute and chronic eosinophilic pneumonia)",
subtitle: "Eosinophilic lung diseases cause lung infiltrates with eosinophils in the blood or BAL. Löffler syndrome is transient and caused by parasites migrating through the lungs. Drug-induced cases follow nitrofurantoin, phenytoin and others. Acute eosinophilic pneumonia can mimic ARDS, often in new smokers. Chronic eosinophilic pneumonia is subacute with peripheral infiltrates, often in people with asthma. BAL eosinophils above 25% support the diagnosis. Find and stop the cause, treat Strongyloides before steroids, and expect a quick response to corticosteroids.",
age: "Adults and children", specs: ["resp","medicine"],
keywords: ["eosinophilic pneumonia","Loeffler syndrome","Löffler syndrome","acute eosinophilic pneumonia","chronic eosinophilic pneumonia","pulmonary eosinophilia","drug-induced eosinophilic pneumonia","tropical pulmonary eosinophilia","BAL eosinophils"],
related: ["hypereosinophilic-syndrome","abpa","asthma-adult","strongyloidiasis","worms-child","vasculitis-adult","ards-adult","ild-adult","filariasis-lymphoedema"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">BAL eosinophils &gt; 25% supports diagnosis;${r(1)} drugs and parasites are key causes;${r(1,4)} acute EP mimics ARDS;${r(5)} steroids work quickly — treat Strongyloides first.${r(4)}</p>
<div class="glance">
<div><h4>Löffler</h4><p>Parasites, transient.</p></div>
<div><h4>Drug</h4><p>Nitrofurantoin etc.</p></div>
<div><h4>AEP</h4><p>ARDS-like, smokers.</p></div>
<div><h4>CEP</h4><p>Peripheral, asthma.</p></div>
<div><h4>BAL</h4><p>&gt; 25% eos.</p></div>
<div><h4>Treat</h4><p>Steroids.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Ascaris, hookworm and Strongyloides are common — give ivermectin before steroids in anyone from endemic areas ${LB.loc()}. Bronchoscopy with BAL is at JDWNRH ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Blood eosinophilia may be absent in acute EP at presentation ${LB.exp()}.</p>
` },

{ id: "patho", title: "Types", html: `
${tbl(["Type", "Clues"], [["Löffler syndrome", "Mild cough, migratory infiltrates, recent parasite exposure"],["Drug/toxin", "New drug (nitrofurantoin, phenytoin, NSAIDs, antibiotics), rash, DRESS"],["Acute EP", "Acute fever, hypoxaemic respiratory failure, new/resumed smoking"],["Chronic EP", "Weeks–months of cough, weight loss, peripheral infiltrates, asthma"],["Tropical pulmonary eosinophilia", "Filarial, very high eosinophils, nocturnal wheeze"],["ABPA, EGPA, HES", "Asthma, vasculitis, multi-organ"]])}
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Steroid duration (especially for CEP) varies; relapse is common on tapering.${r(1)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Cough, breathlessness, fever, wheeze, weight loss; hypoxaemia in AEP.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Infectious pneumonia, ARDS, organising pneumonia, TB, lymphoma, sarcoidosis, vasculitis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FBC eosinophils, IgE, stool for ova and parasites, Strongyloides serology, ANCA.</li><li>CXR/CT: peripheral infiltrates (CEP), bilateral GGO with effusions (AEP).</li><li>BAL: eosinophils &gt; 25%, exclude infection.${r(1)}</li></ul>
` },

{ id: "staging", title: "Eosinophilic pneumonia classifier", html: `
<p>Tick features: the tool suggests the type and treatment.</p>
<div class="calc" data-calc="eplcheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Stop culprit drug; stop smoking (AEP).</li><li>Treat parasites; ivermectin before steroids if Strongyloides possible.</li><li>AEP: prednisolone/methylprednisolone, short course (about 2 weeks) ${LB.exp()}.</li><li>CEP: prednisolone for months, slow taper; relapses common.</li><li>Löffler: usually self-limiting.${r(4)}</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("prednisolone")}; ${dr("methylprednisolone")} in respiratory failure; ${dr("ivermectin")}; ${dr("albendazole")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: Löffler with Ascaris; toxocariasis.</li><li>Military/new smokers: AEP.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Young man started smoking, ARDS-like, BAL eos 40%", "AEP — steroids, stop smoking"],["Woman with asthma, peripheral 'reverse oedema' infiltrates", "CEP — prednisolone"],["On nitrofurantoin, cough, infiltrates, eosinophilia", "Stop drug"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Respiratory failure (AEP), relapse and steroid toxicity (CEP), Strongyloides hyperinfection with steroids.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Eosinophils, imaging; taper steroids carefully.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Infiltrates + eosinophilia", [F.s("Drugs, parasites, asthma, smoking history"), F.a, F.d("BAL eos &gt; 25%, infection excluded?"), F.b([["Yes", F.e("Treat cause; steroids (after ivermectin if at risk)")], ["No", F.e("Look for infection/other ILD")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Steroids without Strongyloides cover", "Hyperinfection", "Ivermectin first"],["Missing drug cause", "Recurrence", "Medication review"],["Treating AEP as bacterial pneumonia only", "Delay", "BAL"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "BAL eosinophil threshold?", "&gt; 25%.")}
${qa("Intern/MO", "Löffler syndrome cause?", "Migrating parasites (Ascaris, hookworm, Strongyloides).")}
${qa("Specialist", "CEP CT pattern?", "Peripheral consolidation ('photographic negative of pulmonary oedema').")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Eosinophilic lung diseases review (PMC5794373) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5794373" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Eosinophilic pneumonia (PMC11070545) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11070545" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">StatPearls. Eosinophilic pneumonia (via search summary). <a href="https://www.statpearls.com/articlelibrary/viewarticle/21188" target="_blank" rel="noopener">StatPearls</a></li>
<li id="ref-4">AMBOSS. Eosinophilic lung diseases (via search summary). <a href="https://amboss.com/us/knowledge/Eosinophilic_lung_diseases" target="_blank" rel="noopener">AMBOSS</a></li>
<li id="ref-5">Acute eosinophilic pneumonia. Front Med 2024 (via search summary). <a href="https://www.frontiersin.org/journals/medicine/articles/10.3389/fmed.2024.1355247/epub" target="_blank" rel="noopener">Frontiers</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Types, BAL, causes, steroids", "<span class='warn'>Search summary</span>", "PMC/StatPearls/AMBOSS"],["Steroid durations, TPE", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "eplcheck"]], "qc")}
` }
]
});
