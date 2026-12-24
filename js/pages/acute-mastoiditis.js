/* Acute mastoiditis — NEW (batch N-362, 22 Dec 2026). Related: otitis-child, otitis-adult, cholesteatoma, chronic-suppurative-otitis-media, brain-abscess, meningitis-child, cerebral-venous-thrombosis, ear-pain-approach, bells-palsy-adult, otitis-media-effusion. Sources (search summaries): MSD/Merck Manual Professional Mastoiditis (CT imaging of choice for complications; IV antibiotics with CNS penetration e.g. ceftriaxone; coalescent mastoiditis → tympanostomy tube + mastoidectomy; inadequate response or complications → surgery); StatPearls NBK560877 (mastoidectomy if no improvement in 48 h; subperiosteal abscess drainage or needle aspiration); PubMed 40794138 scoping review 2025 (prolonged IV antibiotics, 4–30 days, little evidence for early oral switch); systematic reviews (antibiotics alone 24.6%; minor procedures 87.7%; mastoidectomy 97%; conservative incl. myringotomy > 90%); PMC7947742. Clinical signs and spread syndromes recalled, marked. Calculator: mastoidcalc. */
registerPage({
id: "acute-mastoiditis",
title: "Acute mastoiditis",
subtitle: "A complication of acute otitis media, mostly in young children. Diagnosis is clinical; CT if complications are suspected (coalescence, sigmoid plate erosion). Via search summary. Treatment: IV antibiotics with CNS penetration (ceftriaxone); Surgery (myringotomy or grommet, abscess drainage or aspiration, mastoidectomy) if no improvement in 48 h, coalescent disease, or complications; Complications: Subperiosteal abscess (the commonest); Sigmoid sinus thrombosis, meningitis, brain abscess; Outcomes: Antibiotics alone succeed in about 25% in one review, but in over 90% (with myringotomy) in another; Minor procedures succeed in about 88%; mastoidectomy in about 97%; IV antibiotic duration in studies ranges from 4 to 30 days; Recalled: Protruding pinna with postauricular swelling, redness and tenderness, plus fever; Facial palsy, Gradenigo syndrome or neck abscess (Bezold) signal spread;",
age: "Mainly children under 4; any age", specs: ["ent","paeds","emerg"],
keywords: ["mastoiditis","postauricular swelling","protruding ear","otitis media complication","subperiosteal abscess","sigmoid sinus thrombosis","mastoidectomy","coalescent mastoiditis","CT temporal bone","ceftriaxone mastoiditis","Bezold abscess","Gradenigo"],
related: ["otitis-child","otitis-adult","cholesteatoma","chronic-suppurative-otitis-media","brain-abscess","meningitis-child","cerebral-venous-thrombosis","ear-pain-approach","bells-palsy-adult","otitis-media-effusion"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A child with recent ear infection who develops fever, swelling, redness and tenderness behind the ear with the ear pushed forward and outward has acute mastoiditis: admit for IV ceftriaxone, involve ENT the same day, get a CT if there is headache, neurological signs, facial palsy, an abscess or no improvement in 48 hours, and expect drainage, myringotomy or mastoidectomy for abscess, coalescence or intracranial spread such as sinus thrombosis or meningitis.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Sign</h4><p>Ear pushed out.</p></div>
<div><h4>Start</h4><p>IV ceftriaxone.</p></div>
<div><h4>Call</h4><p>ENT same day.</p></div>
<div><h4>CT if</h4><p>Neuro, abscess, 48 h.</p></div>
<div><h4>Common</h4><p>Subperiosteal abscess.</p></div>
<div><h4>Danger</h4><p>Sinus thrombosis.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, children with mastoiditis at district hospitals should start IV ceftriaxone and be referred to JDWNRH ENT for CT and possible surgery ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare since antibiotics but still serious (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Middle ear infection spreads to mastoid air cells; osteitis, coalescence, abscess.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Conservative vs early surgery; antibiotic duration.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Fever, otalgia, postauricular swelling, protruding pinna, bulging TM or otorrhoea.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Postauricular lymphadenitis, otitis externa with cellulitis, cholesteatoma.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FBC, CRP, blood culture; ear swab; contrast CT temporal bone/head when indicated; MRI/MRV for sinus thrombosis.</li></ul>
` },

{ id: "staging", title: "Mastoiditis tool", html: `
<p>Enter findings: the tool gives the plan.</p>
<div class="calc" data-calc="mastoidcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>IV antibiotics, analgesia, ENT, surgery when indicated.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("ceftriaxone")} IV (or ${dr("cefotaxime")}); add ${dr("metronidazole")} if intracranial spread or cholesteatoma; ${dr("paracetamol")}, ${dr("ibuprofen")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Infants: subtle signs; low threshold for imaging.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Headache, vomiting, papilloedema", "CT/MRV — sinus thrombosis, abscess"],["Fluctuant postauricular swelling", "Drain/aspirate"],["Facial weakness", "CT; surgical drainage"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Abscesses, venous sinus thrombosis, meningitis, hearing loss, facial palsy.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>ENT review, hearing test.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Postauricular swelling + AOM", [F.s("Admit, IV ceftriaxone, ENT"), F.a, F.d("Complication or no response 48 h?"), F.b([["Yes", F.e("CT; surgery")], ["No", F.e("Continue IV, then oral")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Oral antibiotics at home", "Progression", "Admit, IV"],["No neuro exam", "Missed intracranial spread", "Examine, image"],["Delay ENT", "Late surgery", "Same-day referral"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classic sign?", "Protruding pinna with postauricular swelling.")}
${qa("Intern/MO", "First antibiotic?", "IV ceftriaxone.")}
${qa("Specialist", "Commonest complication?", "Subperiosteal abscess.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">MSD Manual mastoiditis (via search summary). <a href="https://www.msdmanuals.com/professional/ear,-nose,-and-throat-disorders/middle-ear-and-tympanic-membrane-disorders/mastoiditis" target="_blank" rel="noopener">MSD</a></li>
<li id="ref-2">StatPearls mastoiditis (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK560877/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-3">Acute otomastoiditis scoping review 2025 (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/40794138/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Imaging, antibiotics, surgery", "<span class='warn'>Search summary</span>", "MSD/StatPearls"],["Signs, spread syndromes", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "mastoidcalc"]], "qc")}
` }
]
});
