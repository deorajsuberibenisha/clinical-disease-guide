/* Watery eye (epiphora) in adults: approach — NEW (batch N-242, 22 Dec 2026). Related: nasolacrimal-duct-obstruction, dacryocystitis, eyelid-disorders, dry-eye, blepharitis, redeye-adult, bells-palsy-adult, thyroid-eye-disease, eye-pain-approach, keratitis. Sources (search summaries): MSD Manual Tearing: tearing from increased production or decreased nasolacrimal drainage; Schirmer &gt; 25 mm suggests evaporative dry eye, &lt; 5.5 mm aqueous-deficient dry eye; tears running down cheek suggest obstruction, otherwise dry eye; probing/irrigation confirm obstruction, reflux through opposite punctum = fixed obstruction; idiopathic age-related NLD stenosis commonest in older patients, tumours considered; artificial tears lessen reflex tearing; irrigation therapeutic; DCR last resort; examine lids for blepharitis, ectropion, entropion, trichiasis; imaging for surgical planning; StatPearls epiphora (NBK557449): series of 237 — lacrimal obstruction 46%, multifactorial 22%, reflex 22%, lid malposition 11%. Red flags, dacryocystitis treatment recalled, marked. Calculator: eyewatercalc. */
registerPage({
id: "watery-eye-adult",
title: "Watery eye (epiphora) in adults: approach",
subtitle: "A watery eye comes from too many tears (reflex tearing) or poor drainage. Reflex tearing: Dry eye: evaporative from meibomian gland dysfunction and blepharitis (paradoxically watery); Ocular surface irritation: foreign body, trichiasis or entropion, corneal abrasion or ulcer, conjunctivitis (allergic, infective); Wind, cold, bright light; Drainage problems: Lid malposition: ectropion (older people, facial palsy), lax lids; Punctal stenosis; Canalicular obstruction; Nasolacrimal duct obstruction: age-related idiopathic stenosis (the commonest in older people), sinonasal disease, trauma, rarely tumour; Dacryocystitis: a painful red swelling at the medial canthus, needing antibiotics; In one series: lacrimal obstruction 46%, multifactorial 22%, reflex 22%, lid malposition 11%. Clues: tears spilling onto the cheek suggest obstruction; no spill suggests dry eye or reflex tearing. Pressure over the lacrimal sac producing mucus reflux means nasolacrimal duct obstruction with mucocele. Examination: lids (ectropion, entropion, blepharitis, trichiasis), puncta, fluorescein (corneal staining, tear break-up time, dye disappearance test), Schirmer test, lacrimal syringing or irrigation (reflux through the opposite punctum means obstruction). Red flags: blood-stained tears, a firm mass above the medial canthal tendon (tumour), painful red eye with reduced vision (keratitis, uveitis), recent facial trauma. Treatment: lid hygiene and warm compresses for blepharitis, artificial tears (reduce reflex tearing), treat allergy or infection, lid surgery for malposition, syringing or probing, dacryocystorhinostomy (DCR) for nasolacrimal duct obstruction. Dacryocystitis: oral or IV antibiotics, then DCR once settled.",
age: "Adults", specs: ["eye","medicine"],
keywords: ["watery eye","epiphora","reflex tearing dry eye","nasolacrimal duct obstruction adult","dacryocystitis","ectropion watery eye","lacrimal syringing","dacryocystorhinostomy DCR","blepharitis meibomian gland","punctal stenosis","Schirmer test","tears spilling onto cheek"],
related: ["nasolacrimal-duct-obstruction","dacryocystitis","eyelid-disorders","dry-eye","blepharitis","redeye-adult","bells-palsy-adult","thyroid-eye-disease","eye-pain-approach","keratitis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Too many tears (dry eye, irritation, lid problems) or poor drainage (ectropion, punctal or nasolacrimal duct obstruction)? Tears spilling onto the cheek suggest obstruction; treat blepharitis and dry eye first; syringe to confirm obstruction; DCR for nasolacrimal duct block; bloody tears or a mass above the medial canthus → ophthalmology urgently.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Reflex</h4><p>Dry eye.</p></div>
<div><h4>Spills</h4><p>Obstruction.</p></div>
<div><h4>Older</h4><p>NLD stenosis.</p></div>
<div><h4>Lids</h4><p>Ectropion.</p></div>
<div><h4>Treat</h4><p>Lid hygiene, tears.</p></div>
<div><h4>Surgery</h4><p>DCR.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Lacrimal syringing and DCR are performed at JDWNRH and some regional eye units; dry eye and blepharitis are common in dusty, windy, high-altitude settings and with wood-smoke exposure ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Often multifactorial in older adults ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Imbalance between tear production and drainage.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Timing of DCR.${r(1)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Spill onto cheek, discharge, irritation, lid position.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Dry eye, blepharitis, conjunctivitis, trichiasis, ectropion, NLD obstruction, dacryocystitis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Fluorescein, Schirmer, syringing.</li><li>Imaging for surgical planning.</li></ul>
` },

{ id: "staging", title: "Watery eye tool", html: `
<p>Tick features: the tool separates reflex tearing from drainage failure.</p>
<div class="calc" data-calc="eyewatercalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Treat surface disease.${r(1)}</li><li>Correct drainage.${r(2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Artificial tears; ${dr("chloramphenicol_eye")} (infection); ${dr("amoxicillin")} or ${dr("cloxacillin")} (dacryocystitis); ${dr("cetirizine")} (allergy).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Facial palsy: ectropion, exposure.</li><li>Infants: congenital NLD obstruction (separate).</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Age 70, tears down cheek, mucus on sac pressure", "NLD obstruction — DCR"],["Gritty, red lid margins, intermittent watering", "Blepharitis — lid hygiene"],["Bloody tears, medial mass", "Urgent ophthalmology — tumour"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Dacryocystitis, skin excoriation, blurred vision.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review after lid hygiene 4–6 weeks.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Watery eye", [F.s("Examine lids, surface"), F.a, F.d("Tears spill onto cheek?"), F.b([["Yes", F.e("Syringe — obstruction → DCR")], ["No", F.e("Dry eye/irritation — treat")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Ignoring dry eye cause", "Persistent watering", "Artificial tears"],["Missing ectropion", "Failed treatment", "Inspect lids"],["Missing tumour", "Delayed diagnosis", "Bloody tears/mass"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Watery but dry eye?", "Reflex tearing.")}
${qa("Intern/MO", "Commonest cause older adults?", "Nasolacrimal duct stenosis.")}
${qa("Specialist", "Definitive surgery?", "Dacryocystorhinostomy.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">MSD Manual. Tearing (via search summary). <a href="https://www.msdmanuals.com/professional/eye-disorders/symptoms-of-ophthalmic-disorders/tearing" target="_blank" rel="noopener">MSD</a></li>
<li id="ref-2">StatPearls. Epiphora (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK557449/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-3">Lacrimal duct obstruction in adults (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/33207380/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Causes, clues, tests, treatment, case series", "<span class='warn'>Search summary</span>", "MSD/StatPearls"],["Red flags, dacryocystitis treatment", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "eyewatercalc"]], "qc")}
` }
]
});
