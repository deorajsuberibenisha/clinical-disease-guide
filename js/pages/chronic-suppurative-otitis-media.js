/* Chronic suppurative otitis media (CSOM) — NEW (batch N-271, 22 Dec 2026). Related: otitis-child, otitis-adult, cholesteatoma, hearing-loss, eardrum-perforation-barotrauma, ear-pain-approach, brain-abscess, bells-palsy-adult, ototoxicity, household-air-pollution. Sources (search summaries): Cochrane reviews on CSOM (Brennan-Jones/Schilder 2020: topical quinolones dry the ear better than no drug or antiseptics, "gold standard"; topical vs oral quinolones — topical may slightly improve resolution at 1–2 weeks, low certainty; aural toilet — uncertain whether daily suction beats single clearance); StatPearls CSOM (systemic antibiotics for non-responders); Merck Manual (definition &gt; 6 weeks; ciprofloxacin/ofloxacin twice daily 10–14 days; tympanoplasty for perforations, mastoid surgery for cholesteatoma); definition ≥ 2 weeks (Cochrane plain language). Burden figures, organisms, complications, dry mopping and WHO prevention recalled, marked. Calculator: csomcalc. */
registerPage({
id: "chronic-suppurative-otitis-media",
title: "Chronic suppurative otitis media (CSOM)",
subtitle: "Persistent or recurrent discharge from the middle ear through a perforated eardrum (definitions vary: over 2 weeks in WHO and Cochrane usage, over 6 weeks in others). A major cause of preventable hearing loss in low- and middle-income countries (an estimated 65–330 million people affected worldwide), especially in children. Linked to poverty, crowding, poor hygiene, malnutrition, recurrent URTIs and untreated acute otitis media. Types: Mucosal (tubotympanic, \"safe\"): central perforation with mucoid discharge; Squamous (atticoantral, \"unsafe\"): cholesteatoma, with an attic or marginal perforation, foul-smelling scanty discharge and erosion of bone; Common organisms: Pseudomonas aeruginosa, Staphylococcus aureus (including MRSA), Proteus, anaerobes, fungi. Features: painless ear discharge, conductive hearing loss, perforation on otoscopy. Pain, headache, vertigo, facial weakness, fever or swelling behind the ear suggest complications. Complications: hearing loss (conductive, sometimes sensorineural), mastoiditis, facial nerve palsy, labyrinthitis, and intracranial complications (meningitis, brain abscess, lateral sinus thrombosis), which are potentially fatal. Management: Aural toilet: dry mopping with tissue wicks (teach parents; several times daily until dry) or microsuction; Topical quinolone drops (ciprofloxacin or ofloxacin, twice daily for 10–14 days) are the most effective medical treatment (Cochrane) and are non-ototoxic. Avoid aminoglycoside drops with a perforation when quinolones are available (ototoxicity); Topical antiseptics (boric acid, acetic acid) where antibiotics are unavailable (less effective); Systemic antibiotics only for non-response, complications, or systemic illness; culture swab for persistent discharge; Keep the ear dry (cotton wool with petroleum jelly when bathing; no swimming); Hearing assessment (audiometry) and hearing support (seating at school, hearing aids); Surgery: tympanoplasty (repairs the perforation once dry) and mastoidectomy for cholesteatoma or chronic mastoid disease; Urgent referral for complications: facial palsy, vertigo, severe headache, fever, neck stiffness, post-auricular swelling (CT and IV antibiotics); Prevention: treat acute otitis media, pneumococcal and Hib vaccination, reduce household smoke, nutrition, hygiene; WHO primary ear and hearing care training.",
age: "All ages (mostly children in LMICs)", specs: ["ent","paeds"],
keywords: ["chronic suppurative otitis media","CSOM","discharging ear perforation","tubotympanic atticoantral","cholesteatoma unsafe ear","dry mopping ear wicks","ciprofloxacin ear drops CSOM","aminoglycoside drops ototoxicity perforation","tympanoplasty","mastoiditis brain abscess complications","Pseudomonas ear discharge","WHO ear and hearing care"],
related: ["otitis-child","otitis-adult","cholesteatoma","hearing-loss","eardrum-perforation-barotrauma","ear-pain-approach","brain-abscess","bells-palsy-adult","ototoxicity","household-air-pollution"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Painless ear discharge through a perforation for weeks = CSOM: dry mop (wicks) or suction, topical ciprofloxacin/ofloxacin twice daily for 10–14 days (avoid aminoglycoside drops with perforation), keep ear dry, test hearing; refer for tympanoplasty or cholesteatoma surgery; urgent referral for facial palsy, vertigo, headache, fever or post-auricular swelling (intracranial complications).${r(1,2,3)}</p>
<div class="glance">
<div><h4>Discharge</h4><p>&gt; 2 weeks.</p></div>
<div><h4>Clean</h4><p>Dry mop.</p></div>
<div><h4>Drops</h4><p>Quinolone.</p></div>
<div><h4>Avoid</h4><p>Aminoglycoside drops.</p></div>
<div><h4>Unsafe</h4><p>Cholesteatoma.</p></div>
<div><h4>Danger</h4><p>Intracranial.</p></div>
</div>
${box("bt", "Bhutan note", `<p>CSOM is a common cause of hearing loss among Bhutanese children, especially in rural areas with household wood smoke; ciprofloxacin ear drops and dry mopping can be taught at BHUs; refer children with persistent discharge or hearing problems to ENT for audiometry and surgery ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Preventable, treatable cause of deafness ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Persistent perforation, chronic mucosal infection, biofilm; cholesteatoma — keratinising epithelium eroding bone.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Duration definition (2 vs 6 weeks); aural toilet method.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Discharge, hearing loss, perforation; foul scanty discharge in cholesteatoma.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Otitis externa, cholesteatoma, malignant otitis externa, TB otitis, tumour.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Otoscopy, swab culture (persistent), audiometry; CT temporal bone if complications/cholesteatoma.</li></ul>
` },

{ id: "staging", title: "CSOM management tool", html: `
<p>Tick features: the tool suggests treatment and urgency.</p>
<div class="calc" data-calc="csomcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Aural toilet, topical quinolone, surgery, complications pathway.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("ciprofloxacin")} ear drops (topical); systemic ${dr("coamoxiclav")} or ${dr("ceftriaxone")} + ${dr("metronidazole")} for complications.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: school hearing support.</li><li>HIV/diabetes: more severe, fungal infections.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Child, 2 months of painless discharge", "Dry mop + ciprofloxacin drops, hearing test"],["Foul discharge, attic perforation", "Cholesteatoma — ENT, CT"],["Discharging ear + fever, headache, vomiting", "Intracranial complication — urgent CT, IV antibiotics"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Hearing loss, mastoiditis, facial palsy, meningitis, brain abscess.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Until dry; audiometry; surgical review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Chronic ear discharge", [F.s("Danger signs?"), F.a, F.d("Yes?"), F.b([["Yes", F.e("Urgent ENT/CT, IV antibiotics")], ["No", F.e("Dry mop + quinolone drops; refer if persists")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Oral antibiotics alone", "Poor penetration", "Topical quinolone + cleaning"],["Gentamicin drops with perforation", "Ototoxicity", "Quinolone"],["Missing cholesteatoma", "Complications", "Look at attic"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Most effective medical treatment?", "Topical quinolone drops.")}
${qa("Intern/MO", "Why clean before drops?", "Drops cannot reach the middle ear through pus.")}
${qa("Specialist", "Unsafe ear feature?", "Attic/marginal perforation with cholesteatoma.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Brennan-Jones CG, et al. Topical antibiotics for CSOM, Cochrane (2020) (via search summary). <a href="https://discovery-pp.ucl.ac.uk/10089509/1/Schilder_Topical%20antibiotics%20for%20chronic%20suppurative%20otitis%20media_VoR.pdf" target="_blank" rel="noopener">Cochrane PDF</a></li>
<li id="ref-2">StatPearls. Chronic suppurative otitis (via search summary). <a href="https://www.statpearls.com/articlelibrary/viewarticle/19540" target="_blank" rel="noopener">StatPearls</a></li>
<li id="ref-3">Merck Manual. Otitis media (chronic suppurative) (via search summary). <a href="https://merckmanuals.com/professional/ear-nose-and-throat-disorders/middle-ear-and-tympanic-membrane-disorders/otitis-media-chronic-suppurative" target="_blank" rel="noopener">Merck</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Definition, topical quinolones, surgery", "<span class='warn'>Search summary</span>", "Cochrane, Merck, StatPearls"],["Burden, complications, prevention", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "csomcalc"]], "qc")}
` }
]
});
