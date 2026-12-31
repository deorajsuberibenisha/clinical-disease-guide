/* Thromboangiitis obliterans (Buerger disease) — NEW (batch N-401, 22 Dec 2026). Related: pad-adult, tobacco-dependence, raynaud-phenomenon, leg-ulcer-approach, upper-extremity-dvt, scleroderma-ctd, diabeticfoot-adult, cannabis-use, hypothermia-frostbite, superficial-thrombophlebitis. Sources (search summaries): Merck Manual Professional, Thromboangiitis obliterans (tobacco cessation, iloprost dose, empirical drugs without data); StatPearls NBK430858 (limited surgery, amputation); PMC4404841, PMC5067065, PMC4840397 reviews (1–2 cigarettes perpetuate disease, NRT caution, iloprost rest pain vs healing, cessation pharmacotherapy). Demographics, pathology, clinical features, angiographic signs, exclusion list, Shionoya/Olin criteria (not confirmed) and adjunct treatments recalled, marked. Calculator: taocalc. */
registerPage({
id: "thromboangiitis-obliterans",
title: "Thromboangiitis obliterans (Buerger disease)",
subtitle: "Merck Manual, StatPearls NBK430858 and reviews (via search summary): treatment centres on complete tobacco cessation — prognosis excellent if tobacco stopped, otherwise disease progresses, often to amputation; even 1–2 cigarettes a day, and possibly nicotine replacement, can keep disease active; cessation pharmacotherapy (bupropion, varenicline) and group therapy suggested; IV iloprost (0.5–2 ng/kg/min over 6 h) in the early cessation phase may prevent amputation and relieves rest pain better than placebo, without proven ulcer healing benefit; surgery limited (often no distal target for bypass); amputation for non-healing ulcers, gangrene or persistent pain in those who keep smoking; pentoxifylline, calcium channel blockers and thromboxane inhibitors may be tried empirically without supporting data; diagnosis — clinical findings, non-invasive vascular testing, angiography and exclusion of other causes. Recalled: young (under 45–50) male smokers, also smokeless tobacco and cannabis users; South and East Asia/Middle East more common; segmental inflammatory thrombosis of small and medium arteries and veins of hands and feet; features — claudication of foot arch/calf, rest pain, digital ulcers, gangrene, Raynaud phenomenon, migratory superficial thrombophlebitis, upper limb involvement (abnormal Allen test); angiography — distal segmental occlusions, corkscrew collaterals; exclude diabetes, hyperlipidaemia, embolic source, thrombophilia, autoimmune disease (Shionoya/Olin criteria — recalled, not confirmed by search); wound care, analgesia, avoid cold/trauma; sympathectomy, spinal cord stimulation in some.",
age: "Young adults (usually under 45–50), mainly men who use tobacco", specs: ["cardio","surg","medicine"],
keywords: ["buerger disease","thromboangiitis obliterans","tao","young smoker gangrene","digital ischaemia smoker","smoker finger ulcers","tobacco toe gangrene","corkscrew collaterals","migratory thrombophlebitis smoker"],
related: ["pad-adult","tobacco-dependence","raynaud-phenomenon","leg-ulcer-approach","upper-extremity-dvt","scleroderma-ctd","diabeticfoot-adult","cannabis-use","hypothermia-frostbite","superficial-thrombophlebitis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A young person who smokes or chews tobacco with painful, cold, ulcerated fingers or toes, foot-arch claudication, or tender red cords along superficial veins may have Buerger disease — inflammatory blockage of small arteries of the hands and feet; after excluding diabetes, embolism, autoimmune disease and clotting disorders, the only treatment that saves the limb is stopping all tobacco completely and for good; wound care, pain relief and iloprost help in the meantime, but continued smoking leads to amputation.${r(1,2)}</p>
<div class="glance">
<div><h4>Who</h4><p>Young tobacco users.</p></div>
<div><h4>Where</h4><p>Fingers, toes.</p></div>
<div><h4>Signs</h4><p>Ulcers, phlebitis.</p></div>
<div><h4>Exclude</h4><p>DM, emboli, CTD.</p></div>
<div><h4>Key</h4><p>Total tobacco stop.</p></div>
<div><h4>Else</h4><p>Amputation.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, Buerger disease is seen in young men who smoke or chew tobacco (including smuggled products despite the Tobacco Control Act); link to tobacco cessation services, treat ulcers early, and refer to the surgical/vascular team at JDWNRH; even occasional smoking or chewing keeps the disease active ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>More common in Asia and the Middle East; strongly tied to any form of tobacco (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Segmental, highly cellular inflammatory thrombus in small and medium arteries and veins of the limbs, with relatively preserved vessel wall, triggered by tobacco exposure in susceptible people.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Whether nicotine replacement is safe is debated; some advise avoiding all nicotine.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Foot-arch or calf claudication, rest pain, cold sensitive digits.</li><li>Digital ulcers and gangrene, often several limbs including hands.</li><li>Raynaud phenomenon; migratory superficial thrombophlebitis.</li><li>Absent distal pulses, abnormal Allen test.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Atherosclerotic PAD", "Older, proximal disease, diabetes, lipids"],["Embolic disease", "Cardiac source, sudden onset"],["Systemic sclerosis / CTD", "Skin changes, antibodies"],["Antiphospholipid syndrome", "Clots, pregnancy loss, antibodies"],["Frostbite / vibration injury", "Exposure history"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Glucose/HbA1c, lipids, ESR/CRP, ANA, anticentromere, antiphospholipid antibodies, thrombophilia if indicated.</li><li>Echocardiogram (embolic source); ankle–brachial index, Doppler.</li><li>Angiography: distal segmental occlusions, corkscrew collaterals.</li></ul>
` },

{ id: "staging", title: "Buerger tool", html: `
<p>Enter age and findings: the tool estimates fit and actions.</p>
<div class="calc" data-calc="taocalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Complete cessation of all tobacco (smoked and chewed) — counselling, bupropion or varenicline; avoid second-hand smoke.${r(1,2)}</li><li>Wound care, analgesia, protect from cold and trauma; treat infection.</li><li>IV iloprost in critical ischaemia during early cessation.</li><li>Empirical: ${dr("cilostazol")}, ${dr("pentoxifylline")}, ${dr("amlodipine")}, ${dr("aspirin")}.</li><li>Amputation for non-healing gangrene or pain.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Nicotine replacement may sustain disease — use cautiously; prefer non-nicotine aids.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Women: rising numbers with tobacco use.</li><li>Cannabis users: similar arteritis described.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Patient cuts down to 2 cigarettes a day", "Explain total cessation is needed"],["Gangrenous toe with continued smoking", "Amputation likely; keep pushing cessation"],["Young diabetic smoker with toe ulcer", "Consider atherosclerosis and diabetic foot"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Gangrene, amputation, chronic pain, infection.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Regular review of tobacco status (cotinine), wounds and pulses.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Young smoker with digital ischaemia", [F.s("Exclude DM, emboli, CTD, thrombophilia"), F.a, F.d("Buerger likely?"), F.b([["Yes", F.e("Total tobacco stop, wound care, iloprost")], ["No", F.e("Treat alternative cause")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Accepting reduced smoking", "Progression", "Insist on total cessation"],["Ignoring chewed tobacco", "Ongoing disease", "Ask about all forms"],["Bypass surgery expectations", "Usually no target", "Set realistic goals"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Main risk factor?", "Tobacco use.")}
${qa("Intern/MO", "Angiographic sign?", "Corkscrew collaterals with distal segmental occlusions.")}
${qa("Specialist", "Role of iloprost?", "Relieves rest pain and may reduce amputation in early cessation phase.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Thromboangiitis obliterans (via search summary). <a href="https://www.merckmanuals.com/professional/cardiovascular-disorders/peripheral-artery-disorders/thromboangiitis-obliterans" target="_blank" rel="noopener">Merck</a></li>
<li id="ref-2">StatPearls. Buerger disease (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK430858/" target="_blank" rel="noopener">NCBI</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Cessation, iloprost, surgery, empirical drugs", "<span class='warn'>Search summary</span>", "Merck/StatPearls"],["Features, angiography, criteria", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "taocalc"]], "qc")}
` }
]
});
