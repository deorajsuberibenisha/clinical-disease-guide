/* Eustachian tube dysfunction (obstructive and patulous) — NEW (batch N-336, 22 Dec 2026). Related: otitis-adult, otitis-child, hearing-loss, allergic-rhinitis, rhinosinusitis-adult, eardrum-perforation-barotrauma, nasopharyngeal-cancer, laryngopharyngeal-reflux, tinnitus, decompression-illness. Sources (search summaries): Schilder AG et al. ETD consensus statement on definition, types, presentation and diagnosis (Clin Otolaryngol 2015; PMC4600223 — dilatory, baro-challenge, patulous types; symptoms plus negative pressure; patulous habitual sniffing); Tucci DL et al. Clinical Consensus Statement: Balloon dilation of the Eustachian tube (Otolaryngol Head Neck Surg 2019;161:6–17 — adults, obstructive ETD ≥ 3 months, QoL impact; 28 consensus statements; ETDQ-7; patient selection). Causes, treatment ladder, patulous management, NPC warning recalled, marked. Calculator: etdcalc. */
registerPage({
id: "eustachian-tube-dysfunction",
title: "Eustachian tube dysfunction (obstructive and patulous)",
subtitle: "Failure of the Eustachian tube to open (dilatory/obstructive), to open with pressure change (baro-challenge), or to close (patulous) (via search summary). Sources: 2015 international consensus; 2019 AAO-HNS consensus on balloon dilation. Via search summary: Diagnosing dilatory ETD needs symptoms plus evidence of negative middle-ear pressure; ETDQ-7 is a validated questionnaire; Balloon dilation is for adults with obstructive ETD lasting 3 months or more that affects quality of life, after careful selection; Patulous ETD is a separate type in which patients often sniff habitually; Recalled: Causes: URTI, allergic rhinitis, reflux, adenoids, smoking; patulous after weight loss or pregnancy; Treatment: nasal steroid (when rhinitis is present), autoinflation, Valsalva; grommets for persistent effusion; Patulous: autophony that improves lying down; reassure, hydrate, saline drops; Unilateral effusion in an adult: examine the nasopharynx to exclude carcinoma;",
age: "Children and adults", specs: ["ent"],
keywords: ["eustachian tube dysfunction","ETD","blocked ear sensation","ear popping","negative middle ear pressure","tympanogram type C","ETDQ-7","autoinflation Valsalva","balloon dilation eustachian tube","patulous eustachian tube","autophony","unilateral middle ear effusion adult"],
related: ["otitis-adult","otitis-child","hearing-loss","allergic-rhinitis","rhinosinusitis-adult","eardrum-perforation-barotrauma","nasopharyngeal-cancer","laryngopharyngeal-reflux","tinnitus","decompression-illness"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A blocked, full or popping ear with muffled hearing after a cold or with rhinitis is usually obstructive Eustachian tube dysfunction: examine the drum (retraction, effusion), check a tympanogram, treat rhinitis (nasal steroid), teach autoinflation, and refer if symptoms last 3 months or more; hearing your own voice or breathing loudly that improves when lying down suggests a patulous tube; a one-sided effusion in an adult needs a nasopharynx check.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Symptom</h4><p>Blocked ear.</p></div>
<div><h4>Test</h4><p>Tympanogram.</p></div>
<div><h4>First</h4><p>Treat rhinitis.</p></div>
<div><h4>Self-help</h4><p>Autoinflation.</p></div>
<div><h4>Refer</h4><p>≥ 3 months.</p></div>
<div><h4>Warning</h4><p>Unilateral effusion.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, ETD after colds and flights is common; tympanometry is available at JDWNRH ENT; unilateral effusion in adults warrants nasopharyngoscopy given regional NPC risk ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>~1% of adults have chronic ETD (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Mucosal swelling or muscle failure blocks ventilation → negative pressure, retraction, effusion; patulous = tube stays open.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Role of balloon dilation.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Fullness, muffled hearing, popping, pain on flying; patulous: autophony, breath sounds.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Wax, otitis media, SSNHL (urgent), Ménière, TMJ, superior canal dehiscence, NPC.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Otoscopy, tympanometry, audiometry; nasendoscopy if unilateral or persistent.</li></ul>
` },

{ id: "staging", title: "ETD tool", html: `
<p>Enter details: the tool suggests type and action.</p>
<div class="calc" data-calc="etdcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Treat cause; autoinflation; ENT referral.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Nasal steroid; ${dr("cetirizine")} if allergic; short decongestant course only.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: otitis media with effusion — watchful waiting 3 months.</li><li>Flyers/divers: equalisation techniques; avoid diving with a cold.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Adult, unilateral effusion", "Nasendoscopy for NPC"],["Autophony after weight loss", "Patulous — reassure"],["Sudden hearing loss", "Not ETD — urgent SSNHL pathway"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Retraction pocket, cholesteatoma, effusion, barotrauma.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review 6–12 weeks.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Blocked ear", [F.s("Otoscopy, tympanogram"), F.a, F.d("Type?"), F.b([["Obstructive", F.e("Treat rhinitis; autoinflation")], ["Patulous", F.e("Reassure; hydrate")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Missing SSNHL", "Lost hearing", "Tuning fork test"],["Long decongestant use", "Rebound rhinitis", "Short course"],["Ignoring unilateral effusion", "Missed NPC", "Scope nasopharynx"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Tympanogram in ETD?", "Type C.")}
${qa("Intern/MO", "Patulous symptom?", "Autophony.")}
${qa("Specialist", "Questionnaire?", "ETDQ-7.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ETD consensus 2015 (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4600223/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">AAO-HNS balloon dilation consensus 2019 (via search summary). <a href="https://scholars.duke.edu/publication/1388041" target="_blank" rel="noopener">Duke</a></li>
<li id="ref-3">ENT bulletin summary (via search summary). <a href="https://bulletin.entnet.org/home/article/21247953/summary_large_image" target="_blank" rel="noopener">AAO-HNS</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Types, balloon", "<span class='warn'>Search summary</span>", "Consensus"],["Treatment, patulous", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "etdcalc"]], "qc")}
` }
]
});
