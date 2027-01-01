/* Pallister-Hall syndrome — NEW (batch N-455, 22 Dec 2026). Related: hypothalamic-hamartoma, adrenal-insufficiency, epilepsy-child, congenital-hand-differences, anorectal-child, genetic-counselling, puberty-disorders, difficult-airway, ckd-child, intellectual-disability-adult. Sources (search summaries): GeneReviews GLI3-related Pallister-Hall syndrome NBK1465 (PubMed 20301638 — clinical diagnosis on hypothalamic hamartoma with mesoaxial polydactyly, confirmed by a heterozygous pathogenic GLI3 variant, autosomal dominant; urgent treatment of endocrine abnormalities especially cortisol deficiency, which is rare in familial cases; hamartoma removal not indicated and often causing iatrogenic pituitary insufficiency; symptomatic and generally responsive seizure treatment; warning that some attention deficit hyperactivity disorder stimulants may exacerbate seizures; elective polydactyly repair; bifid epiglottis typically needing no treatment); MedlinePlus Genetics; PMC8493334 and PMC6232149 case reports. Adrenal replacement protocols were not retrieved. The endocrine-first priority and the hazard of treating the hamartoma as a tumour, the mesoaxial pattern of polydactyly as the physical clue, gelastic seizures and their misattribution, the specificity of bifid epiglottis, and the shared gene with Greig cephalopolysyndactyly syndrome recalled, marked. Calculator: phscalc2. */
registerPage({
id: "pallister-hall-syndrome",
title: "Pallister-Hall syndrome",
subtitle: "GeneReviews and reports (via search summary): the clinical diagnosis can be established in a proband with both hypothalamic hamartoma and mesoaxial polydactyly, identification of a heterozygous pathogenic GLI3 variant confirms it, and inheritance is autosomal dominant; urgent treatment is recommended for endocrine abnormalities, especially cortisol deficiency, and cortisol deficiency can occur in nonfamilial cases but appears to be rare in familial ones; removal of the hypothalamic hamartoma is not indicated and often results in iatrogenic pituitary insufficiency or other complications, seizures are treated symptomatically and in this syndrome are generally milder and responsive to treatment, and GeneReviews warns that some stimulants used for attention deficit hyperactivity disorder may exacerbate seizures; polydactyly is managed by elective repair; management of epiglottic abnormalities depends on the abnormality and the extent of respiratory compromise, and bifid epiglottis, the most common abnormality, typically does not need treatment; detailed adrenal replacement protocols were not retrieved. Recalled: this is the syndrome in which the urgent action is endocrine rather than neurological, and the mistake that kills is treating the hamartoma as a tumour — a newborn with polydactyly found to have a hypothalamic mass is at risk of an adrenal crisis from unrecognised cortisol deficiency while everyone discusses neurosurgery, so the first test is a morning cortisol with thyroid function, and hydrocortisone should be started and stress dosing taught before anything else; the polydactyly here is characteristically MESOAXIAL or central, meaning the extra digit sits between the others with a Y-shaped metacarpal, which differs from the postaxial polydactyly of Ellis-van Creveld and Bardet-Biedl syndromes and is the physical clue that should prompt brain imaging; the seizures associated with hypothalamic hamartoma are classically GELASTIC, brief bursts of mirthless laughter often mistaken for colic or behaviour, and recognising them prevents years of misattribution, though in this syndrome they are usually milder and respond to treatment, unlike the intractable epilepsy of isolated hamartoma; bifid epiglottis is close to specific for this syndrome and is worth looking for on any laryngoscopy, while more severe laryngeal clefts can cause aspiration; imperforate anus, renal anomalies and nail dysplasia complete the picture; and GLI3 variants also cause Greig cephalopolysyndactyly syndrome, so the same gene gives very different phenotypes depending on where in it the variant falls, which matters when a family is counselled.",
age: "Newborns, children and adults", specs: ["endo","neuro","paeds"],
keywords: ["pallister-hall syndrome","gli3","hypothalamic hamartoma with polydactyly","mesoaxial central polydactyly","bifid epiglottis","gelastic seizures","cortisol deficiency is the urgent problem","do not remove the hamartoma"],
related: ["hypothalamic-hamartoma","adrenal-insufficiency","epilepsy-child","congenital-hand-differences","anorectal-child","genetic-counselling","puberty-disorders","difficult-airway","ckd-child","intellectual-disability-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Hypothalamic hamartoma with MESOAXIAL (central) polydactyly is Pallister-Hall syndrome — and the urgent problem is endocrine, not neurological: check morning cortisol and thyroid function first, because an adrenal crisis can occur while the team discusses neurosurgery. The hamartoma should NOT be removed; the seizures here are usually mild and treatable.${r(1,2)}</p>
<div class="glance">
<div><h4>Digits</h4><p>Central extra.</p></div>
<div><h4>Brain</h4><p>Hamartoma.</p></div>
<div><h4>First test</h4><p>Cortisol.</p></div>
<div><h4>Surgery</h4><p>Not the mass.</p></div>
<div><h4>Fits</h4><p>Gelastic, mild.</p></div>
<div><h4>Larynx</h4><p>Bifid epiglottis.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, in a newborn with central polydactyly and a hypothalamic mass, send a morning cortisol and thyroid function before anything else, start ${dr("hydrocortisone_iv")} if deficient, and teach stress dosing to the family. Do not refer for removal of the hamartoma: surgery commonly causes iatrogenic pituitary failure. Brief bursts of mirthless laughter are gelastic seizures, not colic ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Autosomal dominant GLI3 disorder; the same gene causes Greig cephalopolysyndactyly syndrome ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Truncating GLI3 variants in a specific region produce a repressor, disturbing hedgehog signalling in hypothalamus, limb, larynx and hindgut.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Adrenal replacement protocols were not retrieved.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Hypothalamic hamartoma with mesoaxial or central polydactyly and a Y-shaped metacarpal; nail dysplasia.</li><li>Cortisol deficiency and other pituitary hormone deficiency, especially in nonfamilial cases; gelastic seizures, usually mild and treatment-responsive.</li><li>Bifid epiglottis, close to specific for the syndrome; laryngeal clefts with aspiration; imperforate anus; renal anomalies.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Isolated hypothalamic hamartoma", "No polydactyly; epilepsy often intractable"],["Greig cephalopolysyndactyly syndrome", "Same gene; macrocephaly, no hamartoma"],["Bardet-Biedl syndrome", "Postaxial polydactyly, obesity, retinal dystrophy"],["Ellis-van Creveld syndrome", "Postaxial polydactyly with oral and nail findings"],["Oral-facial-digital syndrome", "Lobulated tongue, accessory frenula"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>MORNING CORTISOL and pituitary hormone profile urgently; thyroid function; glucose and sodium.</li><li>Magnetic resonance imaging of the brain for the hamartoma; electroencephalography where seizures are suspected.</li><li>GLI3 testing; laryngoscopy for bifid epiglottis or cleft; hand radiographs; renal ultrasound.</li></ul>
` },

{ id: "staging", title: "Pallister-Hall tool", html: `
<p>Enter cortisol and note findings: the tool sets the endocrine and airway priorities.</p>
<div class="calc" data-calc="phscalc2"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Urgent treatment of endocrine abnormalities, especially cortisol deficiency, with stress dosing taught to the family.${r(1,2)}</li><li>Do NOT remove the hypothalamic hamartoma: surgery often causes iatrogenic pituitary insufficiency.</li><li>Treat seizures symptomatically; avoid stimulants that may exacerbate them.</li><li>Elective repair of polydactyly; airway management by severity, since bifid epiglottis usually needs none; surgery for imperforate anus.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("hydrocortisone_iv")} for cortisol deficiency, with ${dr("thyroxine")} where hypothyroid.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Nonfamilial cases: cortisol deficiency is more likely; test before anything else.</li><li>Familial cases: cortisol deficiency appears rare, but still test.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Mass treated as a tumour", "It is a hamartoma; do not resect"],["Brief bursts of laughter", "Gelastic seizures, not colic or behaviour"],["Stridor or aspiration", "Laryngoscopy for cleft; bifid epiglottis usually needs nothing"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Adrenal crisis, iatrogenic pituitary failure after surgery, epilepsy, aspiration, complications of imperforate anus.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Endocrine review at least annually with stress-dose reinforcement; neurology and airway review as needed.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Newborn with central polydactyly", [F.s("Magnetic resonance imaging of the brain; morning cortisol and pituitary profile; laryngoscopy; GLI3 testing"), F.a, F.d("Hypothalamic hamartoma present?"), F.b([["Yes", F.e("Pallister-Hall syndrome: treat cortisol deficiency urgently; do not resect the hamartoma")], ["No", F.e("Other polydactyly syndrome")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Neurosurgery first", "Iatrogenic pituitary failure", "Do not remove the hamartoma"],["Missing cortisol deficiency", "Adrenal crisis", "Morning cortisol is the first test"],["Calling gelastic seizures colic", "Years of misattribution", "Recognise mirthless laughter"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which polydactyly pattern?", "Mesoaxial, or central.")}
${qa("Intern/MO", "What is the first test?", "Morning cortisol with pituitary hormones.")}
${qa("Specialist", "Should the hamartoma be removed?", "No.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews. GLI3-related Pallister-Hall syndrome (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK1465/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">Whole-exome sequencing of a hypothalamic hamartoma in Pallister-Hall syndrome (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8493334/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Diagnostic criteria and gene, urgency of cortisol deficiency, advice against hamartoma removal, seizure behaviour and stimulant warning, epiglottic management", "<span class='warn'>Search summary</span>", "GeneReviews"],["Endocrine-first priority, mesoaxial pattern as the clue, gelastic seizure recognition, specificity of bifid epiglottis, shared gene with Greig syndrome", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "phscalc2"]], "qc")}
` }
]
});
