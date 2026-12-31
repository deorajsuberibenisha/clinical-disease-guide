/* Frey syndrome (gustatory sweating) — NEW (batch N-399, 22 Dec 2026). Related: salivary-gland-tumours, salivary-gland-disorders, hyperhidrosis, mumps, bells-palsy-adult, neck-lump-adult, flushing-approach, food-allergy, maxillofacial-fractures, tmj-disorders. Sources (search summaries): PMC9764752 / Laryngoscope Investig Otolaryngol 2022 (Danish incidence 2.6% treatment-requiring; repeat injections 6–12 months); Eur Arch Otorhinolaryngol 2000 (Minor test 85% subclinical); PMC6406149, PMC5463526, PMC2639867 (survey 23%, Minor test 62%, up to 50% clinical, 15% severe); PMC4673990 meta-analysis (BTX-A 98.5% effective, 3.6% complications, onset 48–72 h). Mechanism, timing, other causes, infantile form, test method, preventive flaps and other treatments recalled, marked. Calculator: freycalc. */
registerPage({
id: "frey-syndrome",
title: "Frey syndrome (gustatory sweating)",
subtitle: "Studies and meta-analysis (via search summary): Danish 2015–2020 study — 2.6% needed treatment, more after total parotidectomy and malignancy; patient surveys about 23%, Minor starch–iodine test about 62%; clinical incidence up to 50% with about 15% severe; Minor test showed subclinical disease in 85% of asymptomatic patients after superficial parotidectomy; botulinum toxin type A meta-analysis of 22 articles — 98.5% effective, 3.6% complications; repeat injections roughly every 6–12 months (45% needed only one); sweating stops within 48–72 hours to 1 week. Recalled: aberrant regeneration of cut parasympathetic fibres (auriculotemporal nerve) into sweat glands and skin vessels; sweating and flushing of the cheek/preauricular skin when eating, 6–18 months after parotid surgery; also after facial trauma, condylar surgery, neck dissection, in children after forceps birth (flushing with first solids — benign); Minor test — iodine painted, starch dusted, chew lemon → blue-black area; prevention at surgery — SMAS flap, sternocleidomastoid flap, acellular dermis; treatment — reassurance, antiperspirants (aluminium chloride), topical glycopyrrolate, botulinum toxin intradermal; surgery rarely.",
age: "Adults after parotid surgery; children (benign infantile form)", specs: ["ent","derm","surg"],
keywords: ["frey syndrome","gustatory sweating","auriculotemporal syndrome","sweating cheek when eating","after parotidectomy sweating","flushing cheek eating child","minor starch iodine test","botox gustatory sweating","facial sweating with food"],
related: ["salivary-gland-tumours","salivary-gland-disorders","hyperhidrosis","mumps","bells-palsy-adult","neck-lump-adult","flushing-approach","food-allergy","maxillofacial-fractures","tmj-disorders"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Sweating and redness of the cheek in front of the ear while eating, starting months after parotid surgery (or a facial injury), is Frey syndrome — cut nerve fibres that should drive saliva regrow into sweat glands; it is harmless, can be confirmed with the starch–iodine (Minor) test, and if bothersome responds very well to antiperspirant or botulinum toxin injections, repeated about once a year; in infants, flushing with first solid foods is a benign form and not food allergy.${r(1,2)}</p>
<div class="glance">
<div><h4>Sign</h4><p>Cheek sweat eating.</p></div>
<div><h4>After</h4><p>Parotidectomy.</p></div>
<div><h4>Onset</h4><p>Months later.</p></div>
<div><h4>Test</h4><p>Starch–iodine.</p></div>
<div><h4>Treat</h4><p>Botulinum toxin.</p></div>
<div><h4>Infant</h4><p>Not allergy.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, patients after parotid surgery at JDWNRH can be reassured that gustatory sweating is harmless; topical antiperspirant is a simple first step, and botulinum toxin injections can be considered through the ENT or dermatology service if available ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Very common on testing after parotidectomy, but only a minority need treatment (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>After injury to the auriculotemporal nerve, parasympathetic secretomotor fibres to the parotid regrow into severed sympathetic pathways supplying sweat glands and skin vessels, so eating triggers local sweating and flushing.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Reported incidence varies from a few percent (needing treatment) to over 60% (on testing), depending on the definition.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Sweating, flushing and warmth over the preauricular/cheek area while eating or thinking of food.</li><li>Onset usually 6–18 months after surgery or injury.</li><li>Infants: unilateral cheek flushing with first solid foods, no sweating, no systemic symptoms.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Food allergy (infant)", "Urticaria, vomiting, generalised symptoms"],["Primary hyperhidrosis", "Not food-triggered, symmetric"],["Rosacea/flushing disorders", "Not limited to parotid area"],["Parotid recurrence", "Lump, pain, facial weakness"],["Harlequin syndrome", "Half-face sweating with exercise/heat"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Minor starch–iodine test (iodine, then starch, then food stimulus → dark area).</li><li>Examine for parotid recurrence or facial nerve function.</li></ul>
` },

{ id: "staging", title: "Frey tool", html: `
<p>Enter details: the tool suggests next steps.</p>
<div class="calc" data-calc="freycalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Reassurance for mild symptoms.${r(1,2)}</li><li>Topical antiperspirant (aluminium chloride) or topical glycopyrrolate.</li><li>Intradermal botulinum toxin type A into the mapped area — effect within days, lasts 6–12 months, repeat as needed.</li><li>Prevention at surgery: tissue flaps (SMAS, sternocleidomastoid) or barrier grafts.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Botulinum toxin: small risk of temporary lip weakness; glycopyrrolate: dry mouth, avoid in glaucoma.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Infants: benign, often resolves; avoid unnecessary food restriction.</li><li>Cancer patients: check for recurrence if new symptoms with lump.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Baby with cheek flushing eating fruit", "Infantile Frey (often forceps birth) — not allergy"],["Embarrassing sweating at meals", "Minor test mapping + botulinum toxin"],["New lump with sweating after parotidectomy", "Imaging — exclude recurrence"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Social embarrassment; treatment side effects (mild).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Repeat botulinum injections as symptoms return; ENT follow-up for tumour surveillance.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Cheek sweating/flushing with eating", [F.s("History of parotid surgery/trauma? Minor test"), F.a, F.d("Bothersome?"), F.b([["Yes", F.e("Antiperspirant → botulinum toxin")], ["No", F.e("Reassure")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelling infant flushing as allergy", "Unneeded food avoidance", "Recognise infantile Frey"],["Missing recurrence", "Delayed cancer care", "Examine for lump"],["Not offering treatment", "Poor quality of life", "Botulinum toxin is effective"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Nerve involved?", "Auriculotemporal nerve.")}
${qa("Intern/MO", "Diagnostic test?", "Minor starch–iodine test.")}
${qa("Specialist", "Most effective treatment?", "Intradermal botulinum toxin type A.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Frey syndrome incidence after parotidectomy, Laryngoscope Investig Otolaryngol 2022 (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9764752" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Efficacy and safety of botulinum toxin A for Frey syndrome: meta-analysis (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC4673990/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Incidence, Minor test, botulinum efficacy", "<span class='warn'>Search summary</span>", "Studies/meta-analysis"],["Mechanism, infantile form, prevention", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "freycalc"]], "qc")}
` }
]
});
