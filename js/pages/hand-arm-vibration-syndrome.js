/* Hand-arm vibration syndrome (vibration white finger) — NEW (batch N-260, 22 Dec 2026). Related: raynaud-phenomenon, carpal-tunnel-adult, occupational-health, noise-induced-hearing-loss, neuropathy-adult, hand-pain-approach, tobacco-dependence, systemic-sclerosis, thoracic-outlet-syndrome, hypothermia-frostbite. Sources: no search run for this topic this batch — content recalled from EU Physical Agents (Vibration) Directive 2002/44/EC and UK Control of Vibration at Work Regulations 2005 (EAV 2.5 m/s², ELV 5 m/s² A(8)), HSE L140 guidance and health surveillance tiers, Stockholm Workshop Scale (1987), marked. Calculator: havscalc. */
registerPage({
id: "hand-arm-vibration-syndrome",
title: "Hand-arm vibration syndrome (vibration white finger)",
subtitle: "An occupational disease caused by regular use of vibrating tools (chainsaws, grinders, jackhammers, rock drills, power tools). It has 3 components: Vascular: secondary Raynaud's (vibration white finger): blanching from the fingertips, triggered by cold and wet; Sensorineural: numbness, tingling, reduced dexterity and sensation. Carpal tunnel syndrome is also more common; Musculoskeletal: grip weakness, pain; Risk rises with daily vibration exposure (A(8)): EU exposure action value 2.5 m/s², limit value 5 m/s². Smoking and cold worsen it. Staging: Stockholm Workshop Scale. Vascular stages 0–4: from no attacks, to occasional tips, to frequent whole-finger attacks, to trophic skin changes; Sensorineural stages 0SN–3SN; Assessment: occupational history (tool type, hours, years), symptom questionnaire, Raynaud's features, exclusion of other causes (connective tissue disease: ANA, ESR; thoracic outlet; diabetes); Tinel's and Phalen's, monofilament, Purdue pegboard; nerve conduction if carpal tunnel is suspected; cold provocation tests (specialist). Management: Reduce exposure: low-vibration tools, maintenance, shorter use, job rotation; Keep hands warm and dry (gloves, heated handles); Stop smoking; Calcium channel blockers (nifedipine) for severe Raynaud's; Carpal tunnel release if indicated; Health surveillance (annual questionnaire) for exposed workers; reportable occupational disease in many countries; Early stages may improve if exposure stops; advanced vascular and neurological damage is often permanent;",
age: "Working adults", specs: ["rheum","neuro"],
keywords: ["hand-arm vibration syndrome","HAVS","vibration white finger","occupational Raynaud's","chainsaw operator","Stockholm workshop scale","A(8) vibration exposure","exposure action value 2.5","carpal tunnel vibration","health surveillance vibration","nifedipine Raynaud","rock drill workers"],
related: ["raynaud-phenomenon","carpal-tunnel-adult","occupational-health","noise-induced-hearing-loss","neuropathy-adult","hand-pain-approach","tobacco-dependence","systemic-sclerosis","thoracic-outlet-syndrome","hypothermia-frostbite"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Worker using vibrating tools with white, numb fingers in the cold → HAVS: stage with the Stockholm scale, exclude other Raynaud's causes and carpal tunnel, reduce vibration exposure (A(8) action value 2.5, limit 5 m/s²), keep hands warm, stop smoking, nifedipine if severe; early disease can improve if exposure stops.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Tools</h4><p>Chainsaw, drill.</p></div>
<div><h4>Vascular</h4><p>White fingers.</p></div>
<div><h4>Neuro</h4><p>Numbness.</p></div>
<div><h4>Action</h4><p>A(8) 2.5.</p></div>
<div><h4>Limit</h4><p>A(8) 5.</p></div>
<div><h4>Key</h4><p>Reduce exposure.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Chainsaw operators in forestry, hydropower tunnel and road workers using rock drills and jackhammers are exposed in Bhutan's cold climate, which worsens symptoms; occupational health surveillance is limited — ask about tools in hand complaints ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Preventable occupational disease ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Vibration damages digital arteries (intimal thickening), nerves and mechanoreceptors.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Exposure thresholds by jurisdiction.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Blanching, numbness, clumsiness, weak grip.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Primary Raynaud's, SSc, CTS, cervical radiculopathy, diabetes.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>ANA, ESR, glucose; NCS if CTS; cold provocation (specialist).</li></ul>
` },

{ id: "staging", title: "Vibration exposure tool", html: `
<p>Enter tool vibration and hours: the tool calculates A(8) and stage.</p>
<div class="calc" data-calc="havscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Exposure control; warmth; nifedipine.${r(2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("nifedipine")} (Raynaud's); ${dr("amlodipine")} alternative.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Smokers: worse.</li><li>Young workers: surveillance from start.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Chainsaw 6 h/day, 8 m/s² tool", "A(8) ≈ 6.9 — above limit; reduce urgently"],["Unilateral white fingers + ANA positive", "Consider SSc"],["Stage 3V, wants to keep job", "Redeploy away from vibration"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Permanent disability, digital ulcers, job loss.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Annual health surveillance.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("White/numb fingers + vibrating tools", [F.s("Stage, exclude other causes"), F.a, F.d("Stage ≥ 2 or A(8) > 5?"), F.b([["Yes", F.e("Remove/restrict exposure, specialist")], ["No", F.e("Controls + surveillance")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelling as primary Raynaud's", "Ongoing exposure", "Occupational history"],["Ignoring sensory symptoms", "Permanent loss", "SN staging"],["No exposure reduction", "Progression", "Engineering controls"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Three components?", "Vascular, neurological, musculoskeletal.")}
${qa("Intern/MO", "Action value?", "A(8) 2.5 m/s².")}
${qa("Specialist", "Staging scale?", "Stockholm Workshop Scale.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">EU Directive 2002/44/EC — vibration (recalled, not searched). <a href="https://osha.europa.eu/en/legislation/directives/19" target="_blank" rel="noopener">EU-OSHA</a></li>
<li id="ref-2">HSE. Hand-arm vibration at work (L140) (recalled). <a href="https://www.hse.gov.uk/vibration/hav/" target="_blank" rel="noopener">HSE</a></li>
<li id="ref-3">HAVS review (recalled). <a href="https://www.ncbi.nlm.nih.gov/books/NBK557583/" target="_blank" rel="noopener">StatPearls</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Thresholds, staging, management", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "havscalc"]], "qc")}
` }
]
});
