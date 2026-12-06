/* Metatarsalgia (forefoot pain) and metatarsophalangeal joint pain incl. hallux limitus/rigidus. NEW disease (batch N-60, 6 Dec 2026).
   Sources read: Bhutan STG 2024 — no section (gout, RA sections exist); NEML 2025 (ibuprofen, triamcinolone 40 mg/mL, lignocaine 2%).
   Merck Manual Professional: Metatarsalgia (Oct 2025: general term for MTP-area pain; causes Freiberg disease, metatarsal stress
   fracture, interdigital neuroma, MTP joint pain, sesamoiditis, fat-pad atrophy with ageing); Metatarsophalangeal Joint Pain (Sept 2026:
   aberrant biomechanics — subluxation, plantar plate tears, capsular impingement, OA; 2nd MTP common; flatfoot, pes cavus, equinus;
   RA/PsA; MTP pain and morning stiffness early RA sign; 1st MTP commonest foot OA; hallux limitus/rigidus; dorsal and plantar
   tenderness; monoarticular warmth = infection until proven otherwise though gout likelier; RF, anti-CCP, ESR, CRP; Doppler US;
   DECT for crystals; orthoses with metatarsal pads/bar, rocker soles, rigid orthoses/carbon plates; treat inflammatory disease;
   steroid + anaesthetic injection; surgery); Interdigital Neuroma (Sept 2026). Second independent source NOT read — every statement
   rests on Merck (marked 1 source). */
registerPage({
id: "metatarsalgia",
title: "Metatarsalgia (Ball-of-Foot Pain)",
subtitle: "Pain under the ball of the foot, around the toe joints. Common causes are overloaded or unstable toe joints from foot shape and footwear, a stress fracture, a Morton neuroma, big-toe arthritis, sesamoiditis and thinning of the fat pad with age; sometimes it is the first sign of rheumatoid arthritis or gout. Most improve with the right shoes and pads.",
age: "Adults, older people, runners and people on their feet all day", specs: ["ortho", "rheum", "rehab"],
keywords: ["metatarsalgia", "ball of foot pain", "forefoot pain", "MTP joint pain", "second toe pain", "plantar plate", "hallux rigidus", "hallux limitus", "big toe stiff", "sesamoiditis", "metatarsal pad", "fat pad atrophy", "Freiberg disease"],
related: ["morton-neuroma", "hallux-valgus", "gout-adult", "ra-adult", "flat-feet", "plantar-fasciitis", "tarsal-tunnel-syndrome"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Metatarsalgia is a general term for pain around the metatarsophalangeal (MTP) joints (Merck).${r(2)}</p>
<div class="glance">
<div><h4>Causes</h4><p>MTP joint overload/instability, stress fracture, Morton neuroma, sesamoiditis, Freiberg, fat-pad atrophy.</p></div>
<div><h4>Red flag</h4><p>One hot, red, swollen joint — infection until proven otherwise (gout likelier).</p></div>
<div><h4>Early RA</h4><p>Several MTPs painful with morning stiffness.</p></div>
<div><h4>Big toe</h4><p>Stiff, painful = hallux limitus/rigidus (commonest foot OA).</p></div>
<div><h4>Treat</h4><p>Metatarsal pad/bar, orthoses, rocker-sole shoes; NSAID; injection.</p></div>
<div><h4>Surgery</h4><p>If conservative care fails.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section. Flat thin-soled shoes on hard roads and long standing are common contributors. A felt metatarsal pad placed just behind the painful heads and a cushioned, rocker-sole shoe are cheap first steps. ${dr("ibuprofen")}, triamcinolone and lignocaine are on the NEML.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Cause", "Clue (Merck)"], [
["Lesser MTP overload / plantar plate injury", "2nd MTP, hammer toe, toe drifting"],
["First MTP osteoarthritis / hallux rigidus", "Stiff big toe, dorsal bump, push-off pain"],
["Interdigital (Morton) neuroma", "Burning between toes, Mulder sign"],
["Metatarsal stress fracture", "Bone tenderness, swelling after increased walking"],
["Sesamoiditis", "Pain under the big-toe ball"],
["Freiberg disease", "2nd metatarsal head, adolescent girls"],
["Fat-pad atrophy", "Older people; bony heads palpable"],
["Inflammatory arthritis", "RA, PsA, gout"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Forefoot overload", [F.s("Flat foot, high arch, tight Achilles, bunion, narrow shoes"), F.a, F.e("Abnormal load on MTP joints"), F.a, F.e("Capsulitis, plantar plate tear, subluxation, hammer toe"), F.a, F.e("Fat pad moves forward → less cushioning → pain, callus")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
<p>Only Merck was read for this page; no conflicting second source was available. Statements are marked accordingly in the quality table.</p>
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Detail (Merck)"], [
["Pain", "On walking, under the MTP joints"],
["Tenderness", "Dorsal and plantar joint tenderness; pain on passive movement"],
["Swelling", "Mild with OA; marked warmth/redness suggests inflammation or infection"],
["Toes", "Hammer or claw toes, subluxed 2nd toe"],
["Big toe", "Reduced dorsiflexion (hallux limitus/rigidus)"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Gout", "Sudden hot red joint — aspirate/urate"],
["Septic arthritis", "Hot joint, fever"],
["Rheumatoid / psoriatic arthritis", "Several MTPs, morning stiffness"],
["Tarsal tunnel / neuropathy", "Burning, numb sole"],
["Plantar wart or callus", "Skin lesion over the head"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "When (Merck)"], [
["Clinical exam incl. Mulder, joint palpation", "All"],
["Weight-bearing X-ray", "OA, stress fracture, Freiberg, subluxation"],
["RF, anti-CCP, ESR, CRP", "Several inflamed joints"],
["Doppler ultrasound", "Synovitis, erosions, urate 'double contour'"],
["Joint aspiration; DECT", "Hot joint; crystals"]])}
` },

{ id: "staging", title: "Cause finder", html: `
<div class="calc" data-calc="metacheck"></div>
` },

{ id: "manage", title: "Management", html: `
<h4>Mechanical MTP pain (Merck)</h4>
<ul><li>Foot orthoses with a metatarsal pad or bar to redistribute pressure; correct over-pronation or high arch.</li>
<li>Rocker-sole shoes; wide toe box.</li>
<li>Hallux limitus/rigidus: orthosis to plantarflex the first ray; rigid orthoses, carbon-fibre plates, shoe bars or rocker soles for severe stiffness.</li>
<li>Pain: ${dr("ibuprofen")} short courses; local glucocorticoid + anaesthetic injection into a non-infected joint for relief.</li>
<li>Surgery if conservative treatment fails.</li></ul>
<h4>Specific</h4>
<ul><li>Inflammatory arthritis: treat RA/PsA; gout as per gout page.</li>
<li>Stress fracture: rest, stiff-soled shoe.</li>
<li>Morton neuroma: see that page.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use", "Notes"], [
[dr("ibuprofen"), "Pain", "Short courses"],
["Triamcinolone 40 mg/mL + lignocaine", "Joint injection", "NEML; exclude infection first"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Older adults", "Fat-pad atrophy — cushioned insoles"],
["Runners, soldiers", "Stress fractures"],
["Adolescent girls", "Freiberg disease of 2nd metatarsal head"],
["Rheumatoid arthritis", "MTP subluxation, nodules, pseudobursa (Merck)"],
["Diabetes with neuropathy", "Callus → ulcer — offload and protect"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["2nd toe drifting with pain under its joint", "Plantar plate injury — pad, taping, orthotic"],
["Painful stiff big toe, can't push off", "Hallux rigidus — stiff sole/rocker shoe; surgery if severe"],
["Several toe joints sore, morning stiffness 1 hour", "Early RA — bloods, rheumatology"],
["Single hot big-toe joint", "Gout vs infection — aspirate"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Hammer/claw toes, dislocation", "Progressive instability"],
["Calluses, pseudobursae", "Loss of cushioning"],
["Ulcers in neuropathic feet", "Diabetes"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Review after 6–8 weeks of footwear and orthotic changes; refer to orthopaedics/podiatry if persistent.</p>` },

{ id: "images", title: "Images", html: `
${F.chart("Where the pad goes", [F.s("Find the painful metatarsal heads"), F.a, F.e("Place pad just behind (proximal to) them"), F.a, F.ok("Load moves off the heads")])}
<p>No licensed clinical photographs were added for this page.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Ball-of-foot pain", [F.d("Hot, red joint?"), F.a, F.b([["Yes", F.e("Aspirate: gout vs infection")], ["No", F.d("Several joints + stiffness?")]]), F.a, F.b([["Yes", F.e("RA/PsA work-up")], ["No", F.ok("Pads, orthoses, rocker sole; X-ray if bony")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Injecting a hot joint without aspirating", "Septic arthritis worsened", "Aspirate first"],
["Missing early RA", "Joint damage", "Ask about morning stiffness, other joints"],
["Pad placed under the heads", "More pain", "Proximal to the heads"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest site of foot osteoarthritis?", "The first MTP joint.")}
${qa("Intern/MO", "Monoarticular hot MTP joint — assume?", "Infection until proven otherwise; gout more likely (Merck).")}
${qa("Specialist", "Name two shoe modifications for hallux rigidus.", "Rocker sole; carbon-fibre plate / rigid orthosis.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024; National Essential Medicines List 2025.</li>
<li id="ref-2">Merck Manual Professional. Metatarsalgia (Oct 2025); Metatarsophalangeal Joint Pain (Sept 2026); Interdigital Neuroma (Sept 2026). <a href="https://www.merckmanuals.com/professional/musculoskeletal-and-connective-tissue-disorders/foot-and-ankle-disorders/metatarsophalangeal-joint-pain" target="_blank" rel="noopener">merckmanuals.com</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section"],
["Merck (3 pages)", "<span class='pass'>Read directly</span>", "2025–2026"],
["Second independent source", "<span class='unv'>Not read</span>", "All statements 1 source"],
["Calculator", "<span class='pass'>Tested</span>", "metacheck"]], "qc")}` }
]
});
