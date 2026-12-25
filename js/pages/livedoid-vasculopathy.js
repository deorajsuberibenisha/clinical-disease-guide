/* Livedoid vasculopathy — NEW (batch N-299, 22 Dec 2026). Related: leg-ulcer-approach, antiphospholipid-syndrome, inherited-thrombophilia, vasculitis-adult, cryoglobulinaemic-vasculitis, wounds, vte-adult, sle-adult, pad-adult, neuropathic-pain. Sources (search summaries): PMC9420174 systematic review (rivaroxaban vs IVIG similar effectiveness); PMC10897505 long-term retrospective (rivaroxaban 10 mg daily effective in Chinese population; relapses, retreatment remission); Frontiers Med 2022 comprehensive review (PMC9773082 — erythema, painful ulcers, atrophie blanche, distal leg; F:M 3:1; coagulation disorders not in all; PAI-1, MTHFR; pain, wound care, antiplatelets/anticoagulants); RILIVA phase 2a trial; Dovepress JPR. Biopsy features, seasonality, dosing range recalled, marked. Calculator: lvcalc. */
registerPage({
id: "livedoid-vasculopathy",
title: "Livedoid vasculopathy",
subtitle: "A rare, chronic, thrombo-occlusive (not inflammatory) disease of dermal vessels. It causes recurrent very painful purpuric macules and small ulcers around the ankles and lower legs, healing as porcelain-white stellate scars (atrophie blanche) surrounded by telangiectasia and livedo racemosa (via search summary). Female-to-male ratio about 3:1; worse in summer (recalled). Associations (via search summary): thrombophilia (factor V Leiden, prothrombin mutation, protein C/S deficiency, antiphospholipid antibodies, raised lipoprotein(a), hyperhomocysteinaemia, PAI-1 and MTHFR variants), but not found in all patients; also autoimmune disease. Diagnosis: clinical, plus a biopsy from the edge of a fresh lesion showing intraluminal fibrin thrombi, segmental hyalinisation and no true vasculitis (recalled). Do a thrombophilia screen. Exclude venous ulcers, cutaneous polyarteritis nodosa, cryoglobulinaemia and calciphylaxis. Treatment (via search summary): Pain control and wound care; stop smoking; compression if venous disease coexists; Antithrombotic therapy: rivaroxaban (RILIVA phase 2a trial; 10–20 mg daily) is the most studied, with relapses after stopping. Alternatives: LMWH, aspirin, dipyridamole, pentoxifylline, warfarin; IVIG for refractory disease (similar response to rivaroxaban in a systematic review); Treat the underlying thrombophilia or APS; Large trials are lacking.",
age: "Adults (women 15–50)", specs: ["derm","medicine"],
keywords: ["livedoid vasculopathy","atrophie blanche white stellate scars","painful ankle ulcers","livedo racemosa","thrombo-occlusive dermal vasculopathy","thrombophilia factor V Leiden antiphospholipid","rivaroxaban RILIVA","IVIG refractory livedoid","fibrin thrombi biopsy no vasculitis","summer ulceration women legs","pentoxifylline aspirin dipyridamole","lipoprotein a homocysteine"],
related: ["leg-ulcer-approach","antiphospholipid-syndrome","inherited-thrombophilia","vasculitis-adult","cryoglobulinaemic-vasculitis","wounds","vte-adult","sle-adult","pad-adult","neuropathic-pain"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Recurrent exquisitely painful small ulcers around the ankles in a young woman, healing as white stellate atrophie blanche scars with surrounding livedo, suggest livedoid vasculopathy — a clotting (not inflammatory) disease; biopsy a fresh lesion edge (fibrin thrombi), screen for thrombophilia and APS, and treat with pain control, wound care and anticoagulation (rivaroxaban best studied), with IVIG for refractory cases.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Ulcers</h4><p>Painful ankles.</p></div>
<div><h4>Scars</h4><p>Atrophie blanche.</p></div>
<div><h4>Mechanism</h4><p>Thrombosis.</p></div>
<div><h4>Biopsy</h4><p>Fibrin thrombi.</p></div>
<div><h4>Treat</h4><p>Rivaroxaban.</p></div>
<div><h4>Refractory</h4><p>IVIG.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Rivaroxaban is not on NEML 2025. Apixaban is listed as a 2.5 mg tablet at national and regional referral hospitals (5 mg = 2 tablets). LMWH, warfarin or aspirin plus pentoxifylline are alternatives; thrombophilia testing is partly available at JDWNRH ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare (~1 per 100,000), chronic, relapsing ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Hypercoagulability + endothelial dysfunction → dermal vessel occlusion.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Best anticoagulant; duration.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Purpuric macules, painful ulcers, atrophie blanche, livedo, mononeuritis rarely.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Venous ulcer, cutaneous PAN, cryoglobulinaemia, APS, calciphylaxis, pyoderma gangrenosum.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Biopsy, thrombophilia screen, aPL, Lp(a), homocysteine, cryoglobulins, ANA, ABPI.</li></ul>
` },

{ id: "staging", title: "Livedoid vasculopathy tool", html: `
<p>Tick features: the tool estimates likelihood and treatment.</p>
<div class="calc" data-calc="lvcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Pain, wound care, anticoagulation, IVIG.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Rivaroxaban; ${dr("enoxaparin")}; ${dr("aspirin")}; ${dr("pentoxifylline")}; ${dr("warfarin")}; ${dr("ivig")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: LMWH.</li><li>APS: warfarin preferred over DOAC.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Painful ankle ulcers, normal ABPI, white scars", "Biopsy edge, thrombophilia screen"],["Relapse after stopping rivaroxaban", "Restart; long-term therapy"],["Triple-positive APS", "Warfarin, not DOAC"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Chronic pain, scarring, infection, neuropathy.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Ulcer healing, pain scores.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Painful ankle ulcers + white scars", [F.s("Biopsy fresh lesion edge"), F.a, F.d("Fibrin thrombi, no vasculitis?"), F.b([["Yes", F.e("LV — anticoagulate, thrombophilia screen")], ["No", F.e("Vasculitis/venous work-up")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating as vasculitis with steroids", "Ineffective", "Biopsy"],["Biopsy of old scar", "Non-diagnostic", "Fresh lesion edge"],["Inadequate analgesia", "Suffering", "Neuropathic agents"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Scar name?", "Atrophie blanche.")}
${qa("Intern/MO", "Mechanism?", "Thrombo-occlusive, not vasculitic.")}
${qa("Specialist", "Most studied drug?", "Rivaroxaban.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Rivaroxaban vs IVIG in LV: systematic review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9420174/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Rivaroxaban in LV: long-term study (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10897505/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Comprehensive review of LV (Front Med 2022) (via search summary). <a href="https://www.frontiersin.org/articles/10.3389/fmed.2022.993515" target="_blank" rel="noopener">Frontiers</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Presentation, associations, treatment", "<span class='warn'>Search summary</span>", "Reviews"],["Biopsy, dosing", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "lvcalc"]], "qc")}
` }
]
});
