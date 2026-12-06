/* Vestibular schwannoma (acoustic neuroma) — benign Schwann cell tumour of CN VIII; asymmetric SNHL, tinnitus, imbalance;
   gadolinium MRI; wait-and-scan, stereotactic radiation or microsurgery by size (Koos), hearing, age.
   NEW page (batch N-74, 7 Dec 2026, session f75a768b).
   Sources read directly 7 Dec 2026:
   - Merck Manual Professional — Vestibular Schwannoma (Hamiter M; Full Review Oct 2025, updated Jul 2026): almost always from the
     vestibular division of CN VIII; ~8% of intracranial tumours; incidence 3–21 per 100,000; lifetime prevalence > 1 in 500;
     expands from internal auditory canal into the cerebellopontine angle, compressing VII and VIII, then cerebellum, brain stem,
     V and IX–XII; bilateral tumours common in NF2; slowly progressive unilateral SNHL (may be abrupt or fluctuate), unilateral
     tinnitus, dizziness/dysequilibrium; mass effects — headache, aural fullness, otalgia, trigeminal neuralgia, facial numbness or
     weakness; audiogram — asymmetric SNHL, speech discrimination worse than expected; gadolinium MRI; acoustic reflex decay; ABR
     absent waves/prolonged wave V latency; caloric canal paresis; age < 30 with unilateral or any bilateral tumour → NF2 genetic
     testing; small asymptomatic non-growing → wait-and-scan with serial MRI; stereotactic radiation for small/medium tumours without
     significant brain-stem compression, older or unfit patients; microsurgery — hearing-preservation (middle fossa or retrosigmoid)
     or translabyrinthine if no useful hearing; rehabilitation for facial palsy, bilateral deafness, persistent imbalance.
   - Sergi B, Settimi S, Federici G, Galloni C, Cantaffa C, De Corso E, Lucidi D. Factors influencing personalized management of
     vestibular schwannoma: a systematic review. J Pers Med 2022;12(10):1616 (PMC9605318): 8–10% of intracranial neoplasms, commonest
     CPA tumour; Koos I intracanalicular, II ≤ 20 mm protruding into CPA, III ≤ 30 mm without brain-stem displacement, IV > 30 mm
     with displacement; tumour growth/treatment-free survival 54% at 5 years in one series; hearing may fall gradually or suddenly
     regardless of size; 10-year hearing preservation after radiation ~23%; surgical hearing preservation 18–82%; hearing-preservation
     surgery criteria — age usually < 65–70, tumour usually < 2.5 cm (best < 1 cm, ≥ 80% preservation); growth after subtotal
     resection 0.35 mm/yr vs 0.90 mm/yr untreated in one cohort; House–Brackmann I–II in 81% in one surgical series; volume ≥ 3 cm
     predicted radiosurgery failure in one series. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "vestibular-schwannoma",
title: "Vestibular schwannoma (acoustic neuroma)",
subtitle: "Hearing loss in one ear only, with one-sided tinnitus or imbalance — get an audiogram and MRI; most tumours are small and slow, many are watched with scans",
age: "Adults (usually 40–60 years); younger patients → think NF2", specs: ["ent", "nsurg", "neuro"],
keywords: ["vestibular schwannoma", "acoustic neuroma", "acoustic neurinoma", "cerebellopontine angle tumour", "CPA tumour", "asymmetric sensorineural hearing loss", "unilateral tinnitus", "NF2", "neurofibromatosis type 2", "Koos grade", "gamma knife", "wait and scan", "translabyrinthine", "retrosigmoid", "House-Brackmann"],
related: ["hearing-loss", "tinnitus", "vertigo-adult", "brain-tumour-adult", "bells-palsy-adult", "otosclerosis"],
updated: "7 Dec 2026", review: "Dec 2027", evidenceTo: "Jul 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Picture</h4><p>Slowly progressive one-sided sensorineural hearing loss ± one-sided tinnitus, imbalance; sometimes sudden ${r(1)}.</p></div>
<div><h4>Clue</h4><p>Speech discrimination worse than the pure-tone loss explains ${r(1)}.</p></div>
<div><h4>Confirm</h4><p>Gadolinium-enhanced MRI of internal auditory canals ${r(1)}.</p></div>
<div><h4>Treat</h4><p>Small and stable: wait-and-scan; growing: radiosurgery or microsurgery by size, hearing, age ${r(1)} ${r(2)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>MRI is available at JDWNRH; stereotactic radiosurgery and skull-base surgery usually need referral to India ${LB.loc()}. Every adult with asymmetric SNHL or one-sided tinnitus deserves an audiogram — do not label it "age" or "wax" without examining ${P("hearing-loss", "Hearing loss")}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Fact", "Detail"], [
["Definition", "Benign Schwann cell tumour, usually from vestibular division of CN VIII " + r(1)],
["Frequency", "~8–10% of intracranial tumours; commonest CPA tumour; lifetime prevalence > 1 in 500 " + r(1) + " " + r(2)],
["Bilateral", "Hallmark of NF2 " + r(1)],
["Growth", "Variable; many small tumours do not grow for years " + r(2)]
])}` },

{ id: "patho", title: "Pathophysiology", html: `<p>The tumour starts in the internal auditory canal and grows into the cerebellopontine angle, compressing CN VII and VIII, then the cerebellum, brain stem and CN V and IX–XII ${r(1)}. Large tumours can block CSF flow (hydrocephalus) ${LB.exp("HYDRO")}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Small tumour", "Wait-and-scan vs early treatment to preserve hearing — data on long-term hearing debated " + r(2)],
["Radiation vs surgery", "Depends on hearing, size, age, health, preference " + r(1)],
["Hearing preservation surgery", "Usually age < 65–70, tumour < 2.5 cm " + r(2)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Unilateral SNHL — slowly progressive, sometimes sudden or fluctuating ${r(1)}.</li>
<li>Unilateral tinnitus; dizziness, imbalance ${r(1)}.</li>
<li>Larger: headache, ear fullness, otalgia, trigeminal neuralgia, facial numbness/weakness ${r(1)}.</li>
<li>Very large: ataxia, raised intracranial pressure ${LB.exp("HYDRO")}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Feature", "Consider"], [
["Episodic vertigo, fluctuating low-tone loss", "Ménière disease " + P("vertigo-adult", "Vertigo")],
["Sudden SNHL", "Idiopathic sudden SNHL (still scan) " + P("hearing-loss", "Hearing loss")],
["Conductive loss, normal drum", "Otosclerosis " + P("otosclerosis", "Otosclerosis")],
["Dural tail on MRI", "Meningioma " + P("brain-tumour-adult", "Brain tumour")],
["Isolated facial palsy", "Bell palsy " + P("bells-palsy-adult", "Bell palsy")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>Pure-tone and speech audiometry — asymmetric SNHL, poor discrimination ${r(1)}.</li>
<li>Gadolinium-enhanced MRI ${r(1)}.</li>
<li>Acoustic reflex decay; ABR prolonged wave V; caloric canal paresis ${r(1)}.</li>
<li>NF2 genetic testing if age < 30 or bilateral ${r(1)}.</li>
</ul>
` },

{ id: "staging", title: "Koos grade and management guide", html: `<div class="calc" data-calc="koosvs"></div>` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Wait-and-scan</b> — small, asymptomatic, non-growing: serial MRI ${r(1)}.</li>
<li><b>Stereotactic radiation</b> (gamma knife, CyberKnife) — small/medium without significant brain-stem compression; older or unfit ${r(1)}.</li>
<li><b>Microsurgery</b> — middle fossa/retrosigmoid (hearing preservation) or translabyrinthine (no useful hearing) ${r(1)}.</li>
<li><b>Rehabilitation</b> — facial nerve care, hearing aids/CROS, vestibular therapy ${r(1)}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `<p>No drug shrinks sporadic tumours in routine care. Steroids are used for sudden SNHL ${dr("dexamethasone")} only per ENT advice ${LB.exp("STEROID")}.</p>` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Young (< 30) or bilateral:</b> NF2 testing ${r(1)}.</li>
<li><b>Elderly:</b> radiation or observation favoured ${r(1)}.</li>
<li><b>Only-hearing ear:</b> careful multidisciplinary decision ${r(2)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["8 mm intracanalicular tumour, good hearing, 55 y", "Wait-and-scan; treat if growth " + r(1) + " " + r(2)],
["32 mm tumour compressing brain stem", "Microsurgery " + r(1) + " " + r(2)],
["75 y, 15 mm growing tumour", "Stereotactic radiation " + r(1)]
])}
` },

{ id: "complications", title: "Complications", html: `<ul><li>Deafness, facial palsy, imbalance ${r(1)}.</li><li>Treatment: hearing loss (10-year preservation ~23% after radiation; 18–82% after surgery) ${r(2)}.</li></ul>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Serial MRI (wait-and-scan) and audiograms ${r(1)}.</li><li>After treatment, MRI surveillance for regrowth ${r(2)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Asymmetric SNHL or unilateral tinnitus", [F.s("Audiogram"), F.a, F.d("Asymmetric SNHL?"), F.a, F.s("Gadolinium MRI"), F.a, F.d("Schwannoma?"), F.a, F.b([["Small, stable", F.s("Wait-and-scan")], ["Growing/large", F.s("Radiosurgery or surgery")]]), F.a, F.e("Rehabilitation")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Ignoring one-sided tinnitus", "Missed tumour", "Audiogram " + r(1)],
["No MRI after sudden SNHL", "Missed tumour", "Image " + r(2)],
["Missing NF2 in a young patient", "Family risk", "Genetic test " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Hallmark symptom?", "Slowly progressive unilateral sensorineural hearing loss.")}
${qa("Intern/MO", "Investigation of choice?", "Gadolinium-enhanced MRI.")}
${qa("Registrar", "Koos grade III?", "Tumour occupying CPA, up to 30 mm, no brain-stem displacement.")}
${qa("Specialist", "When to test for NF2?", "Age < 30 with unilateral tumour, or bilateral tumours.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Vestibular schwannoma. Hamiter M. Oct 2025 (updated Jul 2026). <a href="https://www.merckmanuals.com/professional/ear-nose-and-throat-disorders/inner-ear-disorders/vestibular-schwannoma" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Sergi B, Settimi S, Federici G, Galloni C, Cantaffa C, De Corso E, Lucidi D. Factors influencing personalized management of vestibular schwannoma: a systematic review. J Pers Med 2022;12(10):1616. <a href="https://europepmc.org/article/PMC/PMC9605318" target="_blank" rel="noopener">Europe PMC</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck vestibular schwannoma", "<span class='pass'>Read</span>", "Oct 2025"],
["Sergi 2022 review", "<span class='pass'>Read</span>", "Koos, outcomes"],
["Hydrocephalus, steroid use", "<span class='warn'>Open</span>", "Marked"]
])}` }
]
});
})();
