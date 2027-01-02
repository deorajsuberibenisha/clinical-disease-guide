/* Unilateral leg swelling: approach — NEW (batch N-241, 22 Dec 2026). Related: vte-adult, d-dimer-interpretation, ssti-adult, varicose-veins-adult, filariasis-lymphoedema, oedema-adult, compartment-adult, acute-limb-ischaemia, septic-arthritis-adult, hf-adult. Sources (search summaries): NICE NG158 Venous thromboembolic diseases: diagnosis, management and thrombophilia testing (2020, updated 2023) and visual summary; NICE QS201 statement 3: 2-level DVT Wells score; items including calf swelling ≥ 3 cm, pitting oedema confined to symptomatic leg, collateral superficial veins, previously documented DVT (1 point each), alternative diagnosis at least as likely −2; likely ≥ 2 → proximal leg vein ultrasound within 4 h, else D-dimer then interim anticoagulation; unlikely ≤ 1 → D-dimer within 4 h, interim anticoagulation if delayed; negative scan with positive D-dimer → stop interim anticoagulation, repeat scan 6–8 days; RCGP: Wells not a stand-alone rule-out. Remaining Wells items, differential (cellulitis, Baker cyst, compartment syndrome), chronic causes, DOAC treatment recalled, marked. Calculator: legswellcalc. */
registerPage({
id: "unilateral-leg-swelling",
title: "Unilateral leg swelling: approach",
subtitle: "Acute unilateral leg swelling is a DVT until excluded. Other causes: cellulitis (red, hot, tender, fever, spreading; usually unilateral; bilateral redness is rarely cellulitis), ruptured Baker cyst (sudden calf pain, history of knee arthritis, crescent bruise at the ankle), calf muscle tear or haematoma (sudden onset during activity), superficial thrombophlebitis, compartment syndrome (after trauma; pain out of proportion; emergency), septic or inflammatory arthritis, fracture. Chronic unilateral swelling: venous insufficiency (varicose veins, post-thrombotic), lymphoedema (filariasis in endemic areas, after cancer surgery or radiotherapy, pelvic tumour compressing veins or lymphatics), May-Thurner syndrome (left iliac vein compression). DVT work-up (NICE NG158): 2-level Wells score. +1 each: active cancer; paralysis or recent plaster; bedridden over 3 days or major surgery within 12 weeks; tenderness along the deep veins; entire leg swollen; calf over 3 cm larger than the other side; pitting oedema in the symptomatic leg; collateral superficial veins; previous DVT; −2 if an alternative diagnosis is at least as likely; Score ≥ 2 (likely): proximal ultrasound within 4 hours. If not possible, D-dimer then interim anticoagulation. If the scan is negative but D-dimer positive, repeat the scan at 6–8 days; Score ≤ 1 (unlikely): D-dimer. If positive, ultrasound; Treat confirmed DVT with a DOAC (apixaban or rivaroxaban) or LMWH (pregnancy, cancer) for at least 3 months. Look for cancer only if clinical clues are present. Bilateral swelling suggests systemic causes: heart failure, renal or liver disease, drugs (amlodipine), hypoalbuminaemia, or venous disease.",
age: "Adults", specs: ["medicine","emerg","surg"],
keywords: ["unilateral leg swelling","swollen calf","DVT Wells score two-level","D-dimer DVT","proximal leg vein ultrasound 4 hours","NICE NG158 DVT","cellulitis vs DVT","ruptured Baker cyst","calf muscle tear","compartment syndrome leg","lymphoedema unilateral","May-Thurner"],
related: ["vte-adult","d-dimer-interpretation","ssti-adult","varicose-veins-adult","filariasis-lymphoedema","oedema-adult","compartment-adult","acute-limb-ischaemia","septic-arthritis-adult","hf-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Acute unilateral swelling = DVT until excluded: Wells ≥ 2 → ultrasound within 4 h (D-dimer and interim anticoagulation if delayed); Wells ≤ 1 → D-dimer; consider cellulitis, ruptured Baker cyst, muscle tear and compartment syndrome; chronic swelling — venous insufficiency, lymphoedema (filariasis) or pelvic compression.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Assume</h4><p>DVT.</p></div>
<div><h4>Wells ≥ 2</h4><p>Ultrasound.</p></div>
<div><h4>Wells ≤ 1</h4><p>D-dimer.</p></div>
<div><h4>Red, hot</h4><p>Cellulitis.</p></div>
<div><h4>Trauma + pain</h4><p>Compartment.</p></div>
<div><h4>Chronic</h4><p>Venous, lymphatic.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Doppler ultrasound is available at most regional and many district hospitals; D-dimer availability varies — where it is unavailable, use Wells with ultrasound; chronic lymphoedema needs long-term skin care and follow-up ${LB.loc()}.</p><p><b>Filariasis:</b> WHO's 2024 report names nine countries of its South-East Asia Region with lymphatic filariasis, and Bhutan is not one of them.${r(4,5)} India, Nepal and Bangladesh are (WHO counted Bangladesh as cleared by October 2024, but an old infection can still cause swelling). No survey from Bhutan was found, so ask about living or working in those countries; do not rule it out by address alone.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>A structured pathway avoids missed DVT and over-scanning ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Venous obstruction, inflammation, lymphatic failure or local injury.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Repeat scanning vs whole-leg ultrasound.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Onset, pain, redness, fever, trauma, cancer, immobility.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>DVT, cellulitis, Baker cyst, muscle injury, compartment syndrome, venous disease, lymphoedema.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Wells, D-dimer, proximal ultrasound.</li><li>FBC, CRP, U&amp;E, LFT before anticoagulation.</li></ul>
` },

{ id: "staging", title: "Leg swelling tool", html: `
<p>Tick Wells items and features: the tool scores and guides next steps.</p>
<div class="calc" data-calc="legswellcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>NG158 pathway.${r(1,2)}</li><li>Treat alternative causes.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("apixaban")}; ${dr("enoxaparin")}; ${dr("warfarin")}; ${dr("cefazolin")} (cellulitis IV).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: LMWH, left-leg DVT common.</li><li>Cancer: LMWH or DOAC.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Wells 3, scan tomorrow", "D-dimer, interim anticoagulation"],["Scan negative, D-dimer positive", "Repeat scan 6–8 days"],["Knee OA, sudden calf pain, ankle bruise", "Ruptured Baker cyst — ultrasound (exclude DVT)"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>PE, post-thrombotic syndrome, compartment necrosis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review anticoagulation at 3 months.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Unilateral leg swelling", [F.s("Two-level Wells"), F.a, F.d("Wells ≥ 2?"), F.b([["Yes", F.e("Ultrasound ≤ 4 h")], ["No", F.e("D-dimer → ultrasound if positive")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Calling every red leg cellulitis", "Missed DVT", "Wells"],["Using Wells alone to exclude", "Missed DVT", "D-dimer"],["Bilateral redness as cellulitis", "Wrong treatment", "Think stasis dermatitis"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "DVT likely score?", "Wells ≥ 2.")}
${qa("Intern/MO", "Scan delayed?", "D-dimer plus interim anticoagulation.")}
${qa("Specialist", "Negative scan, positive D-dimer?", "Repeat scan 6–8 days.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NICE NG158. Venous thromboembolic diseases (via search summary). <a href="https://www.nice.org.uk/guidance/ng158/chapter/recommendations" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-2">NICE QS201. Statement 3: Wells score and ultrasound (via search summary). <a href="https://www.nice.org.uk/guidance/qs201/chapter/quality-statement-3-proximal-leg-vein-ultrasound-scan-for-a-likely-deep-vein-thrombosis-wells" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-3">NICE NG158 visual summary (via search summary). <a href="https://nice.org.uk/guidance/ng158/resources/visual-summary-pdf-11193380893" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-4">World Health Organization. Global programme to eliminate lymphatic filariasis: progress report, 2024. Wkly Epidemiol Rec 2025;100(40):439–449 (Table 1). <a href="https://www.who.int/publications/i/item/who-wer10040-439-449" target="_blank" rel="noopener">WHO</a></li>
<li id="ref-5">Kapa DR, Mohamed AJ. Progress and impact of 20 years of a lymphatic filariasis elimination programme in South-East Asia. Int Health 2020;13:S17–21. <a href="https://doi.org/10.1093/inthealth/ihaa056" target="_blank" rel="noopener">doi</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Wells pathway, timing, repeat scan", "<span class='warn'>Search summary</span>", "NICE NG158/QS201"],["Full Wells items, differentials, treatment", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "legswellcalc"]], "qc")}
` }
]
});
