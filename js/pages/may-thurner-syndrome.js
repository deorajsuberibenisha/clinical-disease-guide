/* May-Thurner syndrome (iliac vein compression) — NEW (batch N-273, 22 Dec 2026). Related: vte-adult, vte-pregnancy, unilateral-leg-swelling, varicose-veins-adult, leg-ulcer-approach, doac-management, inherited-thrombophilia, nutcracker-syndrome, contraception-adult, heparin-therapy. Sources (search summaries): Mangla A, Hamad H. May-Thurner syndrome: update and review (2013; PMID 23850314) and reviews in PMC (2017: endovascular pharmacomechanical thrombolysis, IVUS and self-expanding stents give high success; stenting advocated to prevent irreversible venous scarring); reviews noting MTS is frequently recurrent and poorly responsive to anticoagulation or thrombolysis alone; acute DVT with MTS started on anticoagulation; IVUS informs thrombus chronicity; single-centre series showing high medium-term patency; 2021 series reporting stenting complication rates near 40%. Prevalence, ATTRACT/CaVenT and post-stent anticoagulation recalled, marked. Calculator: mtscalc. */
registerPage({
id: "may-thurner-syndrome",
title: "May-Thurner syndrome (iliac vein compression)",
subtitle: "Compression of the left common iliac vein between the overlying right common iliac artery and the lumbar spine. Chronic pulsatile compression causes intimal hyperplasia and \"venous spurs\", leading to venous outflow obstruction and left-sided deep vein thrombosis. Anatomical compression is common (seen on imaging in about 20–25% of people), but symptomatic disease is less common. Typical patient: young or middle-aged woman, often with a trigger: pregnancy or postpartum, combined oral contraceptive, immobility, dehydration, surgery, thrombophilia. Presentations: Acute left iliofemoral DVT: the whole leg swollen, painful, discoloured; can rarely progress to phlegmasia cerulea dolens (limb-threatening); Chronic venous insufficiency without DVT: left leg swelling, heaviness, venous claudication, varicose veins, skin changes, ulcers; Recurrent left leg DVT despite anticoagulation; post-thrombotic syndrome; Suspect it in: left-sided extensive (iliofemoral) DVT in a young woman, recurrent left DVT, or unexplained chronic left leg swelling. Investigations: duplex ultrasound (limited for iliac veins); CT or MR venography to show compression and collaterals; catheter venography with intravascular ultrasound (IVUS), which is the reference standard and measures stenosis (over 50% area reduction is significant). Thrombophilia testing in selected patients. Management (search-based reviews): Acute DVT: start anticoagulation in all patients. Anatomical compression makes recurrence likely with anticoagulation alone; Extensive acute iliofemoral DVT with severe symptoms and low bleeding risk, within about 14 days: consider catheter-directed or pharmacomechanical thrombolysis followed by iliac vein angioplasty and self-expanding stenting (IVUS-guided) in specialist centres, to reduce post-thrombotic syndrome. Trials of early clot removal (ATTRACT, CaVenT) show mixed benefit, so select patients carefully; Chronic symptomatic compression or post-thrombotic obstruction: venous stenting in specialist venous centres for disabling symptoms; After stenting: anticoagulation for at least 3–6 months (some add antiplatelet therapy); stent surveillance with duplex; compression stockings for symptoms; Phlegmasia: emergency thrombolysis or thrombectomy; Asymptomatic compression found on imaging needs no treatment;",
age: "Young–middle-aged adults (women more often)", specs: ["cardio","surg","medicine"],
keywords: ["May-Thurner syndrome","iliac vein compression syndrome","Cockett syndrome","left iliofemoral DVT young woman","recurrent left leg DVT","venous spur","iliac vein stenting","intravascular ultrasound venous","catheter directed thrombolysis iliofemoral DVT","post thrombotic syndrome iliac","phlegmasia cerulea dolens","chronic venous insufficiency left leg"],
related: ["vte-adult","vte-pregnancy","unilateral-leg-swelling","varicose-veins-adult","leg-ulcer-approach","doac-management","inherited-thrombophilia","nutcracker-syndrome","contraception-adult","heparin-therapy"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Extensive or recurrent LEFT iliofemoral DVT (or chronic left leg swelling) in a young woman suggests May-Thurner compression of the left common iliac vein; confirm with CT/MR venography or venography + IVUS; anticoagulate all, consider catheter-directed thrombolysis + iliac stenting for severe acute iliofemoral DVT in specialist centres, and stent symptomatic chronic obstruction; ignore asymptomatic compression.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Side</h4><p>Left leg.</p></div>
<div><h4>Who</h4><p>Young woman.</p></div>
<div><h4>Image</h4><p>CTV/IVUS.</p></div>
<div><h4>All</h4><p>Anticoagulate.</p></div>
<div><h4>Severe</h4><p>CDT + stent.</p></div>
<div><h4>Incidental</h4><p>No treatment.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Venous stenting and catheter-directed thrombolysis are not available in Bhutan; anticoagulate (warfarin or DOAC), use compression for symptoms, and consider referral abroad for young patients with severe or recurrent left iliofemoral DVT ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Anatomical cause of left-sided DVT ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Arterial compression → intimal spur → outflow obstruction + stasis.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Benefit of early thrombus removal; stent complications.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Whole-leg swelling, pain, venous claudication, varicosities.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Simple DVT, pelvic mass, lymphoedema, Baker's cyst, cellulitis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Duplex, CTV/MRV, venography + IVUS.</li></ul>
` },

{ id: "staging", title: "May-Thurner suspicion tool", html: `
<p>Tick features: the tool estimates suspicion and plan.</p>
<div class="calc" data-calc="mtscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Anticoagulation ± endovascular therapy.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("enoxaparin")} then DOAC or ${dr("warfarin")}; thrombolytic (CDT, specialist).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: LMWH; defer stenting until postpartum.</li><li>Oral contraceptive users: stop oestrogen; progestogen-only or IUD.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["25-year-old on COCP, swollen whole left leg", "Anticoagulate, CTV; consider CDT referral"],["Third left DVT on warfarin", "Image iliac vein — stent assessment"],["Incidental compression on CT", "No treatment"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Post-thrombotic syndrome, PE, recurrence, phlegmasia, stent thrombosis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Duplex stent surveillance; anticoagulation review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Left iliofemoral DVT", [F.s("Anticoagulate; CTV/MRV"), F.a, F.d("Severe, early, low bleeding risk?"), F.b([["Yes", F.e("CDT + IVUS-guided stent (specialist)")], ["No", F.e("Anticoagulation + compression")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not imaging iliac veins", "Missed cause of recurrence", "CTV in left iliofemoral DVT"],["Continuing COCP", "Recurrence", "Stop oestrogen"],["Stenting incidental compression", "Harm", "Treat symptoms only"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which vein is compressed?", "Left common iliac by right common iliac artery.")}
${qa("Intern/MO", "Reference imaging?", "Venography with IVUS.")}
${qa("Specialist", "Why stent?", "Anatomical obstruction causes recurrence despite anticoagulation.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Mangla A, Hamad H. May-Thurner syndrome: update and review (2013) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/23850314/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">May-Thurner syndrome review (PMC 2017) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5453776" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">May-Thurner syndrome: a rare cause of DVT (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC6063391/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Anticoagulation, CDT, stenting, IVUS", "<span class='warn'>Search summary</span>", "Reviews, not guideline"],["Prevalence, trials", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "mtscalc"]], "qc")}
` }
]
});
