/* Superficial vein thrombosis (superficial thrombophlebitis) — NEW (batch N-199, 22 Dec 2026). Related: varicose-veins-adult, vte-adult, vte-pregnancy, inherited-thrombophilia, central-line-infection, ssti-adult, behcet-disease, pad-adult, doac-management, cancer-screening-adult. Sources (search summaries): Decousus H, et al. CALISTO: Fondaparinux for treatment of superficial-vein thrombosis in the legs (NEJM 2010; PubMed 20860504; Leiden repository; NEJM JW): fondaparinux 2.5 mg daily 45 days, composite death/PE/DVT/extension/recurrence day 47 5.9% placebo vs 0.9%; major bleeding 1 each arm; excluded thrombus within 3 cm of SFJ; SVT ≥ 5 cm. 2024 review (PMC11312049): fondaparinux 45 days treatment of choice for most. Guideline evidence table (PMC8762899 T16): fondaparinux 2.5 mg or rivaroxaban 10 mg if &gt; 3 cm from deep vein and &gt; 5 cm, 45 days; within 3 cm therapeutic anticoagulation; not for isolated &lt; 5 cm without risk factors. CHEST 2012 evidence table (PMC3278049); Cochrane CD004982 table; EMA Arixtra assessment report; PMC6142594. Concurrent DVT ~25%, duplex for all, migratory causes, infusion phlebitis care, prophylactic LMWH alternative, pregnancy LMWH recalled, marked. Calculator: svtcalc. */
registerPage({
id: "superficial-thrombophlebitis",
title: "Superficial vein thrombosis (superficial thrombophlebitis)",
subtitle: "Superficial vein thrombosis (SVT) is thrombosis in a superficial vein, usually the great saphenous vein or a varicose tributary, causing a tender, red, cord-like swelling. It is not benign: up to 25% have concurrent DVT or PE at diagnosis, so do a duplex scan. Risk factors are varicose veins, cannulas, pregnancy, oestrogen, cancer, thrombophilia and previous VTE. Migratory SVT suggests cancer, Behçet or Buerger disease. In CALISTO, fondaparinux 2.5 mg daily for 45 days reduced VTE and extension (0.9% vs 5.9%) in leg SVT ≥ 5 cm more than 3 cm from the saphenofemoral junction. Treat thrombus within 3 cm of the junction as DVT with therapeutic anticoagulation. Short (< 5 cm) SVT without risk factors needs only NSAIDs, compression and warm compresses. Infusion phlebitis in the arm: remove the cannula and use topical or oral NSAIDs.",
age: "Adults", specs: ["medicine","surg","emerg"],
keywords: ["superficial vein thrombosis","superficial thrombophlebitis","great saphenous vein thrombosis","fondaparinux 45 days","saphenofemoral junction","varicose vein thrombosis","infusion phlebitis","migratory thrombophlebitis","Trousseau sign","cord-like vein","CALISTO","duplex ultrasound SVT"],
related: ["varicose-veins-adult","vte-adult","vte-pregnancy","inherited-thrombophilia","central-line-infection","ssti-adult","behcet-disease","pad-adult","doac-management"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Fondaparinux 2.5 mg daily × 45 days cut VTE/extension from 5.9% to 0.9% (CALISTO);${r(1)} within 3 cm of SFJ → therapeutic anticoagulation; &lt; 5 cm without risk factors → no anticoagulation.${r(3)}</p>
<div class="glance">
<div><h4>Look</h4><p>Red tender cord.</p></div>
<div><h4>Scan</h4><p>Duplex.</p></div>
<div><h4>≥ 5 cm</h4><p>45 days prophylaxis.</p></div>
<div><h4>&lt; 3 cm SFJ</h4><p>Treat as DVT.</p></div>
<div><h4>Small</h4><p>NSAID.</p></div>
<div><h4>Migratory</h4><p>Cancer?</p></div>
</div>
${box("bt", "Bhutan note", `<p>Fondaparinux is rarely available; prophylactic-dose enoxaparin for 45 days is a practical alternative ${LB.loc()}. Duplex is available at regional hospitals; refer for scanning if SVT is above the knee ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Incidence ~0.3–0.6/1000/yr; more common than DVT ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Virchow triad in superficial veins; propagation via saphenofemoral/popliteal junctions or perforators to deep veins.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Fondaparinux vs prophylactic LMWH vs rivaroxaban.${r(2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Pain, redness, warmth, palpable cord along vein; usually afebrile; varicosities.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Cellulitis, lymphangitis, DVT, ruptured Baker cyst, erythema nodosum.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Duplex ultrasound: length, distance from SFJ/SPJ, concurrent DVT.</li><li>If unprovoked or migratory: cancer review, consider thrombophilia/Behçet.</li></ul>
` },

{ id: "staging", title: "SVT tool", html: `
<p>Enter scan results: the tool recommends treatment.</p>
<div class="calc" data-calc="svtcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>≥ 5 cm, &gt; 3 cm from SFJ: fondaparinux 2.5 mg daily (or prophylactic LMWH/rivaroxaban 10 mg) for 45 days.${r(1,3)}</li><li>≤ 3 cm from SFJ/SPJ or DVT: therapeutic anticoagulation ≥ 3 months.</li><li>&lt; 5 cm, no risk factors: NSAID, warm compress, compression; repeat scan if worsening.</li><li>Remove cannula in infusion phlebitis.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("enoxaparin")}; ${dr("ibuprofen")}; ${dr("apixaban")}; fondaparinux, rivaroxaban (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: LMWH (prophylactic/intermediate dose).</li><li>Cancer: consider longer or therapeutic anticoagulation.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["GSV thrombus 2 cm from SFJ", "Therapeutic anticoagulation"],["Migratory SVT, weight loss", "Cancer search"],["Arm phlebitis from cannula", "Remove cannula, NSAID gel"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>DVT, PE, recurrence, suppurative thrombophlebitis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Varicose vein assessment once settled; rescan if symptoms progress.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Tender cord in leg vein", [F.s("Duplex"), F.a, F.d("DVT or ≤ 3 cm SFJ?"), F.b([["Yes", F.e("Therapeutic anticoagulation")], ["≥ 5 cm", F.e("Fondaparinux 45 days")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Calling it benign", "Missed DVT", "Duplex"],["Antibiotics for sterile SVT", "No benefit", "NSAID"],["Ignoring proximity to SFJ", "PE", "Measure distance"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest vein involved?", "Great saphenous vein.")}
${qa("Intern/MO", "Fondaparinux duration?", "45 days.")}
${qa("Specialist", "Distance from SFJ requiring therapeutic dosing?", "≤ 3 cm.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Decousus H, et al. CALISTO (NEJM 2010) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/20860504/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Superficial vein thrombosis review 2024 (PMC11312049) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11312049/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Guideline evidence table on SVT (PMC8762899) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8762899/table/T16" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Fondaparinux 45 days, CALISTO data, 3 cm/5 cm rules", "<span class='warn'>Search summary</span>", "CALISTO/reviews"],["Concurrent DVT rate, migratory causes", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "svtcalc"]], "qc")}
` }
]
});
