/* Liver fluke infection: clonorchiasis and opisthorchiasis — NEW (batch N-308, 22 Dec 2026). Related: fascioliasis, biliary-tract-cancer, acute-cholangitis, gallstones-adult, eosinophilia-approach, soil-transmitted-helminths-adult, primary-sclerosing-cholangitis, travel-medicine, pancreatitis-adult, fever-returned-traveller. Sources (search summaries): WHO Q&A Neglected tropical diseases: Opisthorchiasis (praziquantel recommended; does not prevent reinfection; food safety, sanitation, education); IARC Monograph 100B (O. viverrini and C. sinensis Group 1; O. felineus Group 3); Clonorchis sinensis and cholangiocarcinoma review 2025 (PubMed 40296827); FAO preventive chemotherapy single dose. Distribution detail, clinical picture, diagnostics, dose regimen, screening recalled, marked. Calculator: flukecalc. 25 Dec 2026: praziquantel course corrected to 2 days (CDC, 12 Feb 2024) or 2–3 days (WHO, 25 Nov 2026), both read directly. */
registerPage({
id: "clonorchiasis-opisthorchiasis",
title: "Liver fluke infection: clonorchiasis and opisthorchiasis",
subtitle: "Foodborne trematode infections acquired by eating raw, pickled or undercooked freshwater fish (via search summary; WHO). Species: Clonorchis sinensis: China, Korea, Vietnam (recalled); Opisthorchis viverrini: Thailand, Laos, Cambodia; O. felineus: Eastern Europe and Russia; Adult flukes live in the bile ducts. Light infection is mostly asymptomatic. Heavy or chronic infection causes right upper quadrant pain, dyspepsia, cholangitis, biliary stones, pancreatitis and periductal fibrosis (recalled). Cholangiocarcinoma (via search summary): O. viverrini and C. sinensis (reclassified 2009) are IARC Group 1 carcinogens; O. felineus is Group 3. Diagnosis: eggs in stool (Kato-Katz; repeat samples), serology or PCR, ultrasound showing periductal echogenicity or duct dilatation (recalled). Treatment: praziquantel 25 mg/kg three times daily for 2 days (CDC; WHO 2–3 days), taken with liquids during a meal; albendazole 10 mg/kg/day for 7 days is an alternative for Clonorchis (CDC). WHO: treatment does not prevent reinfection (via search summary). Prevention: cook fish thoroughly; health education and sanitation; preventive chemotherapy in endemic areas. Consider cholangiocarcinoma screening (ultrasound) in heavily exposed adults in endemic areas (recalled).",
age: "Adults (endemic exposure or migrants)", specs: ["id","gi"],
keywords: ["clonorchiasis Clonorchis sinensis","opisthorchiasis Opisthorchis viverrini","liver fluke raw fish","cholangiocarcinoma liver fluke Group 1 carcinogen","praziquantel liver fluke","recurrent pyogenic cholangitis fluke","eggs in stool Kato-Katz","periductal fibrosis ultrasound","foodborne trematode","Mekong Thailand Laos raw fish","biliary obstruction parasite","O. felineus Russia"],
related: ["fascioliasis","biliary-tract-cancer","acute-cholangitis","gallstones-adult","eosinophilia-approach","soil-transmitted-helminths-adult","primary-sclerosing-cholangitis","travel-medicine","pancreatitis-adult","fever-returned-traveller"],
updated: "25 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Someone who eats raw or fermented freshwater fish (especially from the Mekong region, China, Korea) with right upper quadrant pain, cholangitis or eosinophilia may have liver fluke infection — look for eggs in stool and bile duct changes on ultrasound, treat with praziquantel, and remember that chronic Opisthorchis and Clonorchis infection causes cholangiocarcinoma, so prevention (cooking fish) matters more than cure.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Source</h4><p>Raw freshwater fish.</p></div>
<div><h4>Lives</h4><p>Bile ducts.</p></div>
<div><h4>Cancer</h4><p>Cholangiocarcinoma.</p></div>
<div><h4>Test</h4><p>Stool eggs.</p></div>
<div><h4>Treat</h4><p>Praziquantel, 2 days.</p></div>
<div><h4>Prevent</h4><p>Cook fish.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, liver flukes are not endemic but returning workers and travellers from Thailand, Laos, Vietnam or China may be infected; stool microscopy is available at regional hospitals — praziquantel supply should be checked ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>~35 million infected worldwide (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Mechanical and chemical irritation of bile ducts → inflammation, fibrosis, dysplasia.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Screening for cholangiocarcinoma.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Asymptomatic; dyspepsia, RUQ pain, jaundice, cholangitis.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Fascioliasis, gallstones, PSC, recurrent pyogenic cholangitis, malignancy.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Stool microscopy, serology, LFTs, eosinophils, ultrasound, MRCP.</li></ul>
` },

{ id: "staging", title: "Liver fluke tool", html: `
<p>Tick findings: the tool suggests action.</p>
<div class="calc" data-calc="flukecalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Praziquantel; manage biliary complications; prevention.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<ul><li>Praziquantel 25 mg/kg three times a day (75 mg/kg/day) for 2 days, with liquids during a meal; WHO gives 2–3 days.${r(4,5)} Example, 60 kg: 1,500 mg three times a day.</li><li>${dr("albendazole")} 10 mg/kg/day for 7 days with food: alternative for Clonorchis.${r(4)}</li><li>Safety is not established for praziquantel under 4 years.${r(4)}</li><li>${dr("ceftriaxone")} for cholangitis.</li></ul>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Migrants from endemic areas: screen if symptomatic.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Thai worker with cholangitis", "Stool eggs, praziquantel after drainage"],["Painless jaundice, long exposure", "Cholangiocarcinoma work-up"],["Eosinophilia + raw fish history", "Stool and serology"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Cholangitis, stones, pancreatitis, cholangiocarcinoma.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Stool recheck after treatment; dietary counselling.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Biliary symptoms + raw fish exposure", [F.s("Stool eggs ± serology"), F.a, F.d("Positive?"), F.b([["Yes", F.e("Praziquantel; ultrasound")], ["No", F.e("Other biliary causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["No dietary history", "Missed diagnosis", "Ask about raw fish"],["Single stool sample", "False negative", "Repeat"],["Ignoring cancer risk", "Late diagnosis", "Imaging if symptoms"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Source?", "Raw freshwater fish.")}
${qa("Intern/MO", "Treatment?", "Praziquantel 25 mg/kg three times a day for 2 days (WHO 2–3 days).")}
${qa("Specialist", "Cancer link?", "Cholangiocarcinoma (Group 1).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">WHO. Opisthorchiasis Q&A (via search summary). <a href="https://www.who.int/news-room/questions-and-answers/item/neglected-tropical-diseases-opisthorchiasis" target="_blank" rel="noopener">WHO</a></li>
<li id="ref-2">IARC Monograph 100B (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK304354/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-3">Clonorchis and cholangiocarcinoma (2025) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/40296827/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-4">CDC. Clinical overview of Clonorchis (12 February 2024). <a href="https://www.cdc.gov/liver-flukes/hcp/clinical-overview-clonorchis/index.html" target="_blank" rel="noopener">CDC</a></li>
<li id="ref-5">WHO. Foodborne trematode infections, fact sheet (25 November 2026). <a href="https://www.who.int/news-room/fact-sheets/detail/foodborne-trematode-infections" target="_blank" rel="noopener">WHO</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Carcinogenicity, WHO advice", "<span class='warn'>Search summary</span>", "WHO/IARC"],["Praziquantel and albendazole doses", "<span class='pass'>Read at source</span>", "CDC, WHO"],["Clinical, diagnostics", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "flukecalc"]], "qc")}
` }
]
});
