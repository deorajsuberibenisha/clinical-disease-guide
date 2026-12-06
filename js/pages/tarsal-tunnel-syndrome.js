/* Tarsal tunnel syndrome (posterior tibial nerve neuralgia). NEW disease (batch N-60, 6 Dec 2026).
   Sources read: Bhutan STG 2024 — no section; NEML 2025 (ibuprofen, triamcinolone acetonide 40 mg/mL, lignocaine 2%, gabapentin,
   amitriptyline). Merck Manual Professional, Tarsal Tunnel Syndrome (Sept 2026: compression of posterior tibial nerve in the
   fibro-osseous canal; contributors flexor tendon synovitis from abnormal foot function, RA, fibrosis, ganglion, deformity, venous
   stasis oedema, hypothyroid mucin; retromalleolar burning/tingling pain to plantar heel and toes, worse standing/walking, later at
   rest — distinguishes from plantar fasciitis; Tinel below medial malleolus; electrodiagnosis (false negatives common); heel/arch
   pain > 6 months suggests entrapment; MRI for space-occupying lesion; strapping/brace/orthotic in slight inversion, heel raise;
   NSAIDs; insoluble steroid + anaesthetic injection; surgical decompression). MedlinePlus Encyclopedia, Tarsal tunnel syndrome
   (reviewed Feb 2025: injury, ganglion, bone spur, varicose vein, flat or high arch; diabetes, hypothyroid, arthritis; sports;
   burning/numb sole, weakness, atrophy, inability to curl toes; EMG/NCS, X-ray, US, MRI, bloods; rest, ice, NSAIDs, custom
   orthotics, steroid injection, surgery). */
registerPage({
id: "tarsal-tunnel-syndrome",
title: "Tarsal Tunnel Syndrome",
subtitle: "Compression of the tibial nerve behind the inner ankle — the foot's equivalent of carpal tunnel syndrome. It causes burning, tingling and numbness in the sole and toes that is worse on standing but, unlike plantar fasciitis, also hurts at rest. Orthotics, a brace, anti-inflammatories and sometimes an injection help; surgery frees the nerve if needed.",
age: "Adults", specs: ["ortho", "neuro", "rehab"],
keywords: ["tarsal tunnel syndrome", "posterior tibial nerve", "burning sole of foot", "numb sole", "medial ankle tingling", "Tinel sign ankle", "heel pain at rest", "foot nerve entrapment"],
related: ["plantar-fasciitis", "morton-neuroma", "flat-feet", "neuropathy-adult", "metatarsalgia", "radial-peroneal-nerve-palsy"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Tarsal tunnel syndrome is pain along the posterior tibial nerve, usually from compression within the tarsal tunnel at the medial ankle (Merck).${r(2)}${r(3)}</p>
<div class="glance">
<div><h4>Symptoms</h4><p>Burning, tingling, numbness from behind the inner ankle into heel, sole and toes.</p></div>
<div><h4>Clue</h4><p>Pain at rest too — unlike plantar fasciitis.</p></div>
<div><h4>Sign</h4><p>Tinel below the medial malleolus.</p></div>
<div><h4>Tests</h4><p>NCS/EMG (false negatives common); MRI for a mass.</p></div>
<div><h4>Treat</h4><p>Inversion brace/orthotic, heel raise, NSAID, injection.</p></div>
<div><h4>Surgery</h4><p>Decompression for recalcitrant cases or a mass.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section. NEML: ${dr("ibuprofen")}, triamcinolone 40 mg/mL, lignocaine 2%, ${dr("gabapentin")}, ${dr("amitriptyline")}. Check glucose and thyroid — diabetes and hypothyroidism mimic or cause it. Orthotics can be made by physiotherapy/orthotic units at referral hospitals.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Feature", "Detail (Merck; MedlinePlus)"], [
["Anatomy", "Tibial nerve under the flexor retinaculum, dividing into medial and lateral plantar nerves"],
["Local causes", "Tendon synovitis, ganglion, bone spur, varicose veins, fibrosis, ankle injury, flat or high arch"],
["Systemic", "Diabetes, hypothyroidism (mucin), rheumatoid arthritis, hereditary neuropathy"],
["Activities", "Running, hiking, dancing, jumping sports (MedlinePlus)"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Tarsal tunnel", [F.s("Narrow fibro-osseous tunnel"), F.a, F.e("Swelling, mass or foot mechanics increase pressure/tension"), F.a, F.e("Tibial nerve ischaemia"), F.a, F.e("Burning sole pain, numbness; later weakness of toe muscles")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Source A", "Source B", "This guide"], [
["Electrodiagnosis", "Supportive but false negatives common (Merck)", "Standard test (MedlinePlus)", "Clinical diagnosis may stand despite normal NCS"],
["First treatment", "Brace in inversion (Merck)", "Rest, ice, NSAID, orthotics (MedlinePlus)", "Combine"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Detail"], [
["Pain", "Retromalleolar, plantar heel, along sole to toes; burning or tingling (Merck)"],
["Timing", "Worse on standing and walking; rest pain as it progresses (Merck)"],
["Sensation", "Numb sole (MedlinePlus)"],
["Motor", "Weak toe curling, foot muscle atrophy in severe cases (MedlinePlus)"],
["Sign", "Tinel below the medial malleolus (Merck)"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Plantar fasciitis", "First-step pain, medial heel point tenderness, no rest pain"],
["Peripheral neuropathy", "Both feet, stocking pattern"],
["S1 radiculopathy", "Back pain, reduced ankle reflex"],
["Morton neuroma", "Web-space pain, Mulder sign"],
["Tibialis posterior tendinopathy", "Pain along tendon, flat foot developing"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Use (Merck; MedlinePlus)"], [
["NCS / EMG", "Support diagnosis; false negatives"],
["MRI / ultrasound", "Ganglion, varicosity, mass"],
["X-ray", "Bone spur, deformity"],
["Glucose, TSH, inflammatory markers", "Systemic causes"]])}
` },

{ id: "staging", title: "Is it tarsal tunnel?", html: `
<div class="calc" data-calc="ttcheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Rest, ice, avoid aggravating activity (MedlinePlus).</li>
<li>Strap the foot in neutral or slight inversion, heel raise, or a brace/orthotic that keeps it inverted — reduces nerve tension (Merck); custom orthotics for flat feet (MedlinePlus).</li>
<li>NSAID such as ${dr("ibuprofen")} initially (Merck; MedlinePlus).</li>
<li>Neuropathic pain: ${dr("gabapentin")} or ${dr("amitriptyline")}.</li>
<li>Inflammation or fibrosis: local insoluble steroid + anaesthetic injection (Merck).</li>
<li>Recalcitrant symptoms or a space-occupying lesion: surgical decompression (Merck; MedlinePlus).</li>
<li>Treat diabetes, hypothyroidism, arthritis.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use", "Notes"], [
[dr("ibuprofen"), "Pain", "Short courses"],
[dr("gabapentin"), "Neuropathic pain", "NEML"],
[dr("amitriptyline"), "Neuropathic pain at night", "NEML"],
["Triamcinolone 40 mg/mL + lignocaine", "Local injection", "NEML; avoid injecting into the nerve"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Diabetes", "Overlap with neuropathy — check both feet"],
["Hypothyroidism", "Mucin deposition mimic (Merck)"],
["Athletes, dancers", "Activity modification (MedlinePlus)"],
["After ankle fracture/sprain", "Swelling can compress the nerve"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Burning sole at night, Tinel positive, normal NCS", "Treat clinically; brace, orthotic; consider MRI"],
["Lump behind inner ankle + numb sole", "Ganglion — MRI, surgical removal"],
["Both feet burning, diabetic", "Neuropathy, not tarsal tunnel"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Chronic pain", "Delayed diagnosis"],
["Foot muscle weakness, deformity", "Severe cases (MedlinePlus)"],
["Persistent symptoms after surgery", "Possible"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Review at 6–8 weeks of conservative treatment; refer for NCS, MRI and surgical opinion if not improving or if weakness develops.</p>` },

{ id: "images", title: "Images", html: `
${F.chart("Inside the tarsal tunnel (Merck)", [F.s("Tibialis posterior tendon"), F.a, F.e("Flexor digitorum longus tendon"), F.a, F.e("Tibial nerve + posterior tibial artery"), F.a, F.e("Flexor retinaculum roof"), F.a, F.e("Splits into medial and lateral plantar nerves")])}
<p>No licensed clinical photographs were added for this page.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Burning sole / medial ankle pain", [F.d("Both feet, stocking?"), F.a, F.b([["Yes", F.e("Neuropathy work-up")], ["No", F.d("Tinel at medial ankle, rest pain?")]]), F.a, F.ok("Brace/orthotic, NSAID ± injection"), F.a, F.e("Not better / mass → NCS, MRI, decompression")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Calling all heel pain plantar fasciitis", "Missed nerve entrapment", "Ask about rest pain, burning, Tinel"],
["Relying on a normal NCS", "False negatives common (Merck)", "Clinical judgement"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which nerve is compressed?", "The posterior tibial nerve at the medial ankle.")}
${qa("Intern/MO", "Feature distinguishing it from plantar fasciitis?", "Pain at rest as it progresses (Merck).")}
${qa("Specialist", "Foot position for bracing?", "Neutral or slightly inverted, with heel raise (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024; National Essential Medicines List 2025.</li>
<li id="ref-2">Merck Manual Professional. Tarsal Tunnel Syndrome. Updated Sept 2026. <a href="https://www.merckmanuals.com/professional/musculoskeletal-and-connective-tissue-disorders/foot-and-ankle-disorders/tarsal-tunnel-syndrome" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">MedlinePlus Medical Encyclopedia. Tarsal tunnel syndrome. Feb 2025. <a href="https://medlineplus.gov/ency/article/000792.htm" target="_blank" rel="noopener">medlineplus.gov</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section"],
["Merck tarsal tunnel", "<span class='pass'>Read directly</span>", "Sept 2026"],
["MedlinePlus", "<span class='pass'>Read directly</span>", "Feb 2025"],
["Treatment ladder", "<span class='pass'>2 sources</span>", "Merck + MedlinePlus"],
["Calculator", "<span class='pass'>Tested</span>", "ttcheck"]], "qc")}` }
]
});
