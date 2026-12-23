/* Sudden sensorineural hearing loss (SSNHL) — NEW (batch N-207, 22 Dec 2026). Related: hearing-loss, tinnitus, vestibular-schwannoma, meniere-disease, vertigo-adult, vestibular-neuritis, otitis-adult, stroke-adult, diabetic-retinopathy, newborn-hearing-screening. Sources (search summaries): Chandrasekhar SS, et al. Clinical practice guideline: sudden hearing loss (update) (Otolaryngol Head Neck Surg 2019;161(1 suppl):S1–S45; PubMed 31369359; AAO-HNS bulletin; ASHA evidence map; DoD health.mil SSNHL coding guidance for otolaryngology, audiology, primary care; AAFP 2013 summary of original): SSNHL = acute sensorineural loss over 72 h, ≥ 30 dB in 3 consecutive frequencies vs prior audiogram or opposite ear; strong recommendation to distinguish SNHL from conductive loss at presentation; option — corticosteroids within 2 weeks; salvage intratympanic steroid (within 1 month / 2–6 weeks — sources differ); follow-up audiometry at end of treatment and within 6 months; retrocochlear pathology evaluation recommended. Prednisolone dosing, no routine CT/labs, HBOT within 3 months, no antivirals/vasodilators, rehabilitation, tuning forks recalled, marked. Calculator: ssnhlcalc. */
registerPage({
id: "sudden-sensorineural-hearing-loss",
title: "Sudden sensorineural hearing loss (SSNHL)",
subtitle: "Sudden sensorineural hearing loss is an otological emergency: sensorineural loss of 30 dB or more over 3 consecutive frequencies developing within 72 hours (AAO-HNS 2019). It is usually unilateral, often noticed on waking, with tinnitus, aural fullness or vertigo, and most cases are idiopathic. First distinguish it from conductive loss (wax, effusion), clinically with tuning forks: Weber lateralises to the better ear and Rinne is positive in SSNHL. Then confirm with audiometry. Exclude bilateral or simultaneous loss, recurrent episodes and focal neurology, which suggest stroke, autoimmune or systemic disease. Look for retrocochlear pathology (vestibular schwannoma) with MRI. Routine CT and routine lab panels are not recommended. Offer corticosteroids within 2 weeks of onset (e.g. prednisolone 1 mg/kg/day, maximum about 60 mg, for 7–14 days with taper). Offer intratympanic steroid as salvage if recovery is incomplete (within about 2–6 weeks), or as primary treatment when systemic steroids are contraindicated. Hyperbaric oxygen is an option within 3 months. Do not routinely use antivirals, vasodilators or thrombolytics. Repeat audiometry at the end of treatment and within 6 months, and offer hearing rehabilitation (hearing aids, CROS, cochlear implant) for persistent loss.",
age: "Adults (any age)", specs: ["ent","emerg"],
keywords: ["sudden sensorineural hearing loss","SSNHL","sudden deafness","sudden hearing loss","Weber Rinne","intratympanic steroid","oral prednisolone hearing loss","audiometry","vestibular schwannoma MRI","tinnitus sudden","hyperbaric oxygen hearing","AAO-HNS sudden hearing loss"],
related: ["hearing-loss","tinnitus","vestibular-schwannoma","meniere-disease","vertigo-adult","vestibular-neuritis","otitis-adult","stroke-adult","diabetic-retinopathy"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">SSNHL = ≥ 30 dB loss in 3 consecutive frequencies within 72 h;${r(1)} distinguish from conductive loss at presentation; steroids within 2 weeks; salvage intratympanic steroid if incomplete recovery;${r(1,2)} audiometry at end of treatment and within 6 months.${r(1)}</p>
<div class="glance">
<div><h4>Define</h4><p>≥ 30 dB, 72 h.</p></div>
<div><h4>Bedside</h4><p>Weber, Rinne.</p></div>
<div><h4>Confirm</h4><p>Audiogram.</p></div>
<div><h4>Treat</h4><p>Steroid &lt; 2 wk.</p></div>
<div><h4>Salvage</h4><p>Intratympanic.</p></div>
<div><h4>Image</h4><p>MRI IAM.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Audiometry is available at JDWNRH and some regional hospitals; if unavailable, use 512 Hz tuning forks and start oral prednisolone promptly when sensorineural loss is likely and no contraindication exists, then refer to ENT ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>About a third to two-thirds recover spontaneously, mostly in the first 2 weeks ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Proposed viral, vascular, autoimmune, or membrane rupture mechanisms; most idiopathic.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Salvage timing (1 month vs 2–6 weeks).${r(2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Sudden unilateral deafness, tinnitus, fullness, vertigo (worse prognosis).</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Wax, otitis media with effusion, vestibular schwannoma, Ménière's, stroke (AICA), autoimmune inner ear disease, ototoxicity, trauma/barotrauma.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Otoscopy; tuning forks; pure-tone audiometry.</li><li>MRI internal auditory meatus (retrocochlear).</li><li>No routine CT or labs; targeted tests if history suggests.</li></ul>
` },

{ id: "staging", title: "SSNHL tool", html: `
<p>Enter findings: the tool checks criteria and treatment window.</p>
<div class="calc" data-calc="ssnhlcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Oral prednisolone within 2 weeks (e.g. 1 mg/kg, max 60 mg, 7–14 days).${r(1)}</li><li>Intratympanic steroid salvage or if systemic contraindicated.${r(2)}</li><li>Hyperbaric oxygen option within 3 months.</li><li>Counsel; repeat audiometry; hearing rehabilitation.${r(1)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("prednisolone")}; ${dr("dexamethasone")} (intratympanic); ${dr("methylprednisolone")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Diabetes: monitor glucose on steroids; consider intratympanic.</li><li>Children: consider congenital CMV, trauma.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Hearing loss + ataxia, dysarthria", "Stroke pathway"],["Presents at 4 weeks", "Steroid benefit uncertain; IT salvage"],["Bilateral sudden loss", "Systemic/autoimmune/drug work-up"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Permanent hearing loss, tinnitus, imbalance.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Audiometry at end of treatment and within 6 months.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Sudden hearing loss", [F.s("Otoscopy, tuning forks"), F.a, F.d("Sensorineural?"), F.b([["Yes", F.e("Steroids &lt; 2 wk, audiogram, MRI")], ["No", F.e("Treat conductive cause")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Diagnosing wax/ear infection", "Missed window", "Tuning forks"],["Antivirals routinely", "No benefit", "Steroids"],["No MRI", "Missed schwannoma", "Image"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Weber in right SSNHL?", "Lateralises to left (better ear).")}
${qa("Intern/MO", "Steroid window?", "Within 2 weeks.")}
${qa("Specialist", "Salvage therapy?", "Intratympanic steroid.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Chandrasekhar SS, et al. Sudden hearing loss guideline update 2019 (PubMed 31369359) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/31369359/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">AAO-HNS Bulletin. Sudden hearing loss update (via search summary). <a href="https://bulletin.entnet.org/home/article/21247640/sudden-hearing-loss-update" target="_blank" rel="noopener">AAO-HNS</a></li>
<li id="ref-3">DoD. SSNHL coding guidance — primary care (via search summary). <a href="https://www.health.mil/Reference-Center/Clinical-Practice-Guidelines/2024/11/25/SSNHL-Coding-Guidance--Primary-Care" target="_blank" rel="noopener">health.mil</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Definition, conductive exclusion, steroids, salvage, audiometry", "<span class='warn'>Search summary</span>", "AAO-HNS 2019"],["Doses, HBOT, no routine CT", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "ssnhlcalc"]], "qc")}
` }
]
});
