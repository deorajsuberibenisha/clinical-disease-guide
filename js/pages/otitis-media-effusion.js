/* Otitis media with effusion (glue ear) — NEW (batch N-362, 22 Dec 2026). Related: otitis-child, eustachian-tube-dysfunction, adenoid-snoring-child, down-child, cleft-child, newborn-hearing-screening, speech-language-delay, hearing-loss, nasopharyngeal-cancer, acute-mastoiditis. Sources (search summaries): NICE NG233 Otitis media with effusion in under 12s (30 August 2023; updates and replaces CG60 2008 — reassess hearing after 3 months; hearing aid contraindication examples; non-surgical management incl. auto-inflation; surgical management section); NCBI NBK595331 evidence review; NHS Tayside OME guide (CG60-based, outdated on surgery). Prevalence, observation, ineffective drugs, grommet/aid criteria, Down/cleft, adult unilateral recalled, marked. Calculator: omecalc. */
registerPage({
id: "otitis-media-effusion",
title: "Otitis media with effusion (glue ear)",
subtitle: "Covered by NICE NG233 (2023), which replaces CG60 (via search summary). Recalled: Very common in young children; most clear within 3 months; Management: active observation for 3 months, then reassess hearing; Autoinflation for children who can cooperate; Persistent bilateral loss affecting speech, learning or behaviour: grommets or hearing aids; Antibiotics, steroids, antihistamines and decongestants do not help; Down syndrome and cleft palate: higher risk and persistent; hearing aids are often preferred (Down) and grommets are considered at palate repair (cleft); Unilateral glue ear in an adult: examine the postnasal space (nasopharyngeal cancer);",
age: "Children 1–6 years mostly; adults with unilateral effusion need nasopharynx check", specs: ["ent","paeds"],
keywords: ["glue ear","otitis media with effusion","OME","grommets","ventilation tubes","hearing loss child","autoinflation","tympanometry","speech delay hearing","NICE NG233","Down syndrome hearing","adult unilateral effusion"],
related: ["otitis-child","eustachian-tube-dysfunction","adenoid-snoring-child","down-child","cleft-child","newborn-hearing-screening","speech-language-delay","hearing-loss","nasopharyngeal-cancer","acute-mastoiditis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Glue ear is fluid behind an intact eardrum without signs of acute infection, very common in toddlers and usually gone within three months: confirm with otoscopy and tympanometry, test hearing, watch for three months, offer autoinflation to children who can do it, and consider grommets or hearing aids when bilateral hearing loss persists and affects speech, learning or behaviour — medicines do not help, children with Down syndrome or cleft palate need closer follow-up, and an adult with fluid in one ear needs the back of the nose examined.${r(1,2,3)}</p>
<div class="glance">
<div><h4>What</h4><p>Fluid, no infection.</p></div>
<div><h4>Natural</h4><p>Clears in 3 months.</p></div>
<div><h4>Watch</h4><p>3 months, retest.</p></div>
<div><h4>Persistent</h4><p>Grommets or aids.</p></div>
<div><h4>No help</h4><p>Antibiotics, steroids.</p></div>
<div><h4>Adult, one side</h4><p>Check nasopharynx.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, audiology is available at JDWNRH and regional referral hospitals; children with speech delay should have otoscopy and a hearing test, and adults with unilateral effusion need nasopharyngoscopy ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Leading cause of acquired childhood hearing loss (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Eustachian tube dysfunction, adenoids, post-AOM effusion.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Grommets vs hearing aids; adenoidectomy.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Hearing difficulty, inattention, speech delay; dull retracted TM, fluid level.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Sensorineural loss, AOM, cholesteatoma, nasopharyngeal mass (adults).</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Tympanometry (flat type B), age-appropriate audiometry.</li></ul>
` },

{ id: "staging", title: "Glue ear tool", html: `
<p>Enter details: the tool suggests next step.</p>
<div class="calc" data-calc="omecalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Observe, autoinflation, grommets/aids if persistent.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No routine drugs; ${dr("paracetamol")} for discomfort.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Down syndrome: hearing aids often first; cleft: grommets considered.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Bilateral 30 dB loss 3 months, speech delay", "Grommets or hearing aids"],["Adult unilateral effusion", "Nasopharyngoscopy"],["Recurrent otorrhoea with grommets", "Topical drops; review"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Speech and learning delay, TM retraction, cholesteatoma.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Hearing at 3 months; post-grommet review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Suspected glue ear", [F.s("Otoscopy, tympanometry, hearing test"), F.a, F.d("Persistent bilateral loss > 3 months?"), F.b([["Yes", F.e("Grommets or hearing aids")], ["No", F.e("Watchful waiting, autoinflation")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Antibiotics for OME", "No benefit", "Observe"],["Missing speech delay", "Developmental harm", "Ask, test hearing"],["Ignoring adult unilateral", "Missed NPC", "Look at nasopharynx"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Tympanogram type?", "Flat (type B).")}
${qa("Intern/MO", "First management?", "3 months observation.")}
${qa("Specialist", "Adult unilateral OME?", "Exclude nasopharyngeal cancer.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NICE NG233 OME in under 12s (via search summary). <a href="https://www.nice.org.uk/guidance/ng233" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-2">NICE NG233 evidence review (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK595331/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-3">NHS Tayside OME (via search summary). <a href="https://www.rightdecisions.scot.nhs.uk/nhs-tayside-refguide/specialist-surgery/ent/otitis-media-with-effusion-glue-ear-paediatric/" target="_blank" rel="noopener">NHS</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["NG233 status, 3-month reassess", "<span class='warn'>Search summary</span>", "NICE"],["Grommet/aid criteria", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "omecalc"]], "qc")}
` }
]
});
