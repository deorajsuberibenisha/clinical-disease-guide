/* Incontinentia pigmenti — NEW (batch N-397, 22 Dec 2026). Related: neurocutaneous-syndromes, neonatal-rashes, rop-child, retinal-detachment, tooth-development-anomalies, hair-loss, eosinophilia-approach, epilepsy-child, birthmarks, ichthyosis. Sources (search summaries): GeneReviews Incontinentia pigmenti (NBK1472; PubMed 20301645 — IKBKG deletions, four stages, retinal disease and laser/cryotherapy, detachment checks, male lethality, molecular confirmation); DermNet NZ (stage features, dental/hair/nail); NHS Genomics Education; PMC5431708. Inheritance pattern, neonatal presentation and misdiagnosis, eosinophilia, CNS involvement, retinal screening schedule, histology, maternal signs, miscarriage history and stage I treatment recalled, marked. Calculator: ipcalc. */
registerPage({
id: "incontinentia-pigmenti",
title: "Incontinentia pigmenti",
subtitle: "GeneReviews NBK1472, DermNet, NHS Genomics Education (via search summary): IKBKG (NEMO) gene — over 80% due to deletions, commonest removes exons 4–10; skin lesions follow Blaschko lines through four stages (inflammatory/vesicular, verrucous, hyperpigmented, atrophic) — timing varies and not all stages occur; hyperpigmented streaks fade in adolescence; alopecia, hypodontia, abnormal tooth shape, nail dystrophy; retinal anomalies (vascular anomalies, neovascularisation, detachment, pigment epithelium changes) — cryotherapy/laser of neovascularisation reduces detachment risk; check for detachment if vision falls, squint appears or head trauma; mostly female, usually lethal in males in utero — surviving males mosaic or Klinefelter; molecular testing confirms; Blaschko-linear pigmentation also in other mosaic conditions (hypomelanosis of Ito). Recalled: X-linked dominant; neonatal vesicles in lines on limbs from birth/first weeks with eosinophilia — often mistaken for herpes or impetigo; CNS — seizures (neonatal), stroke-like lesions, developmental delay, microcephaly in some; retinal exam at diagnosis and frequently in first year (monthly to 3-monthly) then less often; dental — peg/conical teeth, delayed eruption; breast hypoplasia; skin biopsy shows eosinophilic spongiosis; mother may have subtle signs — check; recurrent miscarriage of male fetuses; topical steroids for inflammatory stage, avoid unnecessary antivirals once diagnosed.",
age: "Newborn girls (lifelong); rare surviving males", specs: ["derm","paeds","neo","eye","neuro"],
keywords: ["incontinentia pigmenti","bloch sulzberger","ikbkg","nemo gene","blaschko lines rash baby","linear blisters newborn girl","swirled pigmentation","whorled hyperpigmentation","conical teeth alopecia girl","x linked dominant skin"],
related: ["neurocutaneous-syndromes","neonatal-rashes","rop-child","retinal-detachment","tooth-development-anomalies","hair-loss","eosinophilia-approach","epilepsy-child","birthmarks","ichthyosis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A newborn girl with lines of blisters along the arms, legs or trunk (following Blaschko lines), later warty streaks and then swirling brown pigmentation, has incontinentia pigmenti until proven otherwise — an X-linked condition usually fatal in boys before birth; confirm with IKBKG testing (or skin biopsy), get an urgent retinal examination and repeat it often in the first years (laser for abnormal vessels prevents detachment), and watch for seizures, dental and hair problems.${r(1,2)}</p>
<div class="glance">
<div><h4>Who</h4><p>Newborn girls.</p></div>
<div><h4>Skin</h4><p>4 stages, Blaschko lines.</p></div>
<div><h4>Eyes</h4><p>Retinal vessels.</p></div>
<div><h4>Brain</h4><p>Seizures.</p></div>
<div><h4>Teeth</h4><p>Missing, peg-shaped.</p></div>
<div><h4>Gene</h4><p>IKBKG (NEMO).</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, newborns with linear blisters should be seen by paediatrics/dermatology at JDWNRH; after excluding herpes, refer for an urgent retinal examination (the ROP screening team can help), and arrange genetic testing abroad; dental follow-up through district dental services ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare (about 1 in 50,000); many cases are new mutations (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Loss of NEMO disrupts NF-κB signalling, making cells prone to apoptosis; in females, cells using the mutated X are gradually eliminated (skewed X-inactivation), producing inflammation along Blaschko lines in the skin and damage in retinal and brain vessels.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Retinal screening intervals vary between guidelines; all advise early and frequent examination in infancy.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Stage 1 (birth–weeks): vesicles/pustules in lines on red skin; eosinophilia.</li><li>Stage 2: warty, hyperkeratotic streaks.</li><li>Stage 3: swirled grey-brown hyperpigmentation (fades by adolescence).</li><li>Stage 4: pale, hairless, atrophic lines.</li><li>Alopecia, nail dystrophy, missing or conical teeth; retinal vascular disease and detachment; seizures, stroke, developmental delay in some.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Neonatal herpes simplex", "Clustered vesicles, unwell — PCR, aciclovir"],["Bullous impetigo", "Flaccid bullae, Staph culture"],["Epidermolysis bullosa", "Blisters at friction sites, not linear"],["Linear epidermal naevus", "Fixed, no stages"],["Hypomelanosis of Ito", "Hypopigmented whorls, no vesicles"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>IKBKG genetic testing (deletion analysis first); skin biopsy (eosinophilic spongiosis) if needed.</li><li>Blood count (eosinophilia); HSV PCR if any doubt.</li><li>Dilated retinal examination urgently and repeatedly; brain MRI if seizures or neurological signs.</li><li>Examine mother; dental review.</li></ul>
` },

{ id: "staging", title: "IP tool", html: `
<p>Enter age and findings: the tool gives the stage and screening plan.</p>
<div class="calc" data-calc="ipcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Skin: gentle care, prevent infection; mild topical steroid for inflammatory lesions.${r(1,2)}</li><li>Eyes: retinal exam at diagnosis, then frequently in the first year and regularly after; laser or cryotherapy for neovascularisation; urgent review if vision falls or squint appears.</li><li>Neurology: treat seizures (${dr("levetiracetam")}); developmental follow-up.</li><li>Dental: early review, prostheses or implants later; genetic counselling.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Stop empirical aciclovir once HSV excluded and IP confirmed.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Affected males: mosaic or Klinefelter (47,XXY); test.</li><li>Pregnancy in affected women: 50% of daughters affected, increased miscarriage of male fetuses.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Newborn girl with linear vesicles, mother has peg teeth", "IP likely — retinal exam, genetics"],["Toddler develops squint", "Urgent retinal exam (detachment)"],["Neonatal seizures with IP", "MRI, EEG, neurology"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Retinal detachment and blindness, epilepsy, stroke, developmental disability, dental problems.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Ophthalmology frequently in infancy, then yearly; neurodevelopment, dental and dermatology reviews.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Newborn with linear blisters", [F.s("Exclude HSV, blood count, examine mother"), F.a, F.d("Blaschko-linear, eosinophilia?"), F.b([["Yes", F.e("IKBKG test, urgent retinal exam")], ["No", F.e("Other blistering causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating as herpes only", "Missed eye screening", "Consider IP with linear pattern"],["No retinal exam", "Blindness", "Urgent and repeated exams"],["Ignoring mother's subtle signs", "Missed inheritance", "Examine and counsel"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Gene involved?", "IKBKG (NEMO).")}
${qa("Intern/MO", "Why mostly girls?", "X-linked dominant, usually lethal in male fetuses.")}
${qa("Specialist", "Most sight-threatening complication?", "Retinal neovascularisation leading to detachment.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews. Incontinentia pigmenti (via search summary). <a href="https://ncbi.nlm.nih.gov/books/NBK1472" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">DermNet. Incontinentia pigmenti (via search summary). <a href="https://www.dermnetnz.org/systemic/incontinentia-pigmenti.html" target="_blank" rel="noopener">DermNet</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Genetics, stages, retinal disease, male lethality", "<span class='warn'>Search summary</span>", "GeneReviews/DermNet"],["Neonatal features, screening schedule, CNS", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "ipcalc"]], "qc")}
` }
]
});
