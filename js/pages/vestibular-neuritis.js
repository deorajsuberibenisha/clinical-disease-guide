/* Vestibular neuritis (vestibular neuronitis) and labyrinthitis. NEW disease (batch N-84, 9 Dec 2026). Approach: vertigo-adult.
   Sources read: Bhutan STG 2024 (vomiting — movement-associated give cinnarizine). NEML 2025: promethazine, ondansetron, diazepam,
   prednisolone. Merck Manual Professional, Vestibular neuronitis (Oct 2025, updated Sept 2026: inflammation of the vestibular part
   of CN VIII, usually viral/post-viral, unilateral; incidence 11.7–15.5 per 100,000 per year, mean onset 52.3 years; single attack
   of severe vertigo with nausea, vomiting and persistent nystagmus toward the unaffected side lasting 7–10 days; can still walk;
   no tinnitus or hearing loss — hallmark (labyrinthitis has them); subsides over days–weeks; residual imbalance with rapid head
   movement; nystagmus unidirectional, horizontal, spontaneous, fast phase to unaffected ear; HINTS — peripheral: abnormal head
   impulse with corrective saccade toward the affected side, unidirectional horizontal nystagmus, no skew; central: normal head
   impulse, direction-changing/vertical/torsional nystagmus, skew present → emergency work-up; audiology, calorics, gadolinium MRI
   outside the emergency setting; symptomatic — prochlorperazine or promethazine orally or rectally every 6–8 h, antihistamines or
   benzodiazepines; optional glucocorticoid burst then taper (no dose given); IV fluids if prolonged vomiting; vestibular
   suppressants beyond several weeks highly discouraged — delay compensation, raise fall risk; vestibular rehabilitation). */
registerPage({
id: "vestibular-neuritis",
title: "Vestibular Neuritis and Labyrinthitis",
subtitle: "A single, sudden attack of severe spinning vertigo with vomiting, usually after a viral illness, caused by inflammation of the balance nerve on one side. Hearing is normal (if hearing is also lost, it is labyrinthitis). The worst lasts a few days and balance recovers over weeks — but the same picture can be a stroke, so the bedside HINTS examination matters.",
age: "Adults; mean onset about 52 years", specs: ["ent", "neuro", "emerg"],
keywords: ["vestibular neuritis", "vestibular neuronitis", "labyrinthitis", "acute vertigo", "acute vestibular syndrome", "HINTS exam", "head impulse test", "nystagmus", "skew deviation", "vertigo stroke", "vestibular rehabilitation"],
related: ["vertigo-adult", "meniere-disease", "stroke-adult", "hearing-loss", "vestibular-schwannoma"],
updated: "9 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Continuous vertigo for days + horizontal nystagmus beating one way + an abnormal head-impulse test + no skew = peripheral (vestibular neuritis). A <b>normal</b> head impulse, direction-changing or vertical nystagmus, or skew means stroke until proven otherwise (Merck).${r(1)}</p>
<div class="glance">
<div><h4>Who</h4><p>Mean age 52; after a viral illness (Merck).</p></div>
<div><h4>Attack</h4><p>Single severe episode; worst 7–10 days (Merck).</p></div>
<div><h4>Hearing</h4><p>Normal (neuritis); lost (labyrinthitis) (Merck).</p></div>
<div><h4>Bedside</h4><p>HINTS: head impulse, nystagmus, test of skew (Merck).</p></div>
<div><h4>Treat</h4><p>${dr("promethazine")} for a few days; rehab (Merck).</p></div>
<div><h4>Avoid</h4><p>Vestibular suppressants beyond several weeks (Merck).</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan STG advises cinnarizine for movement-associated vomiting; NEML has promethazine (tablet and injection), ondansetron, diazepam and prednisolone. CT does not reliably exclude a posterior-circulation stroke — the HINTS bedside exam is the key tool in district hospitals; refer any central sign urgently. Teach simple home balance exercises once the vomiting settles.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Feature", "Detail (Merck)"], [
["Cause", "Viral or post-viral inflammation of the vestibular nerve"],
["Incidence", "11.7–15.5 per 100,000 per year"],
["Side", "Usually one"],
["Labyrinthitis", "Same plus tinnitus or hearing loss"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Vestibular neuritis", [F.s("Virus inflames one vestibular nerve"), F.a, F.e("Sudden imbalance between two sides"), F.a, F.e("Vertigo, nystagmus, vomiting"), F.a, F.ok("Brain compensates over weeks")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck", "This guide"], [
["Steroids", "Optional burst then taper; no dose", "Specialist/judgement"],
["Antiemetic choice", "Prochlorperazine/promethazine", "Promethazine (NEML) or cinnarizine (STG)"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Detail (Merck)"], [
["Vertigo", "Severe, continuous, with nausea and vomiting"],
["Nystagmus", "Horizontal, one direction, fast phase toward healthy ear"],
["Gait", "Unsteady but can walk"],
["Hearing/tinnitus", "Absent in neuritis"],
["Recovery", "Days to weeks; residual imbalance on fast head turns"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Posterior circulation stroke", "Normal head impulse, direction-changing nystagmus, skew, can't walk, other signs (Merck)"],
["Ménière disease", "Recurrent 20 min–12 h, hearing loss"],
["BPPV", "Seconds, positional"],
["Vestibular migraine", "Headache, recurrent"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Note (Merck)"], [
["HINTS bedside exam", "Separates peripheral from central"],
["Neurological exam", "Any focal sign → emergency"],
["Audiometry", "Labyrinthitis vs neuritis"],
["MRI with gadolinium", "If any central concern; nerve may enhance"]])}
` },

{ id: "staging", title: "HINTS helper", html: `
<p>Record the three HINTS findings and red flags; the tool says peripheral or central (Merck). HINTS is for patients with continuous vertigo and nystagmus — not for positional or intermittent dizziness.</p>
<div class="calc" data-calc="hintscheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Symptom relief for the first days: ${dr("promethazine")} or prochlorperazine every 6–8 h, or an antihistamine or benzodiazepine (Merck).${r(1)}</li>
<li>IV fluids if vomiting persists (Merck).</li>
<li>Optional short steroid course then taper (Merck).</li>
<li><b>Stop vestibular suppressants early</b> — continuing beyond several weeks delays recovery and increases falls (Merck).</li>
<li><b>Vestibular rehabilitation</b> exercises (Merck).</li>
<li>Hearing loss present (labyrinthitis): audiology and ENT.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use", "Notes"], [
[dr("promethazine"), "Every 6–8 h, short term (Merck)", "NEML; sedating"],
["Prochlorperazine", "Every 6–8 h (Merck)", ""],
["Cinnarizine", "Movement-associated vomiting (STG)", ""],
[dr("diazepam"), "Short term (Merck)", "Falls risk"],
["Prednisolone", "Optional burst + taper (Merck)", "NEML; dose not stated in source"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Older adults, vascular risks", "Higher stroke probability — careful HINTS"],
["Living alone", "Falls; arrange support"],
["Drivers", "Not until vertigo settles"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["45-year-old after a cold: spinning 2 days, left-beating nystagmus, abnormal head impulse to the right", "Right vestibular neuritis — antiemetic, rehab"],
["Same symptoms, head impulse normal", "Central — urgent stroke work-up (Merck)"],
["Vertigo + new deafness in one ear", "Labyrinthitis — audiology/ENT"],
["Still dizzy at 6 weeks on daily promethazine", "Stop suppressant; vestibular rehab"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Persistent imbalance", "Permanent vestibular injury (Merck)"],
["Falls", "Especially with sedatives"],
["Missed stroke", "If HINTS not done"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Review in 1–2 weeks; refer to physiotherapy for vestibular rehab if imbalance persists (Merck).</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "The peripheral vestibular organs", src: "images/vestibular-organs.jpg", mod: "Labelled diagram", ctx: "Inner ear anatomy", loc: "Labyrinth", find: "The three semicircular canals, utricle and saccule, joined by the vestibular nerve", interp: "Vestibular neuritis inflames this nerve on one side, so the brain receives unequal signals — vertigo until it compensates (Merck)", by: "Pfeiffer C, Serino A, Blanke O (Front Integr Neurosci 2014)", page: "https://commons.wikimedia.org/wiki/File:Peripheral_vestibular_organs_in_the_inner_ear.jpg", lic: "CC BY 3.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Continuous vertigo + nystagmus", [F.e("Neuro exam + HINTS"), F.a, F.d("Any central sign?"), F.a, F.b([["Yes", F.e("Stroke pathway, MRI")], ["No", F.d("Hearing loss?")]]), F.a, F.b([["Yes", F.e("Labyrinthitis — ENT")], ["No", F.ok("Vestibular neuritis — short antiemetic, rehab")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Reassured by normal CT", "Misses posterior stroke", "HINTS"],
["Weeks of vestibular sedatives", "Delays recovery (Merck)", "Days only"],
["HINTS in positional dizziness", "Not valid", "Only continuous vertigo with nystagmus"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Hearing in vestibular neuritis?", "Normal (Merck).")}
${qa("Intern/MO", "Head impulse result in neuritis?", "Abnormal with corrective saccade (Merck).")}
${qa("Specialist", "Why limit suppressants?", "They delay central compensation and increase falls (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Vestibular neuronitis. Oct 2025, updated Sept 2026. <a href="https://www.merckmanuals.com/professional/ear,-nose,-and-throat-disorders/inner-ear-disorders/vestibular-neuronitis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 (vomiting). National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Read directly</span>", "Antiemetic advice"],
["Merck", "<span class='pass'>Read directly</span>", "2026"],
["Drug doses", "<span class='unv'>Not read</span>", "Source gives frequency only"],
["Calculator", "<span class='pass'>Tested</span>", "hintscheck"]], "qc")}` }
]
});
