/* Hereditary spastic paraplegia (HSP) and the slowly progressive spastic paraparesis — pure vs complicated HSP (SPG4/SPAST, SPG11 …);
   exclude cord compression, cervical myelopathy, B12/copper deficiency, HTLV-1 myelopathy (HAM/TSP), MS, MND/PLS; spasticity drugs,
   botulinum toxin, intrathecal baclofen, physiotherapy, bladder care.
   NEW page (batch N-79, 7 Dec 2026, session f75a768b).
   Sources read directly 7 Dec 2026:
   - Merck Manual Professional — Hereditary Spastic Paraplegia (Rubin M; Mar 2025): > 80 genes; corticospinal tracts (± dorsal
     columns, spinocerebellar) degenerate; onset any age; progressive spastic leg weakness, gait difficulty, hyperreflexia, clonus,
     extensor plantars; urinary urgency early; sensation spared (subtle distal vibration loss); arms spared; no segmental level;
     complicated forms — ataxia, eye signs, extrapyramidal, optic atrophy, retinal degeneration, deafness, intellectual disability,
     dementia, epilepsy, neuropathy, dysmorphism; diagnosis by family history, exclusion of other causes, genetic testing ± counselling;
     baclofen or tizanidine; alternatives diazepam, clonazepam, dantrolene, botulinum toxin; oxybutynin for bladder; physiotherapy,
     exercise, splints, cane, crutches.
   - Merck Manual Professional — HTLV-1–associated myelopathy/tropical spastic paraparesis (Rubin M; Mar 2025): slowly progressive
     spastic paraparesis due to HTLV-1; spread by sex, IV drugs, blood, breastfeeding; endemic equatorial regions, southern Japan,
     South America; serum/CSF serology and PCR, spinal MRI.
   - Bellofatto M, De Michele G, Iovino A, Filla A, Santorelli FM. Management of hereditary spastic paraplegia: a systematic review of
     the literature. Front Neurol 2019;10:3 (PMC6349696): 85 loci/79 genes; pure and complex forms; treatment symptomatic only —
     reduce spasticity and urgency, improve strength/gait; physiotherapy, oral antispastics (baclofen, progabide, dalfampridine),
     botulinum toxin A, intrathecal baclofen pump; evidence mostly small uncontrolled studies; dalfampridine 10 mg twice daily open
     trials; BoNTA into calf muscles; L-dopa helped some SPG11 parkinsonism; SPG5 statins lowered oxysterols without clinical change;
     MTHFR-deficiency complicated HSP improved with betaine, folinic acid, B12. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "hereditary-spastic-paraplegia",
title: "Hereditary spastic paraplegia and slowly progressive spastic paraparesis",
subtitle: "Stiff, scissoring legs getting slowly worse over years with brisk reflexes and urgency but normal arms — rule out a treatable cord cause first (compression, B12, copper, HTLV-1), then think hereditary",
age: "Any age, from infancy to old age", specs: ["neuro", "rehab", "paeds"],
keywords: ["hereditary spastic paraplegia", "HSP", "familial spastic paraparesis", "Strümpell-Lorrain", "SPG4", "SPAST", "SPG11", "spastic paraparesis", "scissor gait", "progressive stiff legs", "tropical spastic paraparesis", "HTLV-1 myelopathy", "HAM/TSP", "primary lateral sclerosis", "intrathecal baclofen"],
related: ["cord-compression-adult", "transverse-myelitis", "cerebral-palsy", "mnd-adult", "ms-adult", "hereditary-ataxias", "charcot-marie-tooth"],
updated: "7 Dec 2026", review: "Dec 2027", evidenceTo: "Mar 2025",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Picture</h4><p>Slow spastic leg weakness, brisk reflexes, up-going toes, early urgency; arms and sensation spared ${r(1)}.</p></div>
<div><h4>First exclude</h4><p>Cord compression, cervical myelopathy, B12/copper, HTLV-1, MS ${r(1)} ${r(2)}.</p></div>
<div><h4>Treat</h4><p>${dr("baclofen")}, tizanidine, botulinum toxin, physiotherapy ${r(1)} ${r(3)}.</p></div>
<div><h4>Genes</h4><p>&gt; 80 genes; pure or complicated forms ${r(1)} ${r(3)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>MRI spine is the first step — refer to JDWNRH ${LB.loc()}. B12 deficiency is common in vegetarian diets and should be treated before labelling a hereditary cause ${LB.exp("B12")}. Genetic testing must go abroad ${LB.loc()}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Form", "Features"], [
["Pure HSP", "Spastic legs, bladder urgency, mild vibration loss " + r(1)],
["Complicated HSP", "Plus ataxia, optic atrophy, deafness, ID, dementia, epilepsy, neuropathy, parkinsonism " + r(1)]
])}` },

{ id: "patho", title: "Pathophysiology", html: `<p>Length-dependent degeneration of the longest corticospinal axons (to the legs), less so dorsal columns and spinocerebellar tracts ${r(1)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Drug evidence", "Mostly small uncontrolled studies " + r(3)],
["Dalfampridine", "Open trials only " + r(3)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Stiff gait, toe-walking, tripping, scissoring ${r(1)}.</li>
<li>Hyperreflexia, clonus, extensor plantars ${r(1)}.</li>
<li>Urinary urgency early ${r(1)}.</li>
<li>No sensory level ${r(1)}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Cord compression / cervical spondylosis", "Neck/arm symptoms, level " + P("cord-compression-adult", "Compression")],
["HTLV-1 myelopathy", "Risk factors, endemic area " + r(2)],
["B12 / copper deficiency", "Vibration loss, anaemia " + LB.exp("B12")],
["MS", "Relapses, MRI lesions " + P("ms-adult", "MS")],
["MND / PLS", "Arms/bulbar, fasciculations " + P("mnd-adult", "MND")],
["Spastic cerebral palsy", "Non-progressive since infancy " + P("cerebral-palsy", "CP")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>MRI whole spine and brain ${r(2)} ${LB.exp("MRI")}.</li>
<li>B12, copper, HIV, syphilis, HTLV-1 serology/PCR ${r(2)} ${LB.exp("LABS")}.</li>
<li>Genetic panel with counselling ${r(1)}.</li>
</ul>
` },

{ id: "staging", title: "Spastic paraparesis cause sorter", html: `<div class="calc" data-calc="spastsort"></div>` },

{ id: "manage", title: "Management", html: `
<ul>
<li>${dr("baclofen")} or tizanidine; alternatives ${dr("diazepam")}, clonazepam, dantrolene ${r(1)}.</li>
<li>Botulinum toxin for calf spasticity; intrathecal baclofen pump if severe ${r(3)}.</li>
<li>Physiotherapy, stretching, splints, cane/crutches ${r(1)} ${r(3)}.</li>
<li>Oxybutynin for bladder urgency ${r(1)}.</li>
<li>Specific: MTHFR-HSP — betaine, folinic acid, B12 ${r(3)}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use"], [
[dr("baclofen"), "Spasticity " + r(1)],
[dr("diazepam"), "Alternative " + r(1)],
["Botulinum toxin A", "Focal spasticity " + r(3)],
["Oxybutynin", "Urgency " + r(1)]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Children:</b> early-onset may look like diplegic CP — ask about progression and family ${r(1)} ${LB.exp("CP")}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Father and son with stiff legs since teens", "Pure HSP likely after MRI/B12 normal " + r(1)],
["Woman, slow paraparesis, transfusion history", "HTLV-1 serology " + r(2)],
["Spastic legs + numb hands + neck pain", "Cervical myelopathy — MRI " + LB.exp("CSM")]
])}
` },

{ id: "complications", title: "Complications", html: `<ul><li>Falls, contractures, urinary problems, pain ${r(1)} ${r(3)}.</li></ul>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Regular physiotherapy review; adjust antispastics ${r(3)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Progressive spastic legs", [F.s("MRI brain + spine"), F.a, F.d("Structural?"), F.a, F.b([["Yes", F.s("Treat lesion")], ["No", F.s("B12, copper, HTLV, HIV")]]), F.a, F.e("Family + genetics → HSP")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Labelling HSP without MRI", "Missed compression", "Image first " + r(1)],
["Over-treating spasticity", "Spasticity may help standing", "Titrate to function " + LB.exp("SPAS")],
["Ignoring bladder", "Urgency/incontinence", "Ask; oxybutynin " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Tract affected?", "Corticospinal.")}
${qa("Intern/MO", "Arms?", "Usually spared.")}
${qa("Registrar", "Infective mimic?", "HTLV-1 myelopathy.")}
${qa("Specialist", "Complicated HSP features?", "Ataxia, optic atrophy, deafness, ID, epilepsy, neuropathy.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Hereditary spastic paraplegia. Rubin M. Mar 2025. <a href="https://www.merckmanuals.com/professional/neurologic-disorders/spinal-cord-disorders/hereditary-spastic-paraplegia" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional. HTLV-1–associated myelopathy/tropical spastic paraparesis. Rubin M. Mar 2025. <a href="https://www.merckmanuals.com/professional/neurologic-disorders/spinal-cord-disorders/htlv-1-associated-myelopathy-tropical-spastic-paraparesis-ham-tsp" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Bellofatto M, De Michele G, Iovino A, Filla A, Santorelli FM. Management of hereditary spastic paraplegia: a systematic review of the literature. Front Neurol 2019;10:3. <a href="https://europepmc.org/article/PMC/PMC6349696" target="_blank" rel="noopener">Europe PMC</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck HSP + HAM/TSP", "<span class='pass'>Read</span>", "Mar 2025"],
["Bellofatto 2019", "<span class='pass'>Read</span>", "Treatment evidence"],
["B12, CP, CSM, lab panel", "<span class='warn'>Open</span>", "Marked"]
])}` }
]
});
})();
