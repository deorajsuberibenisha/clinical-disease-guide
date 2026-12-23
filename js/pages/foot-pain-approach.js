/* Approach to foot pain in adults — NEW (batch N-284, 22 Dec 2026). Related: plantar-fasciitis, metatarsalgia, morton-neuroma, hallux-valgus, achilles-tendon-rupture, diabeticfoot-adult, gout-adult, stress-fractures, tarsal-tunnel-syndrome, flat-feet. Sources: no search run for this topic this batch — content recalled from NICE CKS Plantar fasciitis, Morton's neuroma, Achilles tendinopathy; IWGDF guidelines (Charcot foot, diabetic foot 2023); Ottawa ankle and foot rules (Stiell 1992/1994); Am Fam Physician reviews of foot pain (Hansen 2018; Tu 2018), marked. Calculator: footpaincalc. */
registerPage({
id: "foot-pain-approach",
title: "Approach to foot pain in adults",
subtitle: "A common presentation, usefully organised by location, after excluding urgent causes. By location (recalled): Heel (plantar): plantar fasciitis (first-step morning pain, tenderness at the medial calcaneal tubercle), fat pad atrophy, calcaneal stress fracture (squeeze test), tarsal tunnel syndrome (burning, Tinel's); Posterior heel: Achilles tendinopathy (insertional or mid-portion), retrocalcaneal bursitis, Haglund's deformity, Achilles rupture (Simmonds–Thompson test); Midfoot: tarsometatarsal (Lisfranc) injury (plantar bruising, do not miss), navicular stress fracture, tibialis posterior dysfunction (adult acquired flatfoot; single heel-raise test), midfoot arthritis; Forefoot: metatarsalgia, Morton's neuroma (3rd web space, Mulder's click), metatarsal stress fracture (march fracture), Freiberg's infraction, sesamoiditis, hallux valgus and hallux rigidus, gout (first MTP joint, acute hot swollen); Diffuse or burning: peripheral neuropathy (diabetes, alcohol, B12), complex regional pain syndrome, erythromelalgia, vascular claudication or critical limb ischaemia (rest pain at night relieved by hanging the leg down); Systemic: inflammatory arthritis (RA forefoot, spondyloarthritis enthesitis, psoriatic dactylitis), gout, infection (cellulitis, osteomyelitis especially with diabetic foot ulcers); Red flags (urgent): hot swollen joint (septic arthritis or gout), diabetic foot with ulcer, infection or Charcot foot (hot, swollen, red foot with intact skin in neuropathy: immobilise and refer the same week), critical limb ischaemia (rest pain, tissue loss, absent pulses), compartment syndrome after trauma, Lisfranc injury, suspected tumour (night pain, mass). Assessment: history (onset, activity, footwear, trauma, diabetes, inflammatory symptoms); examination standing and walking, with palpation by zone, pulses, sensation (monofilament), skin and nails; X-ray (weight-bearing) for trauma (Ottawa foot rules), deformity or arthritis; ultrasound (tendons, neuroma, plantar fascia); MRI for stress fracture or occult injury; bloods (urate, CRP, glucose, rheumatoid factor) as indicated. Management principles: treat the cause; appropriate footwear and insoles or orthoses; stretching and strengthening (calf, plantar fascia); activity modification; weight management; analgesia and NSAIDs short-term; podiatry; steroid injection for selected conditions (avoid in the Achilles); surgery for refractory structural problems.",
age: "Adults", specs: ["ortho","rheum","rehab"],
keywords: ["foot pain approach","heel pain plantar fasciitis","forefoot pain metatarsalgia Morton's neuroma","midfoot pain Lisfranc injury","Achilles tendinopathy","tibialis posterior dysfunction flatfoot","Charcot foot hot swollen diabetic","Ottawa foot rules","gout first MTP","stress fracture foot","tarsal tunnel syndrome","critical limb ischaemia rest pain foot"],
related: ["metatarsalgia","morton-neuroma","hallux-valgus","achilles-tendon-rupture","diabeticfoot-adult","gout-adult","stress-fractures","tarsal-tunnel-syndrome","flat-feet"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Locate the pain (heel, posterior heel, midfoot, forefoot, diffuse) to narrow the diagnosis — plantar fasciitis, Achilles tendinopathy, Lisfranc injury, tibialis posterior dysfunction, metatarsalgia/Morton's/stress fracture, hallux disorders, gout, neuropathy or ischaemia — while excluding urgent causes (septic joint, diabetic foot infection, Charcot foot, critical ischaemia, compartment syndrome); apply the Ottawa foot rules, treat with footwear, orthoses, exercise and podiatry.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Heel</h4><p>Plantar fasciitis.</p></div>
<div><h4>Back heel</h4><p>Achilles.</p></div>
<div><h4>Midfoot</h4><p>Lisfranc.</p></div>
<div><h4>Forefoot</h4><p>Morton's, MT.</p></div>
<div><h4>Hot foot</h4><p>Charcot/gout.</p></div>
<div><h4>X-ray</h4><p>Ottawa rules.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Walking long distances on steep terrain and rising diabetes rates make foot pain common in Bhutan — examine pulses and sensation in every diabetic patient, refer a hot swollen neuropathic foot urgently (Charcot), and use locally made insoles and supportive footwear ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Location-based approach ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Overuse, biomechanics, trauma, crystal, inflammatory, neuropathic, vascular.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Steroid injections; orthoses evidence.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Varies by site.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>See location list.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Weight-bearing X-ray, ultrasound, MRI, urate, CRP, glucose, ABI.</li></ul>
` },

{ id: "staging", title: "Foot pain localiser", html: `
<p>Choose features: the tool suggests likely diagnoses and red flags.</p>
<div class="calc" data-calc="footpaincalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Cause-directed; footwear, orthoses, exercise.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("paracetamol")}; ${dr("ibuprofen")}; gout per protocol.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Diabetes: neuropathy, ulcers, Charcot, infection.</li><li>Athletes: stress fractures.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Diabetic with hot swollen foot, no ulcer", "Charcot until proven — offload, urgent referral"],["Midfoot pain, plantar bruise after twist", "Weight-bearing X-ray/CT — Lisfranc"],["Morning heel pain, runner", "Plantar fasciitis — stretching, footwear"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Chronic pain, deformity, ulceration, amputation (diabetes).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Podiatry; review 6–12 weeks.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Foot pain", [F.s("Red flags?"), F.a, F.d("Hot/infected/ischaemic/trauma?"), F.b([["Yes", F.e("Urgent: septic/Charcot/CLI/Lisfranc")], ["No", F.e("Localise → targeted diagnosis → conservative care")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Calling Charcot 'cellulitis'", "Collapse of foot", "Check neuropathy, temp difference"],["Missing Lisfranc", "Chronic disability", "Weight-bearing films"],["Steroid into Achilles", "Rupture", "Avoid"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "First-step heel pain?", "Plantar fasciitis.")}
${qa("Intern/MO", "Hot swollen neuropathic foot?", "Charcot foot.")}
${qa("Specialist", "Single heel-raise failure?", "Tibialis posterior dysfunction.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Hansen L, et al. Plantar heel pain review (Am Fam Physician) (recalled, not searched). <a href="https://www.aafp.org/" target="_blank" rel="noopener">AAFP</a></li>
<li id="ref-2">IWGDF. Diabetic foot and Charcot guidelines (2023) (recalled). <a href="https://iwgdfguidelines.org/" target="_blank" rel="noopener">IWGDF</a></li>
<li id="ref-3">Stiell IG, et al. Ottawa ankle/foot rules (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/8434843/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Differentials, red flags, management", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "footpaincalc"]], "qc")}
` }
]
});
