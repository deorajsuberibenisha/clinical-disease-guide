/* Approach to nystagmus — NEW (batch N-291, 22 Dec 2026). Related: vertigo-adult, vestibular-neuritis, albinism, ms-adult, wernicke-encephalopathy, diplopia-approach, ocular-motor-palsies, vestibular-schwannoma, stroke-adult, vertigo-child. Sources: no search run this batch — recalled from Kattah JC et al. HINTS (Stroke 2009), Leigh & Zee The Neurology of Eye Movements, AAO EyeWiki nystagmus entries, Strupp M treatment trials (4-aminopyridine, memantine, gabapentin), marked. Calculator: nystagcalc. */
registerPage({
id: "nystagmus-approach",
title: "Approach to nystagmus",
subtitle: "Involuntary rhythmic eye oscillation (recalled; standard neuro-ophthalmology). Types: Jerk nystagmus: slow drift, fast corrective phase; named by the fast phase; Pendular nystagmus: equal velocity in both directions; Physiological: end-point nystagmus (extreme gaze, symmetrical, unsustained) and optokinetic nystagmus. Peripheral vestibular (vestibular neuritis, BPPV, Ménière's): Unidirectional horizontal-torsional nystagmus, fast phase away from the affected ear; Suppressed by fixation, increases in gaze toward the fast phase (Alexander's law); BPPV: torsional upbeating nystagmus on Dix–Hallpike, with latency and fatigue; Central (stroke, MS, tumour, Wernicke's, drugs): Direction-changing gaze-evoked, pure vertical (downbeat in Chiari or cerebellar degeneration; upbeat in the medulla), or pure torsional nystagmus; Not suppressed by fixation; Accompanied by other signs; HINTS exam in acute vestibular syndrome (continuous vertigo with nystagmus): head impulse normal, direction-changing nystagmus, or skew deviation = central (stroke) until proven otherwise. HINTS is more sensitive than early MRI when done by trained examiners. Other forms: drug-induced gaze-evoked nystagmus (alcohol, phenytoin, carbamazepine, benzodiazepines, lithium); internuclear ophthalmoplegia (MS); see-saw nystagmus (parasellar lesion); convergence-retraction nystagmus (dorsal midbrain). Childhood: infantile nystagmus syndrome (onset by 6 months), albinism, congenital cataract, optic nerve hypoplasia, retinal dystrophy, spasmus nutans (needs MRI to exclude optic glioma). Management: treat the cause. Acquired pendular or downbeat nystagmus may respond to gabapentin or memantine, and downbeat to 4-aminopyridine; baclofen helps periodic alternating nystagmus. Prisms; vestibular rehabilitation.",
age: "All ages", specs: ["neuro","eye","ent"],
keywords: ["nystagmus approach","peripheral vs central nystagmus","HINTS exam head impulse skew","direction-changing nystagmus stroke","downbeat nystagmus Chiari","upbeat nystagmus","BPPV torsional nystagmus Dix-Hallpike","drug-induced nystagmus phenytoin alcohol","internuclear ophthalmoplegia MS","infantile nystagmus albinism","spasmus nutans MRI","gabapentin memantine nystagmus"],
related: ["vertigo-adult","vestibular-neuritis","albinism","ms-adult","wernicke-encephalopathy","diplopia-approach","ocular-motor-palsies","vestibular-schwannoma","stroke-adult","vertigo-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Decide peripheral vs central: unidirectional horizontal-torsional nystagmus suppressed by fixation with an abnormal head impulse is peripheral; direction-changing, pure vertical or torsional nystagmus, a normal head impulse in acute vertigo, skew deviation or other neurological signs means central (stroke, MS, Wernicke's) — image urgently; in children, look for albinism, cataract or optic nerve disease and image spasmus nutans.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Peripheral</h4><p>One direction.</p></div>
<div><h4>Central</h4><p>Changes direction.</p></div>
<div><h4>HINTS</h4><p>Stroke screen.</p></div>
<div><h4>Vertical</h4><p>Central.</p></div>
<div><h4>Drugs</h4><p>Phenytoin, alcohol.</p></div>
<div><h4>Infant</h4><p>Eye exam.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Posterior circulation stroke can be missed in patients presenting with "dizziness" in Bhutan — perform HINTS at the bedside and refer central signs for CT/MRI at JDWNRH; check phenytoin levels in epilepsy patients with new nystagmus ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>A bedside sign with diagnostic power ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Imbalance in vestibular tone, gaze-holding (neural integrator) or visual fixation.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>HINTS reliability by non-experts.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Oscillopsia, vertigo, reduced vision, head nodding.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Saccadic intrusions, opsoclonus, ocular flutter, voluntary nystagmus.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Full neuro exam, Dix–Hallpike, drug levels, MRI (central), ophthalmic exam in children.</li></ul>
` },

{ id: "staging", title: "Nystagmus localisation tool", html: `
<p>Tick features: the tool suggests peripheral or central.</p>
<div class="calc" data-calc="nystagcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Cause-specific; symptomatic drugs.${r(2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("gabapentin")}; memantine; ${dr("baclofen")}; 4-aminopyridine; thiamine for Wernicke's.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Infants: urgent ophthalmology.</li><li>Elderly with vascular risk: stroke.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Acute vertigo, normal head impulse", "Central — MRI/stroke pathway"],["Downbeat nystagmus", "MRI craniocervical junction"],["Infant with pendular nystagmus", "Eye exam: albinism, cataract"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Missed stroke, visual impairment.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Per cause.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Nystagmus", [F.s("Characterise"), F.a, F.d("Central features?"), F.b([["Yes", F.e("Urgent MRI")], ["No", F.e("Peripheral work-up, Dix–Hallpike")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["CT excludes stroke", "Posterior fossa missed", "MRI/HINTS"],["Ignoring drug levels", "Toxicity", "Check levels"],["Not imaging spasmus nutans", "Missed glioma", "MRI"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Alexander's law?", "Nystagmus increases looking toward fast phase.")}
${qa("Intern/MO", "Central HINTS findings?", "Normal impulse, direction-changing, skew.")}
${qa("Specialist", "Downbeat nystagmus site?", "Craniocervical junction/cerebellum.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Kattah JC et al. HINTS (Stroke 2009) (recalled, not searched). <a href="https://pubmed.ncbi.nlm.nih.gov/19762709/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Leigh RJ, Zee DS. Neurology of Eye Movements (recalled). <a href="https://global.oup.com/" target="_blank" rel="noopener">OUP</a></li>
<li id="ref-3">AAO EyeWiki. Nystagmus (recalled). <a href="https://eyewiki.aao.org/" target="_blank" rel="noopener">EyeWiki</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["All content", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "nystagcalc"]], "qc")}
` }
]
});
