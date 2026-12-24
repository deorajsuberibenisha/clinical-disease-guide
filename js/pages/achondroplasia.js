/* Achondroplasia. NEW disease (batch N-96, 9 Dec 2026). Related: growth-monitoring, hydrocephalus-child, noonan-syndrome, rickets-child.
   Sources read: Bhutan STG 2024 (no section). NEML 2025: vosoritide not found.
   MedlinePlus Genetics, Achondroplasia (read directly 9 Dec 2026: most common short-limbed dwarfism; problem converting cartilage to bone;
   average adult height 131 cm men, 124 cm women without treatment; average trunk, short arms and legs (esp. upper), limited elbow
   movement, large head with prominent forehead, trident hand; obesity and recurrent ear infections; normal intelligence; childhood —
   pronounced lordosis and bowed legs; some kyphosis and back pain; spinal stenosis with age; early childhood — foramen magnum stenosis
   → brainstem compression, sleep apnoea, hydrocephalus; 1 in 15,000–40,000 newborns; FGFR3 gain-of-function, two variants cause almost
   all; autosomal dominant; ~80% new variants in average-height parents).
   Thalange N et al. Consensus statement on the management of achondroplasia in the Middle East. Front Endocrinol 2026 (PMC13627016, open
   access: multisystem — foramen magnum stenosis, OSA, otitis media, spinal stenosis, obesity; suspect from clinical features at birth
   and radiology, confirm with FGFR3 testing; routine MRI craniocervical junction in early infancy and polysomnography in infancy where
   feasible (poor correlation of signs with severity; central apnoea common); growth every 3–6 months on achondroplasia-specific charts for
   height, weight, head circumference; ENT, neurosurgical decompression, orthopaedic correction of leg deformity, nutrition, physiotherapy;
   vosoritide (CNP analogue) improves growth velocity and proportionality; consider from birth or 4 months per regulatory approvals;
   hydration before injection to reduce transient hypotension; follow-up every 3 months age 0–2, 4–6 months age 3–5, 6 months > 5 years). */
registerPage({
id: "achondroplasia",
title: "Achondroplasia",
subtitle: "The commonest cause of short-limbed short stature. It comes from a change in one growth gene (FGFR3); most babies are born to parents of average height. Children have normal intelligence and can live full lives. The important dangers are in infancy — a narrow opening at the base of the skull can press on the brainstem and cause breathing pauses in sleep — so every baby needs careful early checks.",
age: "Birth onward; lifelong", specs: ["paeds", "endo", "ortho", "neo"],
keywords: ["achondroplasia", "dwarfism", "short limbed short stature", "FGFR3", "skeletal dysplasia", "foramen magnum stenosis", "vosoritide", "rhizomelic shortening", "trident hand"],
related: ["growth-monitoring","hydrocephalus-child","noonan-syndrome","rickets-child"],
updated: "9 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Short arms and legs with a normal-sized trunk, a large head with prominent forehead and trident hands = achondroplasia (MedlinePlus).${r(1)} Confirm with FGFR3 testing. In infancy, screen for foramen magnum stenosis with craniocervical MRI and a sleep study where feasible; track growth on achondroplasia-specific charts every 3–6 months (consensus 2026).${r(2)} Watch for ear infections, obesity, and spinal stenosis in adults.</p>
<div class="glance">
<div><h4>Gene</h4><p>FGFR3 (dominant).</p></div>
<div><h4>New mutation</h4><p>~80% of cases.</p></div>
<div><h4>Infant danger</h4><p>Foramen magnum stenosis.</p></div>
<div><h4>Common</h4><p>Ear infections, obesity.</p></div>
<div><h4>Adult</h4><p>Spinal stenosis.</p></div>
<div><h4>Mind</h4><p>Normal intelligence.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section; vosoritide is not on the NEML 2025. Plot growth on achondroplasia-specific charts, not standard charts (consensus 2026). The most important local action is recognising breathing pauses, floppiness or fast head growth in an affected infant and referring for MRI and a sleep study.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Feature", "Detail"], [
["Frequency", "1 in 15,000–40,000 newborns (MedlinePlus)"],
["Cause", "Overactive FGFR3 — cartilage-to-bone conversion impaired (MedlinePlus)"],
["Inheritance", "Autosomal dominant; ~80% new variants (MedlinePlus)"],
["Adult height", "Average 131 cm men, 124 cm women untreated (MedlinePlus)"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("FGFR3 overactive", [F.s("Slow growth-plate bone formation"), F.a, F.b([["Limbs", F.e("Short arms and legs")], ["Skull base", F.e("Small foramen magnum → apnoea, hydrocephalus")], ["Spine", F.e("Stenosis, kyphosis")]])])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `<p>The consensus advises routine infant MRI and polysomnography 'where available and feasible'; access varies. Vosoritide eligibility follows regional approvals (consensus 2026).</p>` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Source"], [
["Short limbs (especially upper arms and thighs), average trunk", "MedlinePlus"],
["Large head, prominent forehead", "MedlinePlus"],
["Trident hand; limited elbow movement", "MedlinePlus"],
["Lordosis and bowed legs in childhood", "MedlinePlus"],
["Recurrent ear infections; obesity", "MedlinePlus; consensus 2026"],
["Normal intelligence", "MedlinePlus"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Hypochondroplasia", "Similar, milder (MedlinePlus)"],
["Rickets", "Biochemistry — see rickets-child"],
["Other short stature", "Proportionate — see growth-monitoring, noonan-syndrome"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Why (consensus 2026)"], [
["Skeletal X-rays", "Characteristic findings, eg narrow lumbar interpedicular distance, metaphyseal flaring"],
["FGFR3 genetic test", "Confirms"],
["MRI craniocervical junction (infancy)", "Foramen magnum stenosis"],
["Polysomnography (infancy)", "Central and obstructive apnoea"],
["Hearing assessment", "Otitis media"]])}
` },

{ id: "staging", title: "Achondroplasia care helper", html: `
<p>Choose age and tick concerns; the tool lists checks and red flags (consensus 2026; MedlinePlus).</p>
<div class="calc" data-calc="achonplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Multidisciplinary follow-up; growth every 3–6 months on achondroplasia charts (consensus 2026).${r(2)}</li>
<li>Infancy: craniocervical MRI and sleep study; neurosurgical decompression when indicated (consensus 2026).</li>
<li>ENT care for ear infections; nutrition and weight advice; physiotherapy (consensus 2026).</li>
<li>Orthopaedic correction of leg deformity when indicated (consensus 2026).</li>
<li>Vosoritide, a C-type natriuretic peptide analogue, improves growth velocity and body proportions in eligible children (consensus 2026).</li>
<li>Genetic counselling — autosomal dominant (MedlinePlus).${r(1)}</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use", "Source"], [
["Vosoritide", "Eligible children, from birth or 4 months per approvals; hydrate before injection (transient hypotension)", "Consensus 2026 (dose not read)"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Infants", "Highest risk — foramen magnum stenosis (MedlinePlus)"],
["Adults", "Spinal stenosis, back pain (MedlinePlus)"],
["Affected parent", "50% chance per pregnancy (autosomal dominant — MedlinePlus)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Newborn with short limbs and large head, parents average height", "Skeletal X-ray, FGFR3 test; refer"],
["Infant with achondroplasia, snoring and breathing pauses", "Urgent MRI and sleep study"],
["Adult with achondroplasia, leg numbness on walking", "Spinal stenosis — spinal assessment"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Foramen magnum stenosis — brainstem compression, sleep apnoea", "MedlinePlus; consensus"],
["Hydrocephalus", "MedlinePlus"],
["Otitis media, hearing loss", "MedlinePlus; consensus"],
["Obesity", "MedlinePlus"],
["Kyphosis, spinal stenosis", "MedlinePlus"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Growth every 3–6 months; on vosoritide every 3 months age 0–2, 4–6 months age 3–5, 6 months over 5 (consensus 2026).</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Infant with achondroplasia", src: "images/achondroplasia-child.jpg", mod: "Clinical photograph", ctx: "Achondroplasia", loc: "Face", find: "Large head with a prominent forehead", interp: "Typical facial features of achondroplasia (MedlinePlus)", by: "Sydney S. Gellis and Murray Feingold (Wikimedia Commons)", page: "https://commons.wikimedia.org/wiki/File:Achondroplasia_1.jpg", lic: "Public domain" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Short-limbed newborn", [F.s("X-rays, FGFR3 test"), F.a, F.s("Infant: craniocervical MRI + sleep study"), F.a, F.d("Compression / apnoea?"), F.a, F.b([["Yes", F.e("Neurosurgery")], ["No", F.ok("Growth 3–6 monthly; ENT; weight")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Standard growth charts", "Misleading", "Achondroplasia charts (consensus)"],
["Assuming low intelligence", "Stigma", "Intelligence normal (MedlinePlus)"],
["Waiting for signs before MRI", "Signs correlate poorly", "Routine infant MRI (consensus)"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Gene and inheritance?", "FGFR3, autosomal dominant; ~80% new (MedlinePlus).")}
${qa("Intern/MO", "Key infant complication?", "Foramen magnum stenosis with apnoea (MedlinePlus).")}
${qa("Specialist", "Which drug targets FGFR3 signalling?", "Vosoritide (CNP analogue) (consensus 2026).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">MedlinePlus Genetics. Achondroplasia. <a href="https://medlineplus.gov/genetics/condition/achondroplasia/" target="_blank" rel="noopener">medlineplus.gov</a></li>
<li id="ref-2">Thalange N, et al. Consensus statement on the management of achondroplasia in the Middle East. Front Endocrinol 2026. <a href="https://europepmc.org/article/PMC/PMC13627016" target="_blank" rel="noopener">Europe PMC (open access)</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section; no vosoritide"],
["MedlinePlus + consensus 2026", "<span class='pass'>Read directly</span>", "Consensus funded by BioMarin (vosoritide maker)"],
["Vosoritide dose", "<span class='unv'>Not read</span>", ""],
["Calculator", "<span class='pass'>Tested</span>", "achonplan"]], "qc")}` }
]
});
