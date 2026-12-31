/* Moebius syndrome — NEW (batch N-417, 22 Dec 2026). Related: ocular-motor-palsies, feeding-difficulties-child, bells-palsy-adult, clubfoot-child, poland-syndrome, cleft-child, devdelay-child, adhd-autism-child, squint-amblyopia, abortion-care. Sources (search summaries): PMC2884693, PMC3892243 (classic features, main complaint, associated disorders, gracilis gold standard, masseteric nerve); McMaster experts 3604988 (29-year series 107 children, 197 procedures); Springer reference entry (unilateral/bilateral, VI/VII); WUSTL surgical education (neurotisation, adaptation); OAE Plast Aesthet Res 2021 (donor nerves); Houston Methodist; Wikipedia smile surgery (less authoritative). Incidence, eye closure, feeding, speech, gaze features, associations, causes (misoprostol), differential, MRI, autism caution, supportive care recalled, marked. Calculator: moebcalc. */
registerPage({
id: "moebius-syndrome",
title: "Moebius syndrome",
subtitle: "Reviews and series (via search summary): congenital, usually bilateral facial (VII) and abducens (VI) nerve palsies; main complaint inability to smile and close lips while eating; may include craniofacial, musculoskeletal, cardiothoracic, endocrine and developmental disorders; unilateral or bilateral forms; free gracilis muscle transfer gold standard for dynamic smile, ideally innervated by masseteric nerve (usually spared — facial/hypoglossal often affected); 29-year series of 107 children (197 procedures) — improved amplitude and symmetry of commissure movement with low complications; initially smile by clenching teeth, most adapt to spontaneous smile; endoscopic approaches. Recalled: rare (~1 in 50,000–500,000); mask-like expressionless face, incomplete eye closure (exposure keratopathy), drooling, feeding/sucking difficulty in infancy, speech articulation problems, horizontal gaze palsy (cannot abduct — may cross-fixate; vertical gaze preserved), strabismus; associated — limb anomalies (club foot, Poland syndrome = Poland–Moebius, syndactyly), micrognathia, tongue hypoplasia (XII), hearing loss; causes — vascular disruption of brainstem in utero (misoprostol exposure, cocaine), genetic (PLXND1/REV3L rare); differential — congenital facial palsy from birth trauma (unilateral, recovers), myotonic dystrophy, CFEOM, Duane syndrome; MRI brainstem; autism over-diagnosed due to lack of facial expression; care — feeding support (special teats, NG), eye lubrication/taping, speech therapy, strabismus surgery, psychosocial support.",
age: "Neonates and children", specs: ["paeds","neuro","eye","surg"],
keywords: ["moebius syndrome","mobius syndrome","congenital facial palsy bilateral","mask like face baby","cannot smile congenital","abducens and facial palsy newborn","smile surgery child","poland moebius"],
related: ["ocular-motor-palsies","feeding-difficulties-child","bells-palsy-adult","clubfoot-child","poland-syndrome","cleft-child","devdelay-child","adhd-autism-child","squint-amblyopia","abortion-care"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A baby with an expressionless face who cannot close the eyes fully, struggles to suck, drools, and cannot move the eyes outward (but can look up and down) has Moebius syndrome — congenital palsy of facial and abducens nerves, sometimes with club foot or hand/chest anomalies; protect the eyes, support feeding and speech, assess hearing and development (avoid mislabelling autism), and offer smile surgery (free gracilis muscle transfer) in childhood.${r(1,2)}</p>
<div class="glance">
<div><h4>Face</h4><p>Mask-like.</p></div>
<div><h4>Eyes</h4><p>No abduction.</p></div>
<div><h4>Infant</h4><p>Feeding difficulty.</p></div>
<div><h4>Protect</h4><p>Cornea.</p></div>
<div><h4>Smile</h4><p>Gracilis transfer.</p></div>
<div><h4>Cause</h4><p>Brainstem, misoprostol.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, ask about attempted abortion with ${dr("misoprostol")} in pregnancy; ensure eye lubrication and taping, feeding support (cup/special teat) and speech therapy through JDWNRH; smile surgery requires referral abroad ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare; often associated with limb anomalies (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Hypoplasia or ischaemic injury of brainstem cranial nerve nuclei (VI, VII ± others) during early pregnancy (subclavian artery supply disruption sequence).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Choice of donor nerve and timing of surgery vary.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Bilateral facial weakness, incomplete eye closure, drooling.</li><li>Horizontal gaze palsy, esotropia.</li><li>Feeding/sucking difficulty, speech articulation problems.</li><li>Club foot, hand anomalies, Poland anomaly, micrognathia.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Birth-trauma facial palsy", "Unilateral, forceps, recovers"],["Myotonic dystrophy (congenital)", "Hypotonia, maternal myotonia"],["Duane syndrome", "Globe retraction, isolated"],["CFEOM", "Ptosis, ophthalmoplegia, face spared"],["Congenital myopathy", "Generalised weakness"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>MRI brain/brainstem.</li><li>Hearing test, ophthalmology, developmental assessment.</li><li>Genetic review.</li></ul>
` },

{ id: "staging", title: "Moebius tool", html: `
<p>Tick features: the tool supports diagnosis and care plan.</p>
<div class="calc" data-calc="moebcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Feeding: special teats, NG/gastrostomy if needed.${r(1,2)}</li><li>Eyes: lubricants, night taping, strabismus surgery.</li><li>Speech and language therapy; dental care.</li><li>Smile surgery: free gracilis transfer (masseteric nerve) ~age 5–8.</li><li>Psychological support.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Ocular lubricants; no disease-specific drugs.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Infants: aspiration risk.</li><li>School age: social/psychological support.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Corneal ulcer", "Urgent ophthalmology, lubrication"],["Weight faltering", "Feeding team, gastrostomy"],["Suspected autism", "Assess carefully — facial expression absent"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Exposure keratopathy, aspiration, speech delay, social difficulty.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Multidisciplinary review every 6–12 months.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Infant with facial palsy", [F.s("Uni/bilateral? Eye movements?"), F.a, F.d("Bilateral VII + VI palsy?"), F.b([["Yes", F.e("Moebius: eye, feeding, MDT")], ["No", F.e("Other causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Ignoring eye closure", "Corneal damage", "Lubrication, taping"],["Labelling intellectual disability", "Wrong expectations", "Formal assessment"],["Missing limb anomalies", "Delayed treatment", "Full exam"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Cranial nerves involved?", "VI and VII.")}
${qa("Intern/MO", "Eye movement preserved?", "Vertical gaze.")}
${qa("Specialist", "Smile surgery?", "Free gracilis muscle transfer to masseteric nerve.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Moebius syndrome and facial reanimation review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3892243" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Donor nerve options in Moebius smile surgery (via search summary). <a href="https://www.oaepublish.com/articles/2347-9264.2021.69" target="_blank" rel="noopener">OAE</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Features, gracilis transfer, outcomes", "<span class='warn'>Search summary</span>", "Reviews/series"],["Associations, causes, supportive care", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "moebcalc"]], "qc")}
` }
]
});
