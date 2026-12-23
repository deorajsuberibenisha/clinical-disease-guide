/* Circadian rhythm sleep–wake disorders (shift work, delayed and advanced sleep phase) — NEW (batch N-268, 22 Dec 2026). Related: insomnia-adult, jet-lag, sleep-problems-child, narcolepsy, osa-adult, occupational-health, health-worker-burnout, adolescent-health, low-vision, dementia-adult. Sources: no search run for this topic this batch — content recalled from ICSD-3-TR (AASM 2023), AASM clinical practice guideline for intrinsic circadian rhythm sleep–wake disorders (Auger, J Clin Sleep Med 2015), IARC Monograph 124 (2020: night shift work Group 2A), shift-design evidence (HSE UK guidance), marked. Calculator: circadiancalc. */
registerPage({
id: "circadian-rhythm-sleep-disorders",
title: "Circadian rhythm sleep–wake disorders (shift work, delayed and advanced sleep phase)",
subtitle: "Mismatch between the internal body clock (suprachiasmatic nucleus, entrained mainly by light) and the desired or required sleep schedule. The result is insomnia and/or excessive sleepiness, with normal sleep when the person can sleep at their preferred time. Types (ICSD-3): Delayed sleep–wake phase disorder (DSWPD): falls asleep very late (e.g. 2–6 am) and wakes late; common in adolescents and young adults (5–15%); presents as \"insomnia\", school refusal or late arrival, and daytime sleepiness on school or work days; Advanced sleep–wake phase disorder: sleepy early evening, wakes very early (older adults, familial); Shift work disorder: insomnia or sleepiness linked to night or rotating shifts (affects 10–30% of shift workers). Linked with accidents, errors, GI upset, metabolic syndrome, cardiovascular disease and mood disorders; IARC classifies night shift work as probably carcinogenic; Jet lag disorder (separate page); Non-24-hour sleep–wake rhythm disorder (most often in totally blind people); Irregular sleep–wake rhythm (dementia, brain injury, institutional care); Assessment: sleep diary or actigraphy for at least 7–14 days, including free days; Morningness–Eveningness Questionnaire; screen for depression, substance use, OSA, poor sleep hygiene and screen use; consider dim-light melatonin onset (research or specialist). Management (AASM 2015 guideline, recalled): Delayed phase: timed melatonin (0.5–3 mg) 3–5 hours before habitual sleep onset (e.g. early evening); bright light (10,000 lux for 30 minutes) immediately on waking; avoid evening light and screens; fixed wake time, including weekends; gradual advancement of bedtime (15–30 minutes every few days); CBT-I elements; Advanced phase: evening bright light; avoid early morning light; Shift work: plan schedules (forward rotation: day, then evening, then night; limit consecutive nights; at least 11 hours between shifts); a 20–30 minute nap before or during the night shift; bright light during the early night shift; dark glasses on the drive home; blackout curtains, earplugs and a protected sleep period of 7–9 hours; caffeine early in the shift only; melatonin before daytime sleep; modafinil or armodafinil (where licensed) for severe sleepiness at work; avoid driving when drowsy; Non-24: melatonin (or tasimelteon) at a fixed time each evening; Irregular rhythm (dementia): daytime light and activity, structured routine, reduce daytime napping, avoid sedatives; Avoid hypnotics as a long-term solution.",
age: "Adolescents and adults", specs: ["neuro","psych","ph"],
keywords: ["circadian rhythm sleep disorder","delayed sleep phase syndrome adolescents","advanced sleep phase","shift work sleep disorder","night shift health effects","sleep diary actigraphy","timed melatonin evening","bright light therapy morning","forward rotating shifts","strategic nap night shift","non 24 hour blind","irregular sleep wake rhythm dementia"],
related: ["insomnia-adult","jet-lag","sleep-problems-child","narcolepsy","osa-adult","occupational-health","health-worker-burnout","adolescent-health","dementia-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">"Insomnia" with normal sleep at the preferred time suggests a circadian disorder: confirm with a 1–2-week sleep diary/actigraphy; delayed phase (teenagers) → low-dose melatonin in the early evening, bright morning light, fixed wake time; shift work → forward-rotating schedules, a pre-shift nap, light timing, protected daytime sleep and no drowsy driving.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Diary</h4><p>7–14 days.</p></div>
<div><h4>Delayed</h4><p>Teens.</p></div>
<div><h4>Melatonin</h4><p>Early evening.</p></div>
<div><h4>Light</h4><p>On waking.</p></div>
<div><h4>Shifts</h4><p>Rotate forward.</p></div>
<div><h4>Driving</h4><p>Not drowsy.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Nurses, doctors, security and hydropower workers in Bhutan work night shifts — rostering with forward rotation, a short nap before night duty, and safe transport home reduce errors and accidents; for students with very late sleep, phone use at night is a frequent driver ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Clock problems, not sleep-generation problems ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>SCN pacemaker; light suppresses melatonin; phase response curves.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Melatonin dose and timing; evidence quality low–moderate.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Sleep-onset or early-morning insomnia; sleepiness at required times; normal sleep on free schedule.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Insomnia disorder, depression, OSA, narcolepsy, substance use, poor sleep hygiene.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Sleep diary/actigraphy; PSG only if other disorder suspected.</li></ul>
` },

{ id: "staging", title: "Circadian disorder helper", html: `
<p>Enter usual sleep times: the tool suggests type and timing of melatonin/light.</p>
<div class="calc" data-calc="circadiancalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Chronotherapy, light, melatonin, schedule design.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Melatonin (low dose, timed); modafinil for shift work sleepiness (where licensed); avoid long-term hypnotics.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Adolescents: school schedules, screens.</li><li>Blind people: non-24 — fixed-time melatonin.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["16-year-old sleeps 3 am–noon, late for school", "DSWPD — melatonin 5 pm, morning light, fixed wake"],["Nurse sleepy driving home after nights", "Nap before shift, avoid driving drowsy, review roster"],["Dementia, awake at night, naps by day", "Daytime light/activity, routine; avoid sedatives"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Accidents, academic/work failure, depression, metabolic and cardiovascular risk.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Repeat diary after 4–6 weeks.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Sleep at wrong times", [F.s("Sleep diary 1–2 weeks"), F.a, F.d("Normal sleep on free days at shifted time?"), F.b([["Yes", F.e("Circadian disorder — light + melatonin timing")], ["No", F.e("Insomnia/other sleep disorder")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Melatonin at bedtime for delayed phase", "Weak effect", "Give 3–5 h earlier"],["Hypnotics for shift work", "Dependence, accidents", "Schedule/light"],["Labelling teen as lazy", "Missed disorder", "Diary"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Main zeitgeber?", "Light.")}
${qa("Intern/MO", "DSWPD melatonin timing?", "3–5 h before habitual sleep onset.")}
${qa("Specialist", "Best shift rotation direction?", "Forward (day → evening → night).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Auger RR, et al. AASM guideline: intrinsic circadian rhythm sleep–wake disorders (2015) (recalled, not searched). <a href="https://pubmed.ncbi.nlm.nih.gov/26414986/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">AASM. ICSD-3-TR (2023) (recalled). <a href="https://aasm.org/clinical-resources/international-classification-sleep-disorders/" target="_blank" rel="noopener">AASM</a></li>
<li id="ref-3">IARC Monographs Vol 124: Night shift work (2020) (recalled). <a href="https://publications.iarc.who.int/593" target="_blank" rel="noopener">IARC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Types, melatonin/light timing, shift advice", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "circadiancalc"]], "qc")}
` }
]
});
