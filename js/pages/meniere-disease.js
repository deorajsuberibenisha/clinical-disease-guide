/* Ménière disease. NEW disease (batch N-56, 9 Dec 2026). Approach to vertigo: vertigo-adult page.
   Sources read: Bhutan STG 2024 (ENT chapter: tinnitus with vertigo and hearing loss may be due to Ménière disease; vomiting —
   movement-associated give cinnarizine). NEML 2025: promethazine 10/25 mg tablets and injection, hydrochlorothiazide 25 mg,
   ondansetron, diazepam. NIDCD Ménière's disease (Aug 2024: inner-ear disorder — vertigo, tinnitus, hearing loss, fullness;
   one ear usually, both in 15–25%; rare under 18, most often 40–60 years; endolymphatic hydrops; drop attacks; definite —
   ≥ 2 spontaneous vertigo episodes 20 min–12 h, low-to-medium frequency hearing loss on audiometry, fluctuating aural symptoms,
   not explained otherwise; probable without audiometry; no definitive test; MRI/CT to rule out other disease; salt 1,500–2,000
   mg/day and diuretic may help; quit smoking; drugs shorten attacks if taken early; vestibular rehabilitation; intratympanic
   gentamicin controls vertigo but raises hearing-loss risk; intratympanic steroids little hearing risk; endolymphatic sac
   decompression or vestibular nerve section; no evidence for acupuncture, tai chi, herbs).
   Merck Manual Professional, Ménière disease (Oct 2025, updated Sept 2026: clinical diagnosis; audiogram and gadolinium MRI to
   exclude e.g. vestibular schwannoma; bilateral symptoms raise likelihood of vestibular migraine; acute — prochlorperazine or
   promethazine orally or rectally every 6–8 h, ondansetron second line, antihistamines (meclizine, cyclizine, diphenhydramine)
   every 6 h, diazepam every 6–8 h — none effective as prophylaxis; prednisone 60 mg daily 1 week then taper over 1 week for
   severe/refractory; maintenance hydrochlorothiazide/triamterene 25/37.5 mg once daily or acetazolamide 250 mg twice daily;
   betahistine may be used (no dose given); salt < 1.5 g/day, avoid alcohol, limit caffeine (weak evidence); vestibular
   neurectomy relieves vertigo in about 95%). */
registerPage({
id: "meniere-disease",
title: "Ménière Disease",
subtitle: "An inner-ear disorder with attacks of spinning vertigo lasting 20 minutes to 12 hours, together with fluctuating hearing loss, ringing (tinnitus) and a full feeling in one ear. It is caused by excess inner-ear fluid (endolymphatic hydrops). There is no cure, but attacks can be eased with anti-sickness medicines, and a low-salt diet with a diuretic may reduce them.",
age: "Adults, most often 40–60 years; rare under 18", specs: ["ent", "neuro"],
keywords: ["meniere disease", "menieres disease", "ménière", "endolymphatic hydrops", "episodic vertigo", "fluctuating hearing loss", "aural fullness", "tinnitus vertigo", "drop attack", "tumarkin", "betahistine", "intratympanic gentamicin", "low salt diet vertigo"],
related: ["vertigo-adult", "tinnitus", "hearing-loss", "vestibular-schwannoma", "headache-adult"],
updated: "9 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Ménière disease = repeated spinning attacks of 20 minutes to 12 hours + low-frequency hearing loss on an audiogram + tinnitus or fullness in that ear. Seconds-long vertigo on turning the head is BPPV; days-long vertigo is vestibular neuritis (NIDCD).${r(2)}</p>
<div class="glance">
<div><h4>Who</h4><p>40–60 years; one ear (both in 15–25%) (NIDCD).</p></div>
<div><h4>Attack</h4><p>Vertigo 20 min–12 h (NIDCD).</p></div>
<div><h4>Test</h4><p>Audiogram; MRI to exclude other causes (Merck).</p></div>
<div><h4>Acute</h4><p>${dr("promethazine")} or prochlorperazine every 6–8 h (Merck).</p></div>
<div><h4>Prevent</h4><p>Salt &lt; 1.5–2 g/day + diuretic (Merck; NIDCD).</p></div>
<div><h4>Refractory</h4><p>Intratympanic steroid/gentamicin, surgery (NIDCD).</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan STG mentions Ménière disease as a cause of tinnitus with vertigo and hearing loss and advises cinnarizine for movement-associated vomiting. NEML: promethazine tablets and injection, hydrochlorothiazide 25 mg, ondansetron, diazepam. Audiometry is available at ENT units of the referral hospitals; MRI at JDWNRH.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Feature", "Detail (NIDCD)"], [
["Cause", "Endolymphatic hydrops — fluid build-up in the labyrinth"],
["Age", "Any, but mostly 40–60; rare under 18"],
["Side", "Usually one ear; both in 15–25%"],
["Course", "Attacks in clusters; no cure; may have drop attacks"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Ménière disease", [F.s("Excess endolymph (hydrops)"), F.a, F.e("Pressure disturbs cochlea + balance organ"), F.a, F.e("Attack: vertigo, roaring tinnitus, fullness, low-tone hearing loss"), F.a, F.e("Over years: fixed hearing loss")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "NIDCD", "Merck", "This guide"], [
["Salt limit", "1,500–2,000 mg/day", "&lt; 1.5 g/day", "≈ 1.5–2 g/day"],
["Betahistine", "—", "May be used, no dose", "Specialist option"],
["Bhutan STG antiemetic", "—", "Prochlorperazine/promethazine", "Promethazine (NEML) or cinnarizine (STG)"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Detail"], [
["Vertigo", "Spontaneous, 20 min–12 h, with nausea/vomiting (NIDCD)"],
["Hearing", "Low-to-mid-frequency loss, fluctuating (NIDCD)"],
["Ear", "Tinnitus, fullness (NIDCD)"],
["Drop attacks", "Sudden falls without loss of consciousness (NIDCD)"],
["Between attacks", "May be normal early"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Vestibular migraine", "Headache, both ears, photophobia (Merck)"],
["Vestibular schwannoma", "Progressive one-sided loss; MRI (Merck)"],
["BPPV", "Seconds, positional"],
["Vestibular neuritis", "One long attack, no hearing loss"],
["Stroke", "Neurological signs — emergency"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Note"], [
["Pure-tone audiogram", "Low-to-mid-frequency sensorineural loss (NIDCD)"],
["MRI with gadolinium", "Exclude schwannoma, other causes (Merck)"],
["Neurological exam", "Any focal sign → stroke pathway"]])}
` },

{ id: "staging", title: "Ménière diagnosis helper", html: `
<p>Tick the features; the tool applies the NIDCD definite/probable definition and suggests next steps.</p>
<div class="calc" data-calc="menierecrit"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Attack</b>: lie still; ${dr("promethazine")} or prochlorperazine orally/rectally every 6–8 h; ${dr("ondansetron")} second line; ${dr("diazepam")} every 6–8 h; antihistamines every 6 h (Merck).${r(3)}</li>
<li>Severe or refractory: prednisone 60 mg daily for 1 week, tapered over another week (Merck).</li>
<li><b>Prevention</b>: salt &lt; 1.5–2 g/day; limit alcohol and caffeine; stop smoking (Merck; NIDCD).</li>
<li>Diuretic: hydrochlorothiazide/triamterene 25/37.5 mg once daily, or ${dr("acetazolamide")} 250 mg twice daily (Merck).</li>
<li>Vestibular rehabilitation for ongoing imbalance (NIDCD).</li>
<li><b>Refractory</b>: intratympanic steroid (little hearing risk) or gentamicin (hearing-loss risk); endolymphatic sac decompression or vestibular nerve section (NIDCD).</li>
<li>Antiemetics and benzodiazepines do not prevent attacks (Merck).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Dose / use", "Notes"], [
[dr("promethazine"), "Orally or rectally every 6–8 h in attack (Merck)", "NEML; sedating"],
["Prochlorperazine", "Every 6–8 h in attack (Merck)", ""],
[dr("ondansetron"), "Second-line antiemetic (Merck)", "NEML"],
[dr("diazepam"), "Every 6–8 h in attack (Merck)", "Short term"],
["Hydrochlorothiazide/triamterene", "25/37.5 mg once daily (Merck)", "NEML has HCTZ 25 mg alone"],
[dr("acetazolamide"), "250 mg twice daily (Merck)", ""],
["Cinnarizine", "Movement-associated vomiting (STG)", "Dose not in STG text read"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Under 18", "Rare — look harder for other causes (NIDCD)"],
["Both ears affected", "Consider vestibular migraine (Merck)"],
["Drivers, climbers, roofers", "Drop attacks — safety advice"],
["Older adults", "Sedating drugs raise fall risk"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["45-year-old: third attack of spinning for 3 h, left ear roaring and full", "Audiogram; MRI; low salt + diuretic"],
["Vertigo with new limb weakness", "Not Ménière — stroke pathway"],
["Sudden falls without warning, known Ménière", "Drop attacks — ENT review"],
["Disabling attacks despite diuretic", "Intratympanic therapy (NIDCD)"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Permanent hearing loss", "Progressive"],
["Falls, injuries", "Drop attacks (NIDCD)"],
["Anxiety, depression", "Unpredictable attacks"],
["Hearing loss from gentamicin", "Intratympanic (NIDCD)"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Attack diary; repeat audiogram; review salt plan and diuretic tolerance.</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Audiograms in Ménière disease", src: "images/meniere-audiogram.png", mod: "Pure-tone audiograms", ctx: "Person with Ménière disease", loc: "Both ears, 2008 (left) and 2010 (right)", find: "The earlier chart (left) has thresholds near normal; the later chart (right) shows a clearly worse hearing threshold", interp: "Hearing in Ménière disease fluctuates and tends to worsen over time; an audiogram documenting the loss is part of the definite diagnosis (NIDCD)", by: "Ijustam", page: "https://commons.wikimedia.org/wiki/File:Menieres-hearing-loss.png", lic: "Public domain" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Recurrent vertigo attacks", [F.d("Neurological signs?"), F.a, F.b([["Yes", F.e("Stroke pathway")], ["No", F.d("Lasting 20 min–12 h with ear symptoms?")]]), F.a, F.b([["Yes", F.e("Audiogram + MRI → Ménière?")], ["No", F.e("BPPV, neuritis, migraine")]]), F.a, F.ok("Low salt, diuretic, attack plan")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Daily antiemetic to prevent attacks", "Not effective (Merck)", "Salt + diuretic"],
["No MRI for one-sided loss", "Schwannoma missed", "MRI (Merck)"],
["Calling all dizziness Ménière", "Over-diagnosis", "Use the definition"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Four features?", "Episodic vertigo, fluctuating hearing loss, tinnitus, aural fullness (NIDCD).")}
${qa("Intern/MO", "Vertigo duration in definite Ménière?", "20 minutes to 12 hours (NIDCD).")}
${qa("Specialist", "Intratympanic drug with hearing risk?", "Gentamicin (NIDCD).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 (ENT — tinnitus; vomiting). National Essential Medicines List 2025.</li>
<li id="ref-2">National Institute on Deafness and Other Communication Disorders (NIH). Ménière's disease. Aug 2024. <a href="https://www.nidcd.nih.gov/health/menieres-disease" target="_blank" rel="noopener">nidcd.nih.gov</a></li>
<li id="ref-3">Merck Manual Professional. Ménière disease. Oct 2025, updated Sept 2026. <a href="https://www.merckmanuals.com/professional/ear,-nose,-and-throat-disorders/inner-ear-disorders/meniere-disease" target="_blank" rel="noopener">merckmanuals.com</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Read directly</span>", "Mention only"],
["NIDCD", "<span class='pass'>Read directly</span>", "2024"],
["Merck", "<span class='pass'>Read directly</span>", "2026"],
["Salt limit", "<span class='pass'>2 sources</span>", "NIDCD, Merck"],
["Drug doses", "<span class='unv'>1 source</span>", "Merck; mg doses for antiemetics not given"],
["Calculator", "<span class='pass'>Tested</span>", "menierecrit"]], "qc")}` }
]
});
