/* Loiasis (African eye worm) — NEW (batch N-395, 22 Dec 2026). Related: onchocerciasis, filariasis-lymphoedema, eosinophilia-approach, fever-returned-traveller, travel-medicine, hereditary-angioedema, urticaria, allergic-conjunctivitis, hypereosinophilic-syndrome, strongyloidiasis. Sources (search summaries): CDC Clinical treatment of loiasis (DEC regimen, < 8,000/mL threshold, apheresis, albendazole 200 mg twice daily 21 days, refractory disease, expert consult, CDC drug supply); CDC Diagnosis and testing (daytime smear 10 am–2 pm); MSD/Merck Manual Loiasis (Calabar swellings, subconjunctival migration, albendazole caution with onchocercal eye disease). Vector, geography, eosinophilia in travellers, complications, eye-worm removal, reaction prevention recalled, marked. Calculator: loacalc. */
registerPage({
id: "loiasis",
title: "Loiasis (African eye worm)",
subtitle: "CDC clinical treatment and diagnosis, MSD Manual (via search summary): drug of choice diethylcarbamazine (DEC) 8–10 mg/kg/day in 3 divided doses for 21 days for symptomatic patients with under 8,000 microfilariae/mL; risk of fatal encephalopathy with DEC approaches zero below 8,000/mL; quantitative blood smear needed before treatment; at or above 8,000/mL — apheresis (specialised centres) or albendazole 200 mg twice daily for 21 days to reduce load before DEC; albendazole effective for DEC-refractory loiasis; albendazole used to reduce Loa load only without onchocercal eye disease; Calabar swellings (localised angioedema) and subconjunctival adult worm migration; treatment may briefly worsen Calabar swelling or itch; diagnosis — daytime (10 am–2 pm) Giemsa-stained blood smear; ivermectin risky in heavy infection; DEC from CDC after confirmed results; consult experts. Recalled: Loa loa transmitted by Chrysops (deer/mango) flies in rainforests of West and Central Africa (Cameroon, Gabon, Congo, Nigeria); many asymptomatic; eye worm crossing conjunctiva — painful, itchy, lasts hours; marked eosinophilia, high IgE, especially in travellers; complications — endomyocardial fibrosis, nephropathy, encephalopathy; worm removal from eye surgically after topical anaesthetic; steroids/antihistamines during DEC to reduce reactions; serology for travellers (amicrofilaraemic).",
age: "Adults and children living in or returning from West/Central African rainforest", specs: ["id","eye"],
keywords: ["loiasis","loa loa","african eye worm","eye worm","calabar swelling","worm in the eye","chrysops fly","diethylcarbamazine","loa encephalopathy","filarial eye worm"],
related: ["onchocerciasis","filariasis-lymphoedema","eosinophilia-approach","fever-returned-traveller","travel-medicine","hereditary-angioedema","urticaria","allergic-conjunctivitis","hypereosinophilic-syndrome","strongyloidiasis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A worm crawling across the white of the eye, or itchy, short-lived swellings of the wrists or face (Calabar swellings) with high eosinophils in someone from the rainforests of West or Central Africa means loiasis (Loa loa); count microfilariae on a daytime blood film before any treatment — with a low count diethylcarbamazine for 3 weeks cures it, but with a high count (8,000/mL or more) treatment with DEC or ivermectin can cause fatal brain inflammation, so the load must first be lowered (albendazole or apheresis) under expert guidance.${r(1,2)}</p>
<div class="glance">
<div><h4>Sign</h4><p>Eye worm.</p></div>
<div><h4>Also</h4><p>Calabar swelling.</p></div>
<div><h4>Where</h4><p>W/C Africa forest.</p></div>
<div><h4>Test</h4><p>Midday blood film.</p></div>
<div><h4>Key</h4><p>Count ≥ 8,000 = danger.</p></div>
<div><h4>Treat</h4><p>DEC 21 days.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Loiasis is not transmitted in Bhutan; returning workers or peacekeepers from Central Africa with an eye worm or Calabar swellings should have a midday blood film at JDWNRH and specialist advice before treatment — do not give ${dr("ivermectin")} empirically; DEC may need to be obtained abroad, while ${dr("albendazole")} is available ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Over 10 million people infected in Central and West African rainforest regions (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Chrysops flies inject larvae that mature into adult worms migrating through subcutaneous tissue (including under the conjunctiva); microfilariae circulate in the blood by day; immune reactions cause Calabar swellings and eosinophilia; killing large numbers of microfilariae can block brain capillaries (encephalopathy).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Thresholds and approaches for load reduction (albendazole vs apheresis) vary between centres; all advise expert involvement.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Eye worm: sudden itching, pain, foreign-body feeling, visible worm under conjunctiva for hours.</li><li>Calabar swellings: transient, itchy, non-pitting swellings, often forearms/wrists.</li><li>Itching, urticaria, muscle aches; travellers often more symptomatic with very high eosinophils.</li><li>Rare: heart (endomyocardial fibrosis), kidney, neurological complications.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Onchocerciasis", "Itchy rash, nodules, skin snips"],["Angioedema (allergic/hereditary)", "No eosinophilia, no exposure"],["Lymphatic filariasis", "Night blood film, lymphoedema"],["Strongyloidiasis", "Larva currens, serology"],["Conjunctival foreign body", "History, no migration"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Quantitative Giemsa blood film taken between 10 am and 2 pm (microfilariae per mL).</li><li>Eosinophil count, IgE; filarial serology for amicrofilaraemic travellers.</li><li>Identification of extracted eye worm; skin snips if onchocerciasis possible.</li></ul>
` },

{ id: "staging", title: "Loiasis tool", html: `
<p>Enter weight and microfilarial count: the tool gives a safety-checked plan.</p>
<div class="calc" data-calc="loacalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Count under 8,000/mL: diethylcarbamazine 8–10 mg/kg/day in 3 doses for 21 days (expert-supplied); antihistamine or steroid cover may reduce reactions.${r(1,2)}</li><li>Count 8,000/mL or more: reduce load first — ${dr("albendazole")} 200 mg twice daily for 21 days or apheresis — then DEC.</li><li>Eye worm: surgical removal under topical anaesthesia if accessible.</li><li>Do not give ${dr("ivermectin")} without knowing the Loa load.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Treatment can briefly worsen itch or Calabar swellings; repeat courses may be needed.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: defer DEC until after delivery.</li><li>Onchocerciasis co-infection: expert sequencing of treatments.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Visible worm in eye in clinic", "Remove if possible, send blood film"],["Count 30,000/mL", "Expert centre — albendazole or apheresis first"],["Headache, confusion after starting treatment", "Stop drug, supportive care — encephalopathy"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Encephalopathy (treatment-related), endomyocardial fibrosis, nephropathy, arthritis, retinal haemorrhage.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Blood film and eosinophils at 6–12 months; retreat if symptoms persist.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Eye worm / Calabar swelling", [F.s("Midday quantitative blood film"), F.a, F.d("≥ 8,000 mf/mL?"), F.b([["Yes", F.e("Expert: albendazole/apheresis first")], ["No", F.e("DEC 21 days")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Night blood film", "Microfilariae missed", "Take film at midday"],["Treating without a count", "Fatal encephalopathy", "Quantify first"],["Empirical ivermectin in Central Africans", "Encephalopathy", "Check Loa load"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Vector?", "Chrysops (deer/mango) flies.")}
${qa("Intern/MO", "When to take blood film?", "Between 10 am and 2 pm.")}
${qa("Specialist", "Safety threshold for DEC?", "Under 8,000 microfilariae per mL.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">CDC. Clinical treatment of loiasis (via search summary). <a href="https://cdc.gov/filarial-worms/hcp/clinical-care/loiasis.html" target="_blank" rel="noopener">CDC</a></li>
<li id="ref-2">MSD Manual Professional. Loiasis (via search summary). <a href="https://www.msdmanuals.com/professional/infectious-diseases/nematodes-roundworms/loiasis" target="_blank" rel="noopener">MSD</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["DEC regimen, 8,000 threshold, albendazole, smear timing", "<span class='warn'>Search summary</span>", "CDC/MSD"],["Vector, complications, eye-worm removal", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "loacalc"]], "qc")}
` }
]
});
