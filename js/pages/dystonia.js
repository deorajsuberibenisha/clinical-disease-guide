/* Dystonia — focal (cervical, blepharospasm, writer's cramp), segmental (Meige), generalised (DYT1/TOR1A), dopa-responsive (Segawa),
   drug-induced; classification by age, body distribution, temporal pattern; levodopa trial; trihexyphenidyl; botulinum toxin; DBS.
   NEW page (batch N-78, 7 Dec 2026, session f75a768b).
   Sources read directly 7 Dec 2026:
   - Merck Manual Professional — Dystonias (Rajput A, Noyes E; Full Review Mar 2026): involuntary sustained or intermittent
     contractions causing abnormal postures/movements, may resemble tremor; causes — inherited, idiopathic, acquired (Wilson, PKAN,
     lipidoses, MS, cerebral palsy, stroke, hypoxia; antipsychotics, antiemetics metoclopramide/prochlorperazine); distribution focal,
     segmental (≥ 2 contiguous), multifocal (≥ 2 non-contiguous), generalised (trunk + 2 other parts), hemidystonia; temporal —
     static, progressive, paroxysmal, diurnal, task-specific; isolated vs combined; cervical dystonia commonest; DYT1 (TOR1A) AD
     partial penetrance, childhood foot inversion while walking, spreads cephalad, cognition preserved; adult-onset usually face/arm;
     dopa-responsive (Segawa; GCH1 AD / TH AR) childhood, one leg, tiptoe, diurnal worse later in day, dramatic response to low-dose
     levodopa; focal onset after 20–30 years, task-specific (writer's cramp, musician's, yips), pain uncommon except cervical;
     spasmodic dysphonia; caput vs collis; Meige = blepharospasm + oromandibular, distinguish tardive dyskinesia; diagnosis clinical;
     generalised — trihexyphenidyl/benztropine titrated, baclofen, clonazepam adjunct; GPi DBS for severe/refractory; focal/segmental
     — botulinum toxin A/B every 3–4 months (not sooner — antibodies).
   - Termsarasab P, Thammongkolchai T, Frucht SJ. Medical treatment of dystonia. J Clin Mov Disord 2016;3:19 (PMC5168853): four drug
     classes (anticholinergics, baclofen, benzodiazepines, dopaminergic); "start low and go slow"; trihexyphenidyl most used, benefit
     61% children / 38% adults in Fahn open study (mean 41 / 24 mg), effect may need 2–4 weeks at stable dose, practice rarely
     > 30–40 mg/day; central side effects sedation, confusion, memory, psychosis, chorea; baclofen less effective than
     anticholinergics but useful in childhood dystonia with spasticity (CP); clonazepam 2nd/3rd line; observed levodopa trial (up to
     300–400 mg/day adults, 4–5 mg/kg/day children, ≥ 1 month) in ALL children with dystonia and adults where DRD not excluded;
     paroxysmal kinesigenic dyskinesia responds to low-dose carbamazepine (50–400 mg/day); refractory → GPi DBS early. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "dystonia",
title: "Dystonia (cervical, focal and generalised)",
subtitle: "Twisting postures, a pulling neck or a cramping writing hand — classify by age and body spread, look for drugs and Wilson disease, and give every child a levodopa trial",
age: "Children (generalised, dopa-responsive) and adults (focal)", specs: ["neuro", "medicine", "paeds", "rehab"],
keywords: ["dystonia", "cervical dystonia", "spasmodic torticollis", "torticollis adult", "writer's cramp", "task-specific dystonia", "musician's dystonia", "blepharospasm", "Meige syndrome", "oromandibular dystonia", "generalised dystonia", "DYT1", "TOR1A", "dopa-responsive dystonia", "Segawa", "acute dystonic reaction", "metoclopramide dystonia", "trihexyphenidyl", "botulinum toxin dystonia", "deep brain stimulation"],
related: ["laryngeal-dystonia", "hemifacial-spasm", "tremor-adult", "parkinsons-adult", "wilson-haemochromatosis", "cerebral-palsy", "plagiocephaly-torticollis", "neckpain-adult"],
updated: "7 Dec 2026", review: "Dec 2027", evidenceTo: "Mar 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Commonest</h4><p>Cervical dystonia; focal dystonias start after 20–30 years ${r(1)}.</p></div>
<div><h4>Don't miss</h4><p>Drug-induced (antipsychotic, metoclopramide); Wilson disease; dopa-responsive dystonia ${r(1)} ${r(2)}.</p></div>
<div><h4>Focal</h4><p>Botulinum toxin every 3–4 months ${r(1)}.</p></div>
<div><h4>Generalised</h4><p>Levodopa trial first in children; then ${dr("trihexyphenidyl")} start low, go slow ${r(2)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Botulinum toxin and DBS need referral abroad ${LB.loc()}. ${dr("trihexyphenidyl")} and levodopa–carbidopa are the practical first drugs; every child with dystonia deserves a one-month levodopa trial ${r(2)}. Check copper/caeruloplasmin and slit-lamp in young patients for Wilson disease ${P("wilson-haemochromatosis", "Wilson")}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Axis", "Categories"], [
["Cause", "Inherited, idiopathic, acquired (brain lesion, drugs) " + r(1)],
["Distribution", "Focal, segmental, multifocal, generalised, hemidystonia " + r(1)],
["Time", "Static, progressive, paroxysmal, diurnal, task-specific " + r(1)],
["Isolated / combined", "With or without other movement disorders " + r(1)]
])}` },

{ id: "patho", title: "Pathophysiology", html: `<p>Abnormal basal ganglia–cerebellar–cortical circuits produce co-contraction of agonist and antagonist muscles ${LB.exp("PATHO")}. Botulinum toxin weakens the muscles but does not change the circuit ${r(1)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Baclofen vs anticholinergic", "Anticholinergic usually more effective; baclofen better with spasticity (CP) " + r(2)],
["Trihexyphenidyl dose", "Trials to 120 mg/day; practice rarely > 30–40 mg " + r(2)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Cervical: neck turning/tilting, often painful; caput vs collis types ${r(1)}.</li>
<li>Task-specific: writer's cramp, musician's dystonia, golfer's yips ${r(1)}.</li>
<li>Blepharospasm ± jaw (Meige) — vs tardive dyskinesia ${r(1)}.</li>
<li>DYT1: child, foot inverts when walking, spreads upward ${r(1)}.</li>
<li>Dopa-responsive: child walks on toes, worse in evening, better after sleep ${r(1)}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Essential tremor", "No posture; " + P("tremor-adult", "Tremor")],
["Parkinson disease", "Bradykinesia; off-period foot dystonia " + P("parkinsons-adult", "Parkinson")],
["Hemifacial spasm", "One side, clonic " + P("hemifacial-spasm", "HFS")],
["Infant torticollis", "Sternomastoid tumour " + P("plagiocephaly-torticollis", "Torticollis")],
["Tetanus", "Trismus, wound " + P("tetanus-adult", "Tetanus")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>Diagnosis is clinical ${r(1)}.</li>
<li>Young onset/combined: caeruloplasmin, copper, slit-lamp; MRI brain ${r(1)} ${LB.exp("WORKUP")}.</li>
<li>Genetic testing (TOR1A, GCH1) where available ${r(1)}.</li>
</ul>
` },

{ id: "staging", title: "Dystonia distribution and first-step guide", html: `<div class="calc" data-calc="dystclass"></div>` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Stop offending drug ${r(1)}; acute drug reaction — parenteral anticholinergic ${LB.exp("ADR")}.</li>
<li>Levodopa trial: up to 300–400 mg/day adults, 4–5 mg/kg/day children, ≥ 1 month ${r(2)}.</li>
<li>${dr("trihexyphenidyl")}: start low, increase slowly; benefit may take 2–4 weeks ${r(2)}.</li>
<li>Add ${dr("baclofen")} or clonazepam ${r(1)} ${r(2)}.</li>
<li>Botulinum toxin for focal/segmental ${r(1)}; GPi DBS for refractory generalised ${r(1)} ${r(2)}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use"], [
[dr("trihexyphenidyl"), "First-line oral " + r(2)],
[dr("baclofen"), "Adjunct; CP with spasticity " + r(2)],
[dr("carbamazepine"), "Paroxysmal kinesigenic dyskinesia " + r(2)],
["Levodopa–carbidopa", "Diagnostic/therapeutic trial " + r(2)]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Children:</b> tolerate higher anticholinergic doses; levodopa trial in all ${r(2)}.</li>
<li><b>Elderly:</b> anticholinergic confusion, memory loss ${r(2)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["8-year-old toe-walking, worse in evening", "Levodopa trial — dopa-responsive dystonia " + r(1) + " " + r(2)],
["Teen with neck spasm after metoclopramide", "Acute drug reaction " + r(1)],
["Writer's cramp only on writing", "Task-specific; toxin, adaptive aids " + r(1)]
])}
` },

{ id: "complications", title: "Complications", html: `<ul><li>Pain, cervical radiculopathy, contractures, disability ${LB.exp("COMP")}.</li><li>Toxin antibodies if injected &lt; 3 months apart ${r(1)}.</li></ul>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Review drug response monthly during titration ${r(2)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Dystonia", [F.s("Drug? Wilson?"), F.a, F.d("Child or DRD possible?"), F.a, F.b([["Yes", F.s("Levodopa trial")], ["No", F.s("Focal: toxin")]]), F.a, F.s("Trihexyphenidyl ± baclofen"), F.a, F.e("Refractory: DBS")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["No levodopa trial in a child", "Missed treatable DRD", "Trial in all " + r(2)],
["Labelling dystonia psychogenic", "Bizarre postures are typical", "Know patterns " + r(1)],
["Toxin repeated too soon", "Antibodies", "≥ 3 months " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Most common dystonia?", "Cervical dystonia.")}
${qa("Intern/MO", "Drugs causing dystonia?", "Antipsychotics, metoclopramide, prochlorperazine.")}
${qa("Registrar", "Generalised dystonia definition?", "Trunk plus 2 other body parts.")}
${qa("Specialist", "Diurnal childhood leg dystonia?", "Dopa-responsive dystonia (Segawa).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Dystonias. Rajput A, Noyes E. Mar 2026. <a href="https://www.merckmanuals.com/professional/neurologic-disorders/movement-and-cerebellar-disorders/dystonias" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Termsarasab P, Thammongkolchai T, Frucht SJ. Medical treatment of dystonia. J Clin Mov Disord 2016;3:19. <a href="https://europepmc.org/article/PMC/PMC5168853" target="_blank" rel="noopener">Europe PMC</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck dystonias", "<span class='pass'>Read</span>", "Mar 2026"],
["Termsarasab 2016", "<span class='pass'>Read</span>", "Drugs, levodopa trial"],
["Acute reaction drug, work-up, pathophysiology", "<span class='warn'>Open</span>", "Marked"]
])}` }
]
});
})();
