/* Gnathostomiasis — NEW (batch N-334, 22 Dec 2026). Related: angiostrongyliasis, cutaneous-larva-migrans, eosinophilia-approach, meningitis-adult, soil-transmitted-helminths-adult, toxocariasis, neurocysticercosis, uveitis, sah-adult, fever-returned-traveller. Sources (search summaries): Gnathostomiasis review (PMC10502356 — G. spinigerum main in SE Asia; six species; raw fish/meat; migratory lumps key; eye/CNS; albendazole+ivermectin 86.7% vs albendazole 73.5% vs ivermectin 56.7%; relapse managed by combination/extension; increasing non-endemic cases); CDC clinical care (albendazole > 90% at 6 months; ivermectin 76–95%; surgical removal; ocular/CNS treatment controversial — migration and inflammation); PMC8465481; Parasit Vectors 2020. Eosinophilia, CNS syndromes, steroids, prevention recalled, marked. Calculator: gnathocalc. */
registerPage({
id: "gnathostomiasis",
title: "Gnathostomiasis",
subtitle: "A food-borne nematode infection (Gnathostoma spinigerum in Asia) acquired from raw or undercooked freshwater fish, frogs, eels or poultry (via search summary). Features (via search summary): intermittent migratory subcutaneous swellings (the key diagnostic feature); eye and CNS involvement (radiculomyelitis, eosinophilic meningitis, haemorrhage). Diagnosis (via search summary): clinical with serology; worm recovery or histology if possible. Treatment (via search summary): Surgical removal if accessible; Albendazole (> 90% cure at 6 months) or ivermectin; the combination cures more; Relapses occur; Treating CNS or eye disease is controversial (worsening from larval migration or inflammation); Recalled: Marked eosinophilia; CNS disease presents with radicular pain then paralysis, or subarachnoid haemorrhage with eosinophilic CSF; Steroids in CNS disease; Prevention: cook fish thoroughly;",
age: "Any age; people eating raw freshwater fish", specs: ["id","derm","neuro"],
keywords: ["gnathostomiasis","Gnathostoma spinigerum","migratory subcutaneous swelling","raw freshwater fish","eosinophilic meningitis","eosinophilic radiculomyelitis","larva migrans visceral","albendazole 21 days","ivermectin gnathostoma","ocular gnathostomiasis","creeping eruption","food borne parasite Asia"],
related: ["angiostrongyliasis","cutaneous-larva-migrans","eosinophilia-approach","meningitis-adult","soil-transmitted-helminths-adult","toxocariasis","neurocysticercosis","uveitis","sah-adult","fever-returned-traveller"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Itchy or painful swellings that come and go and move around the body, with high eosinophils, in someone who eats raw or fermented freshwater fish, frogs or eels suggest gnathostomiasis: send serology, remove any accessible worm, and treat cutaneous disease with albendazole (or ivermectin, or both); radicular pain, paralysis or eosinophilic meningitis/subarachnoid haemorrhage signal CNS invasion needing specialist care and steroids.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Source</h4><p>Raw fish.</p></div>
<div><h4>Sign</h4><p>Migratory swelling.</p></div>
<div><h4>Blood</h4><p>Eosinophilia.</p></div>
<div><h4>Treat</h4><p>Albendazole.</p></div>
<div><h4>CNS</h4><p>Radiculomyelitis.</p></div>
<div><h4>Prevent</h4><p>Cook fish.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, raw or fermented fish and frog dishes from the region carry risk; albendazole and ivermectin are available; CNS cases need JDWNRH neurology ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Endemic in Thailand, SE Asia, India, Japan, Latin America; rising in travellers (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>L3 larvae migrate through tissues causing haemorrhagic tracks and eosinophilic inflammation.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Treatment in CNS/eye disease.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Migratory swelling, creeping eruption, abdominal pain, ocular inflammation, radicular pain, paraplegia.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Angiostrongyliasis, sparganosis, strongyloides, cutaneous larva migrans, angioedema.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FBC (eosinophils), serology (immunoblot), biopsy, MRI spine/brain, LP (eosinophilic CSF).</li></ul>
` },

{ id: "staging", title: "Gnathostoma tool", html: `
<p>Enter details: the tool suggests a plan.</p>
<div class="calc" data-calc="gnathocalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Anthelminthic; surgery; CNS care.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("albendazole")} 400 mg twice daily 21 days; ${dr("ivermectin")}; ${dr("prednisolone")} for CNS inflammation.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: defer albendazole where possible.</li><li>Ocular: ophthalmology, surgical removal.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Migratory swelling, eos 30%", "Serology; albendazole"],["Radicular pain then paraplegia", "MRI; specialist; steroids"],["Relapse after treatment", "Combination/longer course"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Paralysis, blindness, intracranial haemorrhage, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Eosinophils and symptoms for 6–12 months.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Migratory swelling + eosinophilia", [F.s("Raw fish history; serology"), F.a, F.d("CNS/eye involvement?"), F.b([["Yes", F.e("Specialist; steroids")], ["No", F.e("Albendazole ± ivermectin")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Called allergy", "Missed parasite", "Diet history"],["Single ivermectin dose", "Relapse", "Albendazole course"],["Ignoring radicular pain", "Paraplegia", "Urgent MRI"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Source?", "Raw freshwater fish.")}
${qa("Intern/MO", "Key sign?", "Migratory swelling.")}
${qa("Specialist", "Drug of choice?", "Albendazole.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Gnathostomiasis review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10502356/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">CDC clinical care of gnathostomiasis (via search summary). <a href="https://cdc.gov/gnathostoma/hcp/clinical-care/index.html" target="_blank" rel="noopener">CDC</a></li>
<li id="ref-3">Gnathostomiasis review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8465481/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Features, treatment", "<span class='warn'>Search summary</span>", "CDC/review"],["CNS details, dosing", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "gnathocalc"]], "qc")}
` }
]
});
