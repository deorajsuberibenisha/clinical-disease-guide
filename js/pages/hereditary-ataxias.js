/* Hereditary ataxias and cerebellar ataxia work-up — Friedreich ataxia (GAA repeat, FXN), spinocerebellar ataxias (SCA3/Machado-Joseph),
   ataxia-telangiectasia, vitamin E deficiency; acquired mimics (alcohol, drugs, thiamine, coeliac, hypothyroid, paraneoplastic,
   MS, stroke, tumours); FRDA cardiac/diabetes surveillance, rehabilitation, omaveloxolone.
   NEW page (batch N-78, 7 Dec 2026, session f75a768b).
   Sources read directly 7 Dec 2026:
   - Merck Manual Professional — Cerebellar Disorders (Rajput A, Noyes E; Full Review Mar 2026, updated Nov 2026): vestibulocerebellum,
     vermis (stance/gait), hemispheres (limb); signs — wide-based gait, decomposition, dysarthria, dysdiadochokinesia, dysmetria,
     hypotonia, nystagmus, scanning speech, intention tremor; commonest cause alcoholic degeneration; malformations (Dandy-Walker)
     non-progressive; AR — Friedreich (commonest), ataxia-telangiectasia, abetalipoproteinaemia, isolated vitamin E deficiency,
     cerebrotendinous xanthomatosis; FRDA GAA repeat FXN chr 9 (normal 5–38, disease 70 to > 1000), frataxin, mitochondrial iron;
     onset 5–15 y gait, then arm ataxia, dysarthria, leg paresis, upgoing plantars, lost reflexes/vibration/position (reflexes may
     persist if onset > 25), clubfoot, scoliosis, cardiomyopathy, wheelchair by late 20s, death by middle age (arrhythmia/heart
     failure); omaveloxolone delays progression 1.5–2 years; SCAs AD, ≥ 48 loci, ~10 repeat expansions (CAG); SCA3 commonest
     worldwide — ataxia, parkinsonism, dystonia, ophthalmoplegia, bulging eyes; acquired — MSA, MS, stroke, TBI, alcohol, thiamine,
     coeliac, heatstroke, hypothyroid, vitamin E, CO, heavy metals, lithium, phenytoin, solvents, sedatives; paraneoplastic (breast,
     ovary, SCLC; anti-Yo/PCA-1) may precede cancer; children — medulloblastoma/astrocytoma, post-viral; MRI, family history, genetics;
     riluzole probably helps short term; amantadine evidence insufficient; treat reversible causes; supportive rehab and devices.
   - Corben LA, Collins V, Milne S, Farmer J, Musheno A, Lynch D, et al. Clinical management guidelines for Friedreich ataxia: best
     practice in rare diseases. Orphanet J Rare Dis 2022;17(1):415 (PMC9652828): neurologic and non-neurologic features (scoliosis,
     foot deformity, cardiomyopathy, diabetes, mental health, vision/hearing); mean onset ~10 y (2 to > 40); onset < 15 y lose walking
     ~11.5 y after onset; historical mean death 36 y but longer with care; ECG + echo at diagnosis then at least annually; Holter/loop
     if palpitations; rhythm control for atrial arrhythmias; advanced HF therapies; diabetes screening HbA1c + fasting glucose at least
     annually; insulin alone first in children; rehab ≥ 3 days/week, endurance training; gait aids; orthotics (AFOs); scoliosis —
     conservative preferred, cardiac stratification before surgery; low-vision referral if < 20/200; pregnancy with reduced EF —
     counsel on risk; neuraxial anaesthesia generally safe; falls in ED — check arrhythmia, hypotension, diabetes. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "hereditary-ataxias",
title: "Hereditary ataxias (Friedreich, spinocerebellar) and the ataxic patient",
subtitle: "A clumsy, wide-based walk with slurred speech — first exclude alcohol, drugs, vitamin deficiency, thyroid and a posterior fossa lesion; then think Friedreich ataxia in a teenager and check the heart",
age: "Children (Friedreich onset ~10 y) and adults (SCAs)", specs: ["neuro", "paeds", "rehab", "cardio"],
keywords: ["ataxia", "cerebellar ataxia", "hereditary ataxia", "Friedreich ataxia", "FRDA", "frataxin", "GAA repeat", "spinocerebellar ataxia", "SCA", "SCA3", "Machado-Joseph", "ataxia telangiectasia", "vitamin E deficiency ataxia", "alcoholic cerebellar degeneration", "paraneoplastic cerebellar", "anti-Yo", "unsteady gait", "dysarthria", "omaveloxolone", "riluzole ataxia"],
related: ["alcohol-adult", "coeliac-malabsorption", "vertigo-adult", "ms-adult", "cardiomyopathy-adult", "scoliosis", "charcot-marie-tooth", "stroke-adult"],
updated: "7 Dec 2026", review: "Dec 2027", evidenceTo: "Nov 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Commonest cause</h4><p>Alcoholic cerebellar degeneration ${r(1)} ${P("alcohol-adult", "Alcohol")}.</p></div>
<div><h4>Reversible</h4><p>Thiamine, vitamin E, hypothyroid, coeliac, drugs (phenytoin, lithium) ${r(1)}.</p></div>
<div><h4>Friedreich</h4><p>Teen ataxia + lost reflexes + up-going toes + cardiomyopathy ${r(1)}.</p></div>
<div><h4>FRDA care</h4><p>ECG + echo and HbA1c at least yearly ${r(2)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Give thiamine first to any adult with new ataxia and alcohol use ${LB.exp("THIAMINE")}. MRI at JDWNRH; genetic tests abroad ${LB.loc()}. Phenytoin toxicity is a common, reversible cause — check the level ${r(1)} ${LB.loc()}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Group", "Examples"], [
["Autosomal recessive", "Friedreich (commonest), ataxia-telangiectasia, vitamin E deficiency, abetalipoproteinaemia " + r(1)],
["Autosomal dominant", "SCAs (≥ 48 loci); SCA3 commonest " + r(1)],
["Acquired", "Alcohol, drugs, thiamine, coeliac, hypothyroid, MS, stroke, tumour, paraneoplastic, MSA " + r(1)]
])}` },

{ id: "patho", title: "Pathophysiology", html: `<p>FRDA: GAA expansion (70 to &gt; 1000 vs 5–38 normal) reduces frataxin → mitochondrial iron overload in dorsal root ganglia, spinal tracts, cerebellum, heart and pancreas ${r(1)}. Many SCAs are CAG (polyglutamine) expansions ${r(1)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Drug therapy", "Omaveloxolone (FRDA) delays 1.5–2 y; riluzole probably short-term help; amantadine insufficient " + r(1)],
["Scoliosis surgery in FRDA", "Conservative preferred; cardiac stratification if surgery " + r(2)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Wide-based gait, dysmetria, dysdiadochokinesia, nystagmus, scanning speech, intention tremor ${r(1)}.</li>
<li>FRDA: onset ~10 y; areflexia, lost vibration/position, extensor plantars, scoliosis, pes cavus, cardiomyopathy, diabetes, hearing/vision loss ${r(1)} ${r(2)}.</li>
<li>SCA3: ataxia + parkinsonism, dystonia, ophthalmoplegia ${r(1)}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Clue", "Think of"], [
["Sudden onset, vomiting, headache", "Cerebellar stroke/haemorrhage " + P("stroke-adult", "Stroke")],
["Child, after chickenpox/viral illness", "Post-viral cerebellitis " + r(1)],
["Child, morning vomiting", "Posterior fossa tumour " + r(1)],
["Woman, weeks–months, weight loss", "Paraneoplastic (anti-Yo) " + r(1)],
["Relapses, young adult", "MS " + P("ms-adult", "MS")],
["Vertigo with ataxia", P("vertigo-adult", "Vertigo")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>MRI brain ${r(1)}.</li>
<li>Drug levels (phenytoin, lithium), TSH, B12, vitamin E, coeliac serology ${r(1)} ${LB.exp("LABS")}.</li>
<li>Genetic testing if family history (FXN GAA, SCA panel) ${r(1)}.</li>
<li>FRDA: ECG, echo, HbA1c ${r(2)}.</li>
</ul>
` },

{ id: "staging", title: "Ataxia cause sorter", html: `<div class="calc" data-calc="ataxsort"></div>` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Treat reversible causes: stop alcohol/toxic drugs, thiamine, vitamin E, thyroxine, gluten-free diet ${r(1)}.</li>
<li>Rehab ≥ 3 days/week, balance + endurance training; gait aids, AFOs ${r(2)}.</li>
<li>FRDA: cardiology (rhythm control, heart failure care), diabetes care (insulin first in children) ${r(2)}.</li>
<li>Omaveloxolone for FRDA where available; riluzole ${r(1)}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Note"], [
["Thiamine", "Alcohol-related " + LB.exp("THIAMINE")],
["Omaveloxolone", "FRDA " + r(1)],
["Riluzole", "Short-term ataxia benefit " + r(1)],
["Phenytoin / lithium", "Can cause ataxia — check levels " + r(1)]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Pregnancy (FRDA):</b> counsel if low ejection fraction; neuraxial anaesthesia generally safe ${r(2)}.</li>
<li><b>Children:</b> walking lost ~11.5 years after onset if onset &lt; 15 y ${r(2)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Teen with scoliosis, clumsy, absent ankle jerks", "FRDA — ECG/echo " + r(1) + " " + r(2)],
["FRDA patient falls in ED", "Check arrhythmia, hypotension, glucose " + r(2)],
["Epileptic on phenytoin, new ataxia", "Toxicity — level " + r(1)]
])}
` },

{ id: "complications", title: "Complications", html: `<ul><li>Falls, cardiomyopathy/arrhythmia (FRDA death), diabetes, dysphagia, scoliosis ${r(1)} ${r(2)}.</li></ul>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>FRDA: yearly ECG, echo, HbA1c, mobility review ${r(2)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Ataxia", [F.s("Tempo? acute = stroke/toxin"), F.a, F.s("Alcohol, drugs, thiamine, TSH, E"), F.a, F.d("MRI lesion?"), F.a, F.b([["Yes", F.s("Treat lesion")], ["No", F.s("Family → genetics")]]), F.a, F.e("Rehab + FRDA heart checks")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Calling sudden ataxia 'gastritis' (vomiting)", "Missed cerebellar stroke", "Test gait " + LB.exp("GAIT")],
["Not checking heart in FRDA", "Sudden death", "Yearly ECG/echo " + r(2)],
["Missing drug cause", "Reversible", "Drug history " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Commonest cerebellar disorder cause?", "Alcohol.")}
${qa("Intern/MO", "Friedreich repeat?", "GAA in FXN.")}
${qa("Registrar", "Antibody in paraneoplastic cerebellar degeneration?", "Anti-Yo (PCA-1).")}
${qa("Specialist", "FRDA cardiac screening?", "ECG + echo at diagnosis and at least yearly.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Cerebellar disorders. Rajput A, Noyes E. Mar 2026, updated Nov 2026. <a href="https://www.merckmanuals.com/professional/neurologic-disorders/movement-and-cerebellar-disorders/cerebellar-disorders" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Corben LA, Collins V, Milne S, Farmer J, Musheno A, Lynch D, et al. Clinical management guidelines for Friedreich ataxia: best practice in rare diseases. Orphanet J Rare Dis 2022;17(1):415. <a href="https://europepmc.org/article/PMC/PMC9652828" target="_blank" rel="noopener">Europe PMC</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck cerebellar disorders", "<span class='pass'>Read</span>", "Nov 2026"],
["FRDA guideline 2022", "<span class='pass'>Read</span>", "Cardiac, diabetes, rehab"],
["Thiamine dosing, lab panel", "<span class='warn'>Open</span>", "Marked"]
])}` }
]
});
})();
