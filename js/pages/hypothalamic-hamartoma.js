/* Hypothalamic hamartoma — NEW (batch N-432, 22 Dec 2026). Related: epilepsy-child, puberty-disorders, developmental-epileptic-encephalopathies, devdelay-child, first-seizure-adult, neoseizure-child, antiseizure-drug-toxicity, epilepsy-adult, pituitary-disorders, genetic-counselling. Sources (search summaries): 2024 Italian series of 42 patients (PMC11296090 — endoscopic disconnection and laser therapy effective and safe, similar gelastic and non-gelastic outcomes, central precocious puberty improved in 58%); Multimodal approach for the treatment of complex hypothalamic hamartomas (PubMed 38592529); 4th International Symposium writing group review PMC8610628 (triad, pedunculated versus sessile, progressive course, imaging difficulty); 2021 narrative surgical review (HAL hal-03265578 — radiosurgery as effective as and safer than open microsurgery); PMC9658093, PMC2646637. Pathology, the nature of gelastic seizures and their misdiagnosis, intrinsic epileptogenicity and misleading EEG, the catastrophic course, GnRH agonist treatment, Pallister–Hall association, and the dedicated thin-slice MRI protocol recalled, marked. Calculator: hamacalc. */
registerPage({
id: "hypothalamic-hamartoma",
title: "Hypothalamic hamartoma",
subtitle: "Reviews and series (via search summary): hypothalamic hamartomas are linked to a classic triad of gelastic epilepsy, precocious puberty and developmental delay, with pedunculated lesions more associated with precocious puberty and sessile lesions more associated with epilepsy; the course is often progressive, and seizures can evolve into catastrophic epilepsy with cognitive decline and behavioural problems; the hamartoma can be hard to identify on imaging because of its small size and location, even for experienced neuroradiologists; a narrative review of surgical approaches notes that stereotactic radiosurgery has proven as effective as, and safer than, open microsurgery, with open disconnection and laser ablation also options; in a 2024 Italian series of 42 patients the authors concluded that endoscopic disconnection and laser therapy are both effective and safe, with similar seizure outcomes for gelastic and non-gelastic seizures, and central precocious puberty improved after surgery in 58%; patients with larger or Delalande type IV hamartomas may need multiple rounds of ablation; the evidence is mostly retrospective and single-centre, so endocrine improvement should be read as a partial response rate rather than a cure. Recalled: a non-neoplastic congenital mass of disorganised but mature neurons and glia in the region of the tuber cinereum and mammillary bodies, which does not grow like a tumour; the seizures are unique — gelastic seizures are brief bursts of mirthless, mechanical laughing (sometimes crying, dacrystic) often starting in infancy, frequently dismissed as colic, reflux or behaviour for years; electrical activity arises within the hamartoma itself, which is why ordinary antiseizure medicines fail and why scalp EEG may be normal or misleadingly show generalised discharges; untreated, many children progress over years to additional focal and generalised seizures, drop attacks, intellectual decline and rage attacks, a pattern sometimes called the catastrophic epilepsy course; central precocious puberty occurs when the lesion disrupts hypothalamic control, with breast or testicular development and accelerated growth in early childhood — treated with a GnRH agonist, which is effective and separate from epilepsy treatment; some cases belong to Pallister–Hall syndrome (GLI3) with polydactyly, bifid epiglottis and imperforate anus; MRI with thin coronal T1 and T2 sequences through the hypothalamus is essential, as routine sequences may miss a small lesion, and the lesion is typically isointense to grey matter on T1 and mildly hyperintense on T2 without enhancement; management — refer to an epilepsy surgery centre, since disconnection or ablation rather than resection is the aim, and precocious puberty is treated medically regardless of the seizure plan.",
age: "Infants, children and adults", specs: ["neuro","nsurg","endo"],
keywords: ["hypothalamic hamartoma","gelastic seizures","laughing seizures baby","precocious puberty with seizures","tuber cinereum mass","drug resistant epilepsy normal eeg","pallister-hall","laser ablation epilepsy"],
related: ["epilepsy-child","puberty-disorders","developmental-epileptic-encephalopathies","devdelay-child","first-seizure-adult","neoseizure-child","antiseizure-drug-toxicity","epilepsy-adult","pituitary-disorders","genetic-counselling"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Brief bursts of mirthless, mechanical laughing from infancy — dismissed as colic or behaviour for years — especially with early breast or testicular development, point to a hypothalamic hamartoma; the seizures arise inside the lesion, so drugs fail and scalp EEG can be normal or misleadingly generalised, dedicated thin-slice MRI through the hypothalamus is needed to see it, and treatment is disconnection or ablation at an epilepsy surgery centre, with a GnRH agonist for the precocious puberty.${r(1,2)}</p>
<div class="glance">
<div><h4>Seizure</h4><p>Laughing, joyless.</p></div>
<div><h4>Puberty</h4><p>Too early.</p></div>
<div><h4>EEG</h4><p>Can mislead.</p></div>
<div><h4>MRI</h4><p>Thin slices.</p></div>
<div><h4>Drugs</h4><p>Don't work.</p></div>
<div><h4>Treat</h4><p>Disconnect or ablate.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, ask specifically for thin coronal sequences through the hypothalamus when requesting MRI for a child with unexplained laughing spells or early puberty — routine brain sequences miss small hamartomas. Treat central precocious puberty with a GnRH agonist locally while surgical referral abroad is arranged; do not keep adding antiseizure drugs ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare congenital malformation, not a tumour; progressive epilepsy if untreated ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Disorganised but mature hypothalamic neurons generate seizures intrinsically and disturb the control of gonadotrophin release, explaining both the gelastic seizures and precocious puberty.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Best surgical technique; endocrine response rates.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Gelastic (laughing) or dacrystic (crying) seizures from infancy.</li><li>Central precocious puberty with accelerated growth.</li><li>Later focal and generalised seizures, drop attacks, cognitive and behavioural decline.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Infantile colic or reflux", "Settles with feeding, no stereotyped pattern"],["Benign sleep myoclonus", "Only in sleep, stops on waking"],["Other causes of precocious puberty", "Normal MRI, different hormone pattern"],["Craniopharyngioma", "Cystic, calcified, enhancing, visual loss"],["Frontal lobe epilepsy", "Hypermotor seizures, MRI lesion elsewhere"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>MRI with thin coronal T1 and T2 through the hypothalamus.</li><li>Video EEG (may be normal or misleadingly generalised).</li><li>Growth chart, bone age, LH, FSH, oestradiol or testosterone; GnRH test.</li></ul>
` },

{ id: "staging", title: "Hypothalamic hamartoma tool", html: `
<p>Enter age and lesion size, and note features: the tool guides imaging, endocrine and surgical steps.</p>
<div class="calc" data-calc="hamacalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Refer to an epilepsy surgery centre: disconnection, laser ablation or radiosurgery.${r(1,2)}</li><li>GnRH agonist for central precocious puberty, independent of seizure treatment.</li><li>Neuropsychology and behavioural support.</li><li>Antiseizure medicines as adjuncts only — they rarely control gelastic seizures.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Do not escalate antiseizure drugs indefinitely; the lesion itself generates the seizures.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pallister–Hall syndrome: look for polydactyly, bifid epiglottis, imperforate anus.</li><li>Adults with isolated gelastic seizures: still refer for surgical assessment.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Normal routine MRI but typical seizures", "Repeat with dedicated hypothalamic sequences"],["Large Delalande type IV lesion", "Expect staged or repeated ablation"],["Behavioural deterioration", "Treat seizures definitively; neuropsychology support"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Catastrophic epilepsy, intellectual decline, rage attacks, short adult height from early puberty, surgical hypothalamic injury.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>6-monthly neurology and endocrine review; neuropsychology before and after surgery.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Stereotyped laughing spells or early puberty", [F.s("Thin-slice hypothalamic MRI; video EEG; puberty work-up"), F.a, F.d("Hamartoma of the tuber cinereum seen?"), F.b([["Yes", F.e("Refer for disconnection or ablation; GnRH agonist if precocious puberty")], ["No", F.e("Other epilepsy or endocrine causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Calling laughing spells behaviour", "Years of progressive epilepsy", "Ask if they are stereotyped and joyless"],["Relying on routine MRI", "Small lesions missed", "Request dedicated sequences"],["Adding drug after drug", "No benefit, side effects", "Refer for surgery"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Characteristic seizure?", "Gelastic — mirthless laughing.")}
${qa("Intern/MO", "Which endocrine problem?", "Central precocious puberty.")}
${qa("Specialist", "Why do drugs fail?", "The seizures arise within the hamartoma itself.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Endoscopic disconnection and laser therapy for hypothalamic hamartoma, 2024 series (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11296090" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Hypothalamic hamartoma symposium review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8610628" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Triad, lesion type associations, surgical options and outcomes, imaging difficulty", "<span class='warn'>Search summary</span>", "Reviews/series"],["Gelastic seizure description, intrinsic epileptogenicity, GnRH treatment, MRI protocol", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "hamacalc"]], "qc")}
` }
]
});
