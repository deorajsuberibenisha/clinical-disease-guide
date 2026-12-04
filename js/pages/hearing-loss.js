/* Hearing loss, including sudden sensorineural hearing loss — adults (child note). NEW page (batch N-15, 4 Dec 2026, session f75a768b).
   Sources read directly: NICE NG98 Hearing loss in adults: assessment and management (read 4 Dec 2026: 1.1.1 exclude impacted wax and acute
   infection, then audiological assessment; 1.1.2 sudden (≤3 days) within past 30 days → immediate referral (seen within 24 h) to ENT/ED; sudden
   >30 days ago or rapidly worsening over 4–90 days → urgent (2 weeks); 1.1.3 unilateral loss + altered sensation/facial droop → immediate, stroke
   pathway if suspected; 1.1.4 immunocompromised with otalgia + otorrhoea not responding in 72 h → immediate; 1.1.5 Chinese/south-east Asian origin
   with middle-ear effusion not from URTI → consider suspected-cancer referral (nasopharyngeal); 1.1.6 refer unilateral/asymmetric, fluctuating loss,
   hyperacusis, unilateral/pulsatile/changed tinnitus, unresolved/recurrent vertigo, non-age-related loss; 1.1.7 canal obstruction, pain ≥1 week,
   persistent discharge, abnormal drum, effusion; 1.1.8–1.1.10 hearing checks in dementia/MCI and learning disability; 1.2 earwax — remove if
   symptomatic, no manual syringing, softeners before irrigation, no cotton buds; 1.3 MRI internal auditory meati if localising signs; consider if
   ≥15 dB asymmetry at 2 adjacent frequencies). NEML 2025: prednisolone, ciprofloxacin ear/eye drops, sodium bicarbonate/olive-oil type softeners
   not verified. Tuning-fork tests, steroid dosing for sudden SNHL, noise and ototoxic causes, childhood screening are standard — marked.
   Covers remaining-list item 'Hearing loss, including sudden sensorineural loss'. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "hearing-loss",
title: "Hearing Loss (incl. sudden sensorineural loss)",
subtitle: "Check for wax and infection first; sudden hearing loss in one ear within the last 30 days is an emergency (ENT within 24 hours, often steroids); unilateral or asymmetric loss, facial weakness or persistent discharge need specialist review",
age: "Adult (child note)", specs: ["ent", "medicine", "neuro", "paeds"],
keywords: ["hearing loss", "deafness", "sudden sensorineural hearing loss", "SSNHL", "sudden deafness", "earwax", "ear wax", "presbycusis", "noise-induced hearing loss", "tinnitus", "Rinne", "Weber", "vestibular schwannoma", "acoustic neuroma", "ototoxic drugs", "audiometry", "hearing aid"],
related: ["otitis-adult", "otitis-child", "ent-foreignbody", "dementia-adult", "stroke-adult", "devdelay-child", "meningitis-child", "bells-palsy-adult"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Most hearing loss is gradual (age, noise, wax, otitis media). <b>Sudden</b> loss — over ≤3 days — is an emergency because early treatment improves recovery ${r(1)} ${LB.exp("STEROID BENEFIT — STANDARD")}.</p>
<div class="glance">
<div><h4>First</h4><p>Look in the ear: wax, otitis externa, otitis media, perforation, foreign body ${r(1)}.</p></div>
<div><h4>Sudden</h4><p>≤3 days onset, within 30 days, no external/middle-ear cause → ENT or ED <b>within 24 h</b> ${r(1)}.</p></div>
<div><h4>Refer urgently</h4><p>Rapid worsening (4–90 days), sudden loss &gt;30 days ago — within 2 weeks; facial droop or numbness — immediately/stroke pathway ${r(1)}.</p></div>
<div><h4>Specialist</h4><p>Unilateral/asymmetric loss, pulsatile or one-sided tinnitus, recurrent vertigo, persistent discharge, abnormal drum ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Audiology and ENT services are at JDWNRH and regional referral hospitals ${LB.loc()}. Chronic suppurative otitis media is a common cause of hearing loss in Bhutan — see ${P("otitis-adult", "Otitis (adult)")} ${LB.exp("STANDARD")}. Ask about ototoxic drugs (gentamicin, streptomycin/amikacin in TB treatment) ${LB.exp("STANDARD")}.</p>`)}
` },

{ id: "overview", title: "Types and causes", html: `
${tbl(["Type", "Causes"], [
["Conductive (outer/middle ear)", "Wax, otitis externa, otitis media/effusion, perforation, CSOM, foreign body, otosclerosis " + LB.exp("STANDARD")],
["Sensorineural (inner ear/nerve)", "Age (presbycusis), noise, ototoxic drugs, meningitis, Ménière disease, vestibular schwannoma, sudden idiopathic SNHL " + LB.exp("STANDARD")],
["Sudden SNHL", "≥30 dB loss over 3 contiguous frequencies within 72 h — mostly idiopathic; also viral, vascular, autoimmune, tumour " + LB.exp("DEFINITION STANDARD")]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `${F.chart("Hearing", [F.s("Sound → canal → drum → ossicles (conductive) → cochlea → nerve (sensorineural)"), F.a, F.e("Block anywhere = loss; cochlear hair-cell damage is usually permanent")])} <p>${LB.exp("STANDARD")}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "NICE NG98", "Local reality", "This guide"], [
["Sudden SNHL", "ENT within 24 h", "ENT at referral hospitals", "Same-day referral; start steroid if ENT delayed (after excluding middle-ear cause) " + r(1) + " " + LB.exp("STANDARD")],
["Earwax", "No manual syringing", "Syringing common", "Softeners; electronic irrigation or manual removal by trained staff " + r(1)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Gradual bilateral loss with difficulty in noise (presbycusis, noise) ${LB.exp("STANDARD")}.</li>
<li>Sudden one-sided loss, often on waking, with fullness, tinnitus, vertigo ${LB.exp("STANDARD")}.</li>
<li>Tuning fork (512 Hz): in sensorineural loss Weber lateralises to the better ear and Rinne is positive; in conductive loss Weber goes to the affected ear and Rinne is negative ${LB.exp("STANDARD")}.</li>
</ul>
<h3>The typical patient</h3>
<p>A 48-year-old man from Paro woke 2 days ago with muffled hearing and ringing in his right ear. Ear canal and drum normal; Weber lateralises left. <b>Sudden sensorineural hearing loss</b>: refer to ENT within 24 hours for audiometry; oral steroid is commonly started early ${r(1)} ${LB.exp("STEROID STANDARD")}.</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Wax", "Seen on otoscopy " + r(1)],
["Otitis media with effusion / CSOM", "Dull or perforated drum, discharge " + P("otitis-adult", "Otitis")],
["Stroke (AICA territory)", "Vertigo, ataxia, facial numbness/droop " + r(1) + " " + P("stroke-adult", "Stroke")],
["Vestibular schwannoma", "Slow unilateral loss, tinnitus, imbalance " + r(1)],
["Nasopharyngeal carcinoma", "Unilateral effusion in adults (esp. Chinese/SE Asian origin), neck node " + r(1)]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>Otoscopy; tuning-fork tests; pure-tone audiometry and tympanometry ${r(1)} ${LB.exp("TUNING FORK STANDARD")}.</li>
<li>MRI internal auditory meati for localising signs; consider for asymmetric SNHL (≥15 dB at 2 adjacent frequencies) ${r(1)}.</li>
<li>Bloods only as directed by cause (e.g. syphilis, autoimmune) ${LB.exp("STANDARD")}.</li>
</ul>
` },

{ id: "staging", title: "Hearing loss referral helper", html: `<div class="calc" data-calc="hearcheck"></div>` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Wax: remove if symptomatic — softeners, then electronic irrigation or manual removal by trained staff; no manual syringing; no cotton buds ${r(1)}.</li>
<li>Infection: treat otitis externa/media; CSOM care ${P("otitis-adult", "Otitis")}.</li>
<li>Sudden SNHL: urgent ENT; oral ${dr("prednisolone")} commonly 1 mg/kg/day (max ~60 mg) for 7–14 days if started early and no contraindication; intratympanic steroid by ENT if needed ${LB.exp("DOSE — STANDARD, NOT FROM NICE")}.</li>
<li>Permanent loss: hearing aids, communication strategies, cochlear implant referral for severe–profound loss ${LB.exp("STANDARD")}.</li>
<li>Prevention: ear protection from noise; monitor hearing on aminoglycosides ${LB.exp("STANDARD")}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use", "NEML 2025"], [
[dr("prednisolone"), "Sudden SNHL (early) " + LB.exp("STANDARD"), "5, 20 mg"],
["Ear wax softeners", "Before irrigation " + r(1), "Check local stock"]
])}
` },

{ id: "populations", title: "Special groups", html: `<ul><li><b>Children:</b> newborn hearing screen; speech delay = test hearing; after meningitis — urgent audiology ${LB.exp("STANDARD")} ${P("meningitis-child", "Meningitis (child)")}.</li><li><b>Older adults and dementia:</b> hearing assessment (every 2 years in dementia/MCI if not known) ${r(1)} ${P("dementia-adult", "Dementia")}.</li><li><b>Learning disability:</b> hearing checks every 2 years ${r(1)}.</li></ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Sudden deafness + vertigo + unsteady gait", "Stroke until proven otherwise " + r(1)],
["Diabetic with ear pain and discharge not settling", "Necrotising otitis externa risk — ENT within 24 h if immunocompromised " + r(1)],
["Hearing loss on TB injectables", "Stop/replace the drug with specialist; audiology " + LB.exp("STANDARD")]
])}
` },

{ id: "complications", title: "Complications", html: `<p>Isolation, depression, cognitive decline, accidents; permanent loss after untreated sudden SNHL ${LB.exp("STANDARD")}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Repeat audiometry after sudden SNHL treatment ${LB.exp("STANDARD")}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Hearing loss", [F.s("Otoscopy: wax/infection?"), F.a, F.d("Sudden (≤3 days) in last 30 days, not outer/middle ear?"), F.a, F.b([["Yes", F.e("ENT/ED within 24 h; steroid commonly started")], ["No", F.s("Audiology; refer red flags (unilateral, tinnitus, vertigo, discharge)")]])])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Labelling sudden SNHL as wax/'blocked ear'", "Lost treatment window", "Tuning fork + look at the drum"],
["Manual syringing", "Drum injury", "Safer methods " + r(1)],
["Ignoring unilateral loss", "Missed tumour", "MRI pathway " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Sudden hearing loss within 30 days — referral timing (NICE)?", "Immediate: seen within 24 hours by ENT or ED.")}
${qa("Intern/MO", "First step in any new hearing loss?", "Exclude wax and acute infection, then audiology.")}
${qa("Registrar", "Weber in right sensorineural loss lateralises to?", "The left (better) ear.")}
${qa("Specialist", "When is MRI of the IAMs offered?", "Localising signs (e.g. facial weakness); consider for ≥15 dB asymmetry at 2 adjacent frequencies.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">National Institute for Health and Care Excellence. Hearing loss in adults: assessment and management (NG98). <a href="https://www.nice.org.uk/guidance/ng98" target="_blank" rel="noopener">nice.org.uk</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["NICE NG98", "<span class='pass'>Read</span>", "1.1–1.3"], ["Sudden SNHL steroid dose, tuning forks, causes", "<span class='unv'>Standard</span>", "Marked"]], "qc")}` }
]
});
})();
