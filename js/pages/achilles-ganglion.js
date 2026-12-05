/* Achilles tendinopathy and rupture; ganglion cysts of the wrist and hand — adults. NEW page (batch N-19, 4 Dec 2026, scheduled run).
   Sources read directly 4 Dec 2026: Merck Manual Professional, 'Achilles tendinopathy' (last updated Oct 2025: local pain, swelling, impaired function;
   posterior heel pain worse with activity; very common in runners; failed healing of repetitive microtrauma → degenerative matrix, neovascularisation,
   thickening, non-resolving inflammation; fluoroquinolones raise risk of tendinopathy and complete rupture (rupture with minimal exertion); Haglund
   deformity association, does not correlate with symptoms; pain at insertion and 2–6 cm watershed on resisted plantarflexion and passive dorsiflexion;
   tender when squeezed; complete tear: sudden forceful plantarflexion, 'weekend warriors', struck in back of ankle, pop/snap, cannot bear weight or push
   off, palpable defect, loss of plantarflexion strength, positive Thompson test; treatment ice, NSAIDs, gentle calf stretching, heel lift/walking boot
   then remove, progressive stretching, avoid hill running, cross-training; >3 months → structured eccentric/resistance calf loading for 3 months;
   complete tears — most surgeons repair, but nonoperative (immediate plantarflexion immobilisation + structured rehab) gives similar long-term results).
   'Ganglia' (last updated May 2025: commonest soft-tissue swelling of hand/wrist; adults 20–50, F:M 3:1; size varies with use; near tendon sheaths/joint
   capsules, often pedicle; clear viscous fluid (hyaluronic acid); dorsal wrist (scapholunate) ~65%, volar wrist (distal radius) 3–20%, flexor sheath
   and mucous cysts (DIP) 7–12%; may regress; transilluminate; distinguish solid rheumatoid tenosynovitis mass that moves with tendons; most need no
   treatment; single large-bore aspiration effective in ~50%; do not hit with a hard object; nonsurgical fails in >50% → excision (open or arthroscopic);
   recurrence after excision 5–15%).
   Bhutan STG 2024: no Achilles or ganglion section (grep). NEML 2025: ibuprofen 400 mg, diclofenac, paracetamol, lignocaine listed. Ciprofloxacin is
   widely used in Bhutan (STG) — FQ tendon warning applies. Ultrasound/MRI indications and steroid-injection caution beyond Merck text marked LB.exp. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "achilles-ganglion",
title: "Achilles Tendon Problems and Ganglion Cysts",
subtitle: "Heel-cord pain in a runner: load it, don't rest it forever — but a 'kick in the calf' with a positive Thompson test is a rupture. Wrist ganglia mostly need nothing",
age: "Adult", specs: ["ortho", "rehab", "surg", "rheum"],
keywords: ["Achilles tendinopathy", "Achilles tendinitis", "Achilles tendon rupture", "Achilles tear", "heel pain", "Thompson test", "Simmonds test", "eccentric exercises", "heel raises", "fluoroquinolone tendon rupture", "ciprofloxacin tendon", "Haglund deformity", "ganglion", "ganglion cyst", "wrist lump", "dorsal wrist ganglion", "volar ganglion", "mucous cyst", "seed ganglion"],
related: ["sprain-adult", "fracture-adult", "lumps-lipoma-cyst", "carpal-tunnel-adult", "ra-adult", "oa-adult", "spondyloarthritis-adult", "gout-adult", "reactive-arthritis"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Achilles tendinopathy is overuse damage of the heel cord, common in runners; it improves with structured calf loading over about 3 months. A complete rupture — sudden "kick" in the back of the ankle — must not be missed ${r(1)}. Ganglia are fluid-filled cysts at the wrist and hand; most need no treatment ${r(2)}.</p>
<div class="glance">
<div><h4>Tendinopathy</h4><p>Heel-cord pain worse with activity, tender thickened tendon 2–6 cm above heel ${r(1)}.</p></div>
<div><h4>Rupture</h4><p>Pop, can't push off, gap, positive Thompson test → same-day orthopaedics ${r(1)}.</p></div>
<div><h4>Drug warning</h4><p>Fluoroquinolones (ciprofloxacin, levofloxacin) cause tendinopathy and rupture ${r(1)}.</p></div>
<div><h4>Ganglion</h4><p>Smooth, transilluminating lump at wrist; leave, aspirate or excise ${r(2)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Achilles or ganglion section in the STG 2024. ${dr("ibuprofen")} and ${dr("diclofenac")} are on the NEML 2025 ${r(3)}. Ciprofloxacin is widely used — stop it at the first sign of heel-cord pain ${r(1)} ${LB.loc()}. Physiotherapy for loading programmes is available at district and referral hospitals ${LB.loc()}.</p>`)}
` },

{ id: "overview", title: "Conditions", html: `
${tbl(["Condition", "Key facts"], [
["Mid-portion Achilles tendinopathy", "Watershed 2–6 cm above insertion; runners " + r(1)],
["Insertional tendinopathy ± Haglund deformity", "Pain at the heel insertion; bony bump does not predict symptoms " + r(1)],
["Achilles rupture", "Sudden forceful push-off; 'weekend warriors'; after fluoroquinolones with minimal effort " + r(1)],
["Dorsal wrist ganglion", "~65%; from scapholunate joint " + r(2)],
["Volar wrist ganglion", "3–20%; over distal radius (near radial artery) " + r(2)],
["Flexor sheath ganglion, mucous cyst (DIP)", "7–12% together " + r(2)]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `${F.chart("Tendinopathy", [F.s("Repetitive loading + too little recovery"), F.a, F.s("Failed healing of microtears"), F.a, F.s("Disorganised collagen, new vessels, thickening, low-grade inflammation"), F.a, F.e("Pain, weakness; fluoroquinolones add direct tendon toxicity → rupture")])} ${F.chart("Ganglion", [F.s("Out-pouching of joint capsule or tendon sheath"), F.a, F.e("Cyst of thick hyaluronic fluid; size varies with use, may regress")])} <p>${r(1)} ${r(2)}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Achilles rupture: surgery or not", "Most clinicians repair; several trials show functional nonoperative care (plantarflexed immobilisation + structured rehab) gives similar strength, re-rupture and return to activity " + r(1)],
["Rest vs load (tendinopathy)", "Early: ice, NSAIDs, heel lift, stretching; &gt;3 months: eccentric/resistance loading programme " + r(1)],
["Steroid injection into Achilles", "Avoid — rupture risk " + LB.exp("NOT IN SOURCE")],
["Ganglion aspiration vs surgery", "Aspiration ~50% success; excision recurrence 5–15% " + r(2)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<h3>Achilles ${r(1)}</h3>
<ul>
<li>Tendinopathy: back-of-heel pain at the start of exercise that eases, then returns; tender, thickened tendon when squeezed; pain on resisted plantarflexion and passive dorsiflexion.</li>
<li>Rupture: sudden "struck in the back of the ankle", pop or snap, cannot push off or stand on tiptoe, palpable gap, weak plantarflexion, positive Thompson test (prone, squeezing the calf does not plantarflex the foot).</li>
</ul>
<h3>Ganglion ${r(2)}</h3>
<ul>
<li>Smooth, firm, rounded lump at the back or front of the wrist or base of a finger; may ache; size varies; transilluminates.</li>
<li>Solid dorsal swelling that moves with the tendons = rheumatoid tenosynovitis, not ganglion ${P("ra-adult", "RA")}.</li>
</ul>
<h3>The typical patient</h3>
<p>A 42-year-old man playing futsal felt "someone kicked my heel", fell, and now walks flat-footed. There is a gap 4 cm above the heel and the Thompson test is positive. → Achilles rupture: equinus splint/boot, crutches, orthopaedic review within 24–48 h to choose surgical vs functional treatment ${r(1)} ${LB.exp("TIMING NOT IN SOURCE")}.</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Plantar fasciitis", "Pain under the heel, first steps in morning"],
["Ankle sprain", "Inversion injury, lateral ligament pain " + P("sprain-adult", "Sprain")],
["Retrocalcaneal bursitis / enthesitis", "Young, back pain, uveitis — spondyloarthritis " + P("spondyloarthritis-adult", "Spondyloarthritis")],
["Calf muscle tear / DVT", "Calf tenderness; swelling; Thompson normal " + P("vte-adult", "VTE")],
["Gout, xanthoma (familial hypercholesterolaemia)", "Nodules in tendon " + P("gout-adult", "Gout") + ", " + P("lipids-adult", "Lipids")],
["Wrist lump: lipoma, giant cell tumour of tendon sheath, OA bossing", "Solid, does not transilluminate " + P("lumps-lipoma-cyst", "Lumps")]
])}
` },

{ id: "invest", title: "Assessment and tests", html: `
<ul>
<li>Diagnosis of both is clinical ${r(1)} ${r(2)}.</li>
<li>Ultrasound or MRI supports tendinopathy or partial tear when unclear ${r(1)}.</li>
<li>X-ray of the ankle if bony tenderness (avulsion, Haglund) ${LB.exp("NOT IN SOURCE")}.</li>
<li>Ganglion: transillumination; ultrasound for occult/volar ganglia ${LB.exp("ULTRASOUND NOT IN SOURCE")}.</li>
</ul>
` },

{ id: "staging", title: "Achilles and ganglion check", html: `<div class="calc" data-calc="achillescheck"></div>` },

{ id: "manage", title: "Management", html: `
<h3>Achilles tendinopathy ${r(1)}</h3>
<ul>
<li>Ice, gentle calf stretching, NSAID (${dr("ibuprofen")}) short course; stop fluoroquinolones.</li>
<li>Temporary heel lift (in shoe or walking boot), removed once pain settles; then progressive stretching.</li>
<li>Avoid uphill and downhill running; cross-train (cycling, swimming).</li>
<li>Symptoms &gt;3 months: structured eccentric/resistance calf-loading programme for about 3 months; gradual improvement over weeks to months.</li>
<li>Refractory: specialist review ${LB.exp("INJECTIONS/SURGERY NOT IN SOURCE")}.</li>
</ul>
<h3>Achilles rupture ${r(1)}</h3>
<ul>
<li>Immobilise in plantarflexion (equinus splint/boot), crutches, analgesia, VTE risk assessment ${LB.exp("VTE NOT IN SOURCE")}.</li>
<li>Surgical repair or functional nonoperative treatment with structured rehabilitation — similar long-term outcomes.</li>
</ul>
<h3>Ganglion ${r(2)}</h3>
<ul>
<li>Reassure — many regress. Do not hit it with a book or hard object.</li>
<li>Painful or bothersome: single large-bore needle aspiration (~50% success); care with volar ganglia near the radial artery ${LB.exp("NOT IN SOURCE")}.</li>
<li>Recurrent/persistent: excision (open or arthroscopic); recurrence 5–15%.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use", "NEML 2025 " + r(3)], [
[dr("ibuprofen"), "Short course for tendon pain " + r(1), "400 mg listed"],
[dr("diclofenac"), "Alternative NSAID " + LB.exp("NOT IN SOURCE"), "Listed"],
[dr("paracetamol"), "Pain if NSAID unsuitable", "Listed"],
["Lignocaine", "Local anaesthetic before ganglion aspiration " + LB.exp("NOT IN SOURCE"), "Listed"],
[dr("ciprofloxacin") + " (avoid)", "Fluoroquinolone: tendinopathy/rupture risk " + r(1), "Listed — warn patients"]
])}
` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Older adults, steroid users, kidney disease, transplant:</b> higher fluoroquinolone tendon risk — choose another antibiotic ${LB.exp("RISK GROUPS NOT IN SOURCE")} ${P("kidney-transplant-adult", "Kidney transplant")}.</li>
<li><b>Women 20–50:</b> commonest ganglion group (F:M 3:1) ${r(2)}.</li>
<li><b>Children:</b> heel pain is usually calcaneal apophysitis (Sever) ${LB.exp("NOT IN SOURCE")}; wrist ganglia in children often resolve ${LB.exp("NOT IN SOURCE")}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Heel-cord pain on day 4 of ciprofloxacin for UTI", "Stop ciprofloxacin, switch antibiotic, rest from sport, review " + r(1) + " " + P("uti-adult", "UTI")],
["Rupture seen 3 weeks late", "Orthopaedic referral — delayed repair is harder " + LB.exp("NOT IN SOURCE")],
["Ganglion pressing on a nerve (numbness)", "Surgical referral for excision " + LB.exp("NOT IN SOURCE") + " " + P("carpal-tunnel-adult", "Carpal tunnel")]
])}
` },

{ id: "complications", title: "Complications", html: `<p>Tendinopathy: chronic pain, partial or complete rupture ${r(1)}. Rupture: re-rupture, weakness, wound problems after surgery, VTE ${LB.exp("NOT IN SOURCE")}. Ganglion: recurrence after aspiration (&gt;50%) or excision (5–15%) ${r(2)}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Tendinopathy: review at 6–12 weeks; expect gradual improvement over months of loading ${r(1)}.</li><li>Ganglion: return if it grows, becomes hard or causes numbness ${LB.exp("NOT IN SOURCE")}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Back-of-heel pain", [F.d("Sudden pop, can't push off, gap or + Thompson?"), F.a, F.b([["Yes", F.s("Rupture: equinus splint, ortho within days")], ["No", F.s("Tendinopathy: ice, NSAID, heel lift, stop FQ")]]), F.a, F.d("Still painful after 3 months?"), F.a, F.b([["Yes", F.s("Structured eccentric loading 3 months; imaging/specialist if fails")], ["No", F.s("Graded return to running")]]), F.a, F.e("Prevent: load progression, recovery days")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Calling a rupture a 'sprain' because the patient can still plantarflex", "Other muscles flex the ankle weakly", "Do the Thompson test " + r(1)],
["Ciprofloxacin in an older runner with heel pain", "Rupture risk", "Choose another antibiotic " + r(1)],
["Smashing a ganglion with a book", "Injury without benefit", "Aspirate or leave " + r(2)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Describe the Thompson test.", "Patient prone, foot over the edge; squeezing the calf normally plantarflexes the foot — no movement = complete rupture.")}
${qa("Intern/MO", "Which antibiotic class raises Achilles rupture risk?", "Fluoroquinolones.")}
${qa("Registrar", "Exercise treatment for chronic Achilles tendinopathy?", "Structured eccentric/resistance calf loading for about 3 months.")}
${qa("Registrar", "Success rate of ganglion aspiration?", "About 50%; excision recurrence 5–15%.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Achilles tendinopathy. Last updated Oct 2025. <a href="https://www.merckmanuals.com/professional/musculoskeletal-and-connective-tissue-disorders/foot-and-ankle-disorders/achilles-tendinopathy" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional. Ganglia. Last updated May 2025. <a href="https://www.merckmanuals.com/professional/musculoskeletal-and-connective-tissue-disorders/hand-disorders/ganglia" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck Achilles tendinopathy", "<span class='pass'>Read</span>", "Oct 2025"], ["Merck ganglia", "<span class='pass'>Read</span>", "May 2025"], ["Second guideline source", "<span class='unv'>Not read</span>", "No NICE/STG section"], ["Bhutan STG", "<span class='unv'>No section</span>", "NEML checked"]], "qc")}` }
]
});
})();
