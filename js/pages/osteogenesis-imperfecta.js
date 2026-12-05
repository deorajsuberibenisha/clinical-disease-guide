/* Osteogenesis imperfecta (brittle bone disease) — children and adults.
   NEW page (batch N-44, 5 Dec 2026, session f75a768b).
   Sources read directly 5 Dec 2026: Merck Manual Professional — Osteogenesis Imperfecta (Meidan, Oct 2025, updated Jul 2026: hereditary
   collagen disorder — bone fragility and deformity ± sensorineural hearing loss, blue sclerae, dentinogenesis imperfecta, joint
   hypermobility; 5 clinical types — I non-deforming with blue sclerae (mildest; may be only blue sclerae + hypermobility pain; childhood
   fractures possible), II perinatal lethal (multiple congenital fractures, short limbs, soft 'bag of bones' skull, intracranial bleed at
   delivery, early death), III progressively deforming (most severe non-lethal; short stature, spinal curvature, recurrent fractures,
   macrocephaly, triangular face, chest deformity, variable sclerae), IV moderate (variable, deforming, fractures before adolescence, normal
   sclerae, moderately short), V (interosseous membrane calcification, hypertrophic callus, radial head dislocation, blue-grey sclerae);
   usually AD, recessive forms of II–IV; > 85% COL1A1/COL1A2; hearing loss in up to 70%; cardiopulmonary disease (valve disease, heart
   failure, restrictive lung disease) in II and III; diagnosis clinical, no standard criteria; type I procollagen analysis from skin
   fibroblasts and/or gene sequencing; prenatal ultrasound, CVS or amniocentesis; treatment — bisphosphonates (pamidronate 0.5–3 mg/kg IV
   daily × 3 days every 4–6 months; zoledronic acid 0.0125–0.025 mg/kg IV every 3–6 months; alendronate 1 mg/kg (max 20 mg) orally daily)
   to raise bone density and reduce pain, fractures and scoliosis; growth hormone with bisphosphonate in some; denosumab in some;
   teriparatide 24 months SC, not for children; romosozumab and fresolimumab in trials; vitamin D if deficient; intramedullary rodding;
   physiotherapy and occupational therapy; cochlear implant in selected hearing loss).
   MedlinePlus Genetics — Osteogenesis imperfecta (NIH, accessed 5 Dec 2026: ≥ 19 types; 1 in 10 000–20 000 worldwide; COL1A1/COL1A2 ~90%;
   type I — reduced amount of normal collagen; II–IV — abnormal collagen structure; type I fractures in childhood/adolescence from minor
   trauma such as falling while learning to walk, fewer in adulthood, blue/grey sclerae, about half hearing loss in adulthood, near-normal
   height; severe types — fractures at birth, short stature, scoliosis, contractures, hearing loss, respiratory problems, dentinogenesis
   imperfecta, reduced mobility; type II small fragile rib cage, underdeveloped lungs; types I and IV often inherited from a parent; II and III
   usually new mutations; VI–XVIII recessive; XIX X-linked).
   Merck — Overview of Child Maltreatment (Nov 2025, updated May 2026: skeletal survey for children < 24 months with possible physical
   abuse; fractures highly suggestive of abuse — classic metaphyseal lesions, posterior and first rib fractures, multiple/depressed skull
   fractures from minor trauma, scapular, sternal and spinous process fractures; no fracture is pathognomonic; physical disorders causing
   multiple fractures include osteogenesis imperfecta, rickets and congenital syphilis; Menkes).
   Bhutan STG 2024: no OI section (grep 5 Dec 2026). NEML 2025: alendronate 70 mg tablet; calcium/vitamin D; no pamidronate or zoledronic
   acid listed. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "osteogenesis-imperfecta",
title: "Osteogenesis Imperfecta (Brittle Bone Disease)",
subtitle: "A child with repeated fractures from little trauma, blue-grey sclerae, early hearing loss or fragile teeth — recognise OI, protect the family from a wrong abuse label (and the child from a missed one), and treat with bisphosphonates and orthopaedic care",
age: "Child + adult", specs: ["paeds", "ortho", "endo", "rehab", "ent"],
keywords: ["osteogenesis imperfecta", "OI", "brittle bone disease", "blue sclerae", "grey sclerae", "dentinogenesis imperfecta", "recurrent fractures child", "multiple fractures infant", "COL1A1", "COL1A2", "type I collagen", "bisphosphonate child", "pamidronate", "zoledronic acid", "intramedullary rod", "Sillence types", "fractures vs child abuse", "skeletal survey", "hearing loss young adult fractures", "bag of bones skull"],
related: ["child-abuse", "rickets-child", "hearing-loss", "scoliosis", "osteoporosis-adult", "fracture-adult", "bonejoint-child", "leg-pain-child", "birth-injury", "supracondylar-child", "devdelay-child", "fracture-rehab"],
updated: "5 Dec 2026", review: "Dec 2027", evidenceTo: "Jul 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Suspect</h4><p>Fractures from minor trauma (often as the child learns to walk), blue or grey sclerae, joint hypermobility, hearing loss, discoloured fragile teeth, bowing or short stature; family history ${r(1)} ${r(2)}.</p></div>
<div><h4>Confirm</h4><p>Clinical (no standard criteria); <i>COL1A1/COL1A2</i> sequencing or procollagen studies on skin fibroblasts ${r(1)}.</p></div>
<div><h4>Treat</h4><p>Bisphosphonates (pamidronate, zoledronic acid, oral alendronate 1 mg/kg max 20 mg) to raise bone density and cut pain and fractures; rodding; physiotherapy; hearing care ${r(1)}.</p></div>
<div><h4>Safeguard</h4><p>OI is a cause of multiple fractures — but so is abuse. Children &lt; 24 months with possible abuse need a skeletal survey; metaphyseal and posterior rib fractures point to abuse ${r(3)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section on OI ${r(4)}. NEML 2025 lists alendronate 70 mg (an adult weekly strength) and calcium/vitamin D; pamidronate and zoledronic acid are not listed ${r(5)} ${LB.loc()}. Genetic testing needs an overseas laboratory; involve paediatric orthopaedics and the child-protection pathway together when fractures are unexplained ${LB.exp("BHUTAN OI REFERRAL / CHILD PROTECTION PATHWAY")}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Type", "Features"], [
["I — non-deforming, blue sclerae", "Mildest; fractures in childhood and adolescence, fewer as adults; near-normal height; hearing loss in about half by adulthood " + r(1) + " " + r(2)],
["II — perinatal lethal", "Multiple fractures before birth, short limbs, soft skull, small chest, underdeveloped lungs; death around birth " + r(1) + " " + r(2)],
["III — progressively deforming", "Most severe surviving type: short stature, scoliosis, recurrent fractures, triangular face, chest deformity " + r(1)],
["IV — moderate", "Variable, deforming; fractures before adolescence; sclerae usually normal " + r(1)],
["V", "Calcified interosseous membranes, hypertrophic callus, radial head dislocation; blue-grey sclerae " + r(1)]
])}
<p>OI affects about 1 in 10 000–20 000 people worldwide; at least 19 genetic types are now recognised ${r(2)}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `<p>About 90% of cases are due to variants in <i>COL1A1</i> or <i>COL1A2</i>, the genes for type I collagen — the main protein of bone, skin, sclera, ligaments and dentine. In type I the collagen is normal but too little is made; in types II–IV it is structurally abnormal, causing more severe disease. Rarer recessive or X-linked types involve genes that process collagen or control bone-forming cells ${r(2)}.</p>
<p>Inheritance: <i>COL1A1/2</i> forms are autosomal dominant. Types I and IV are often inherited from a parent; severe types II and III are usually new mutations; types VI–XVIII are recessive ${r(2)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Which bisphosphonate", "IV pamidronate, IV zoledronic acid or oral alendronate are all used — choice by severity and access " + r(1)],
["Growth hormone", "With bisphosphonate may improve growth and density in some " + r(1)],
["Denosumab", "Benefit in some patients " + r(1) + " " + LB.exp("DENOSUMAB REBOUND RISK IN CHILDREN")],
["Teriparatide", "Adults only (24 months) " + r(1)],
["Classification", "Clinical types I–V vs genetic types up to XIX " + r(1) + " " + r(2)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li><b>Bone:</b> fractures from minor or no trauma; bowing, short stature, scoliosis, chest deformity in severe types ${r(1)} ${r(2)}.</li>
<li><b>Sclerae:</b> blue or grey in types I, II, V; variable in III; usually normal in IV ${r(1)}.</li>
<li><b>Hearing loss</b> in up to 70% — any type ${r(1)}.</li>
<li><b>Teeth:</b> dentinogenesis imperfecta ${r(1)}.</li>
<li><b>Joints:</b> hypermobility and pain; contractures in severe forms ${r(1)} ${r(2)}.</li>
<li><b>Heart and lungs:</b> valve disease, heart failure, restrictive lung disease in types II and III ${r(1)}.</li>
<li><b>Newborn (type II):</b> short limbs, multiple fractures, soft skull ('bag of bones'); birth trauma can cause intracranial bleeding ${r(1)}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Physical abuse", "Classic metaphyseal lesions, posterior/first rib, scapular, sternal, spinous process fractures; bruises; story does not fit " + r(3) + " " + P("child-abuse", "Child abuse")],
["Rickets", "Metaphyseal and biochemical changes of rickets " + r(3) + " " + LB.exp("RICKETS VS OI FEATURES") + " " + P("rickets-child", "Rickets")],
["Congenital syphilis", "Maternal and infant serology " + r(3) + " " + LB.exp("CONGENITAL SYPHILIS BONE SIGNS")],
["Menkes disease", "Inherited copper deficiency with osteoporosis " + r(3)],
["Accidental toddler fractures", "Clavicle, tibial (toddler's) and distal radius fractures are typical of play falls " + r(3)]
])}
<p>No single fracture proves abuse ${r(3)}. Blue sclerae, hearing loss, dental changes and family history support OI; but a child can have OI and also be abused ${LB.exp("OI AND ABUSE COEXISTING")}.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>Detailed family history; examine sclerae, teeth, joints, spine, hearing ${r(1)}.</li>
<li>X-rays of fractures; <b>skeletal survey</b> in any child &lt; 24 months with possible abuse ${r(3)}.</li>
<li>Genetic sequencing of <i>COL1A1</i>, <i>COL1A2</i> and other genes, and/or type I procollagen analysis of cultured skin fibroblasts ${r(1)}.</li>
<li>Calcium, phosphate, ALP, vitamin D to exclude rickets and treat deficiency ${r(1)} ${LB.exp("OI BASELINE BONE BLOODS")}.</li>
<li>Audiology; echocardiogram and lung function in severe types ${r(1)} ${LB.exp("OI CARDIOPULMONARY SCREENING")}.</li>
<li>Prenatal: detailed ultrasound; CVS or amniocentesis if the family variant is known ${r(1)}.</li>
</ul>
` },

{ id: "staging", title: "OI bisphosphonate and fracture-assessment helper", html: `<div class="calc" data-calc="oidose"></div>` },

{ id: "manage", title: "Management", html: `
<h4>Medicines</h4>
<ul>
<li><b>Bisphosphonates</b> increase bone density and reduce bone pain, fractures and scoliosis ${r(1)}:
<ul>
<li>Pamidronate 0.5–3 mg/kg IV once daily for 3 days, repeated every 4–6 months.</li>
<li>Zoledronic acid 0.0125–0.025 mg/kg IV every 3–6 months.</li>
<li>${dr("alendronate")} 1 mg/kg (maximum 20 mg) orally once daily.</li>
</ul></li>
<li>Growth hormone plus bisphosphonate in some patients ${r(1)}.</li>
<li>Denosumab in some; teriparatide for adults only ${r(1)}.</li>
<li>Vitamin D if deficient ${r(1)} ${dr("cholecalciferol")}.</li>
</ul>
<h4>Orthopaedics and rehabilitation</h4>
<ul>
<li>Intramedullary rods in long bones to stabilise growth and prevent fractures ${r(1)}.</li>
<li>Physiotherapy and occupational therapy focused on maintaining muscle strength and function ${r(1)} ${P("fracture-rehab", "Rehabilitation")}.</li>
<li>Safe handling advice for parents of infants ${LB.exp("SAFE HANDLING OI INFANT")}.</li>
</ul>
<h4>Hearing and teeth</h4>
<ul>
<li>Audiology; cochlear implant for selected hearing loss ${r(1)} ${P("hearing-loss", "Hearing loss")}.</li>
<li>Dental care for dentinogenesis imperfecta ${LB.exp("OI DENTAL CARE")}.</li>
</ul>
<h4>Family</h4>
<ul><li>Genetic counselling — dominant forms: 50% risk to children of an affected parent; recessive forms: parents are carriers ${r(2)}.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Dose / use"], [
["Pamidronate", "0.5–3 mg/kg IV daily × 3 days every 4–6 months " + r(1)],
["Zoledronic acid", "0.0125–0.025 mg/kg IV every 3–6 months " + r(1)],
[dr("alendronate"), "1 mg/kg (max 20 mg) orally daily " + r(1)],
["Growth hormone", "Selected patients, with bisphosphonate " + r(1)],
["Denosumab", "Selected patients " + r(1)],
["Teriparatide", "Adults only, 24 months " + r(1)],
[dr("cholecalciferol") + " / " + dr("calcium_vitd"), "If vitamin D deficient " + r(1)]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Fetus:</b> severe types visible on detailed ultrasound; known family variant can be tested by CVS or amniocentesis ${r(1)}.</li>
<li><b>Newborns with type II:</b> breathing failure from small chest and lungs; palliative planning ${r(2)} ${LB.exp("OI TYPE II PALLIATIVE PLAN")}.</li>
<li><b>Toddlers:</b> fractures often start when learning to walk ${r(2)}.</li>
<li><b>Adults:</b> fewer fractures; hearing loss emerges; teriparatide option ${r(1)} ${r(2)} ${P("osteoporosis-adult", "Osteoporosis")}.</li>
<li><b>Pregnancy and delivery:</b> fracture and birth-injury risk for mother and baby ${LB.exp("OI PREGNANCY AND DELIVERY")}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Infant with femur fracture, story of rolling off a bed, blue sclerae, parent had fractures", "Still do skeletal survey; OI likely — genetic testing; child protection review jointly " + r(1) + " " + r(3)],
["Infant with posterior rib fractures and normal sclerae", "Highly suggestive of abuse " + r(3)],
["Teenager with type I OI and new hearing loss", "Audiology; consider cochlear implant if severe " + r(1)],
["Child with OI, 3 fractures this year, scoliosis starting", "Start/optimise bisphosphonate; orthopaedics " + r(1)]
])}
` },

{ id: "complications", title: "Complications and prognosis", html: `<ul>
<li>Recurrent fractures, deformity, short stature, scoliosis, reduced mobility (walker/wheelchair in some) ${r(2)}.</li>
<li>Hearing loss; restrictive lung disease and heart valve disease in severe types ${r(1)}.</li>
<li>Type II lethal around birth; type III most severe surviving form; types I and V can lead fairly normal lives ${r(1)}.</li>
</ul>` },

{ id: "followup", title: "Follow-up", html: `<ul>
<li>Fracture count, growth, spine, mobility, pain each visit ${r(1)} ${LB.exp("OI REVIEW INTERVAL")}.</li>
<li>Bisphosphonate cycles per regimen (every 3–6 months IV) ${r(1)}.</li>
<li>Regular hearing tests; dental review ${r(1)} ${LB.exp("OI AUDIOLOGY INTERVAL")}.</li>
</ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Child with fracture(s) from minor trauma", [F.s("History, family history, sclerae, teeth, hearing, bruises"), F.a, F.d("< 24 months or abuse concern?"), F.a, F.b([["Yes", F.s("Skeletal survey + child-protection assessment")], ["No", F.s("Bone bloods; genetic testing if OI features")]]), F.a, F.s("OI confirmed → bisphosphonate, orthopaedics, physio, audiology, genetic counselling"), F.a, F.e("Audiology · genetic counselling · fracture review")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Labelling every infant fracture as abuse", "Family harmed; OI untreated", "Sclerae, teeth, hearing, family history, genetics " + r(1)],
["Accepting 'brittle bones' without a work-up", "Abused child returned home", "Skeletal survey < 24 months " + r(3)],
["Using adult alendronate 70 mg weekly dosing in a child", "Wrong dose", "1 mg/kg daily, max 20 mg " + r(1)],
["Forgetting hearing", "Up to 70% lose hearing", "Audiology " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Two genes causing most OI?", "COL1A1 and COL1A2 (type I collagen).")}
${qa("Intern/MO", "Mildest type and its eye sign?", "Type I — blue sclerae.")}
${qa("Registrar", "Pamidronate regimen in OI?", "0.5–3 mg/kg IV daily × 3 days every 4–6 months.")}
${qa("Registrar", "Fractures that strongly suggest abuse?", "Classic metaphyseal lesions, posterior/first rib, scapular, sternal, spinous process, multiple skull fractures from minor trauma.")}
${qa("Specialist", "Type V hallmarks?", "Interosseous membrane calcification, hypertrophic callus, radial head dislocation.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Osteogenesis Imperfecta. Oct 2025, updated Jul 2026. <a href="https://www.merckmanuals.com/professional/pediatrics/connective-tissue-disorders-in-children/osteogenesis-imperfecta" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">MedlinePlus Genetics (US National Library of Medicine). Osteogenesis imperfecta. Accessed 5 Dec 2026. <a href="https://medlineplus.gov/genetics/condition/osteogenesis-imperfecta/" target="_blank" rel="noopener">medlineplus.gov</a></li>
<li id="ref-3">Merck Manual Professional. Overview of Child Maltreatment. Nov 2025, updated May 2026. <a href="https://www.merckmanuals.com/professional/pediatrics/child-maltreatment/overview-of-child-maltreatment" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-4">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 — no OI section.</li>
<li id="ref-5">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck OI", "<span class='pass'>Read</span>", "Jul 2026 update"],
["MedlinePlus Genetics OI", "<span class='pass'>Read</span>", "Types, genetics, frequency"],
["Merck child maltreatment", "<span class='pass'>Read</span>", "Fracture patterns, skeletal survey"],
["Bhutan STG / NEML", "<span class='pass'>Read</span>", "No section; alendronate 70 mg listed"],
["Review intervals, dental and pregnancy care", "<span class='warn'>Open</span>", "Marked for expert review"]
])}` }
]
});
})();
