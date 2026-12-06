/* Complex regional pain syndrome (CRPS types I and II; reflex sympathetic dystrophy, causalgia). NEW disease (batch N-58/59 series —
   batch N-59, 6 Dec 2026).
   Sources read: Bhutan STG 2024 — no section; NEML 2025 (amitriptyline 25 mg, gabapentin 300 mg, carbamazepine, ibuprofen,
   prednisolone, alendronate 70 mg). Merck Manual Professional, Complex Regional Pain Syndrome (last updated Nov 2026: pain more
   severe and prolonged than expected; autonomic, motor, trophic changes; type I without nerve injury (majority), type II with nerve
   injury; young adults, 2–3× women; central/peripheral sensitisation; unilateral — bilateral onset suggests another diagnosis;
   Budapest criteria ≥ 1 symptom in 3 of 4 categories and ≥ 1 sign in 2 of 4 (temperature asymmetry > 1 °C); imaging only if
   equivocal; multimodal therapy aimed at limb use; TCAs, antiepileptics (none superior), short NSAIDs; bisphosphonates
   (alendronate, neridronate, clodronate) in early CRPS esp. abnormal bone scan; topical lidocaine/capsaicin; weak evidence for
   opioids, calcitonin, oral steroids; desensitisation, contrast baths, mirror therapy 30 min/day × 4 weeks; sympathetic blocks,
   trigger-point injections, spinal cord / DRG / peripheral nerve stimulation, TENS, acupuncture; psychotherapy). MedlinePlus
   Encyclopedia, Complex regional pain syndrome (reviewed Jan 2026: age 40–60; stages 1 (1–3 months), 2 (3–6 months), 3
   (irreversible); tests thermography, bone scan, NCS/EMG, X-ray; no cure; early PT/OT; drugs incl. corticosteroids, bone-loss
   medicines, antidepressants; CBT; nerve blocks, pumps, stimulators; better outlook if early; no known prevention). */
registerPage({
id: "complex-regional-pain-syndrome",
title: "Complex Regional Pain Syndrome (CRPS)",
subtitle: "A burning, disproportionate pain in a hand or foot, usually after an injury, fracture, cast or surgery, with swelling, colour and temperature change, sweating differences and stiffness. It is diagnosed clinically with the Budapest criteria. The key to recovery is early, active use of the limb with physiotherapy, supported by pain medicines and psychological help.",
age: "Adults (young to middle-aged), more often women; also adolescents", specs: ["neuro", "rehab", "ortho"],
keywords: ["complex regional pain syndrome", "CRPS", "reflex sympathetic dystrophy", "RSD", "causalgia", "burning pain after fracture", "Sudeck atrophy", "allodynia", "swollen painful hand after cast", "Budapest criteria", "mirror therapy"],
related: ["fracture-adult", "fracture-rehab", "neuropathy-adult", "stroke-rehab", "dupuytren-contracture", "amputation-prosthetics"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">CRPS is chronic neuropathic pain, out of proportion to the original injury, with autonomic, motor and trophic changes (Merck).${r(2)}${r(3)}</p>
<div class="glance">
<div><h4>Trigger</h4><p>Fracture (often wrist), sprain, cast, surgery, stroke — sometimes trivial.</p></div>
<div><h4>Features</h4><p>Burning pain, allodynia, swelling, colour/temperature change, sweating change, stiffness.</p></div>
<div><h4>Diagnose</h4><p>Budapest criteria; no test confirms it.</p></div>
<div><h4>Type I / II</h4><p>Without / with a definite nerve injury.</p></div>
<div><h4>Treat</h4><p>Move the limb: physio/OT, desensitisation, mirror therapy; ${dr("amitriptyline")} or ${dr("gabapentin")}.</p></div>
<div><h4>Early</h4><p>Outlook is better when treated early (MedlinePlus).</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section. ${dr("amitriptyline")}, ${dr("gabapentin")}, ${dr("carbamazepine")} and ${dr("ibuprofen")} are on the NEML. Physiotherapy at district and regional hospitals is the core treatment; prolonged immobilisation in casts and slings and over-protecting the limb make CRPS worse. Refer to a pain or rehabilitation service if not improving after 6–8 weeks.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Feature", "Detail (Merck; MedlinePlus)"], [
["Types", "Type I (old 'reflex sympathetic dystrophy') — no nerve injury, most cases; Type II ('causalgia') — definite nerve injury"],
["Who", "Young adults (Merck) / 40–60 (MedlinePlus); women 2–3 ×"],
["Course", "Stage 1 (1–3 months), stage 2 (3–6 months), stage 3 irreversible changes (MedlinePlus)"],
["Distribution", "Regional, not one nerve territory; unilateral"],
["Psychological", "Depression, anxiety, anger common"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("CRPS", [F.s("Injury / immobilisation"), F.a, F.e("Peripheral and central sensitisation; neuropeptide release (substance P, CGRP)"), F.a, F.e("Sympathetic involvement — sweating change, vasoconstriction"), F.a, F.e("Pain → disuse → stiffness, atrophy, osteoporosis"), F.a, F.e("Vicious cycle unless the limb is used")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Source A", "Source B", "This guide"], [
["Oral steroids", "Weak evidence (Merck)", "Listed among medicines (MedlinePlus)", "Not routine; specialist"],
["Bisphosphonates", "May reduce pain in early CRPS (Merck)", "'Bone-loss medicines' (MedlinePlus)", "Consider early with abnormal bone scan — specialist"],
["Sympathectomy", "Effect unclear (MedlinePlus)", "Not recommended in Merck list", "Avoid"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Category", "Features (Merck)"], [
["Sensory", "Burning/aching pain out of proportion; allodynia (light touch hurts); hyperalgesia"],
["Vasomotor", "Red, mottled or ashen skin; warmer or colder than other side"],
["Sudomotor / oedema", "Dry or sweaty skin; localised swelling"],
["Motor / trophic", "Weakness, tremor, dystonia; shiny thin skin; nail and hair change; stiffness, contractures; bone thinning"],
["Psychological", "Distress, fear of movement"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Infection / cellulitis / septic arthritis", "Fever, raised CRP"],
["DVT", "Leg swelling; Doppler"],
["Missed fracture, non-union", "X-ray, CT"],
["Peripheral neuropathy / nerve entrapment", "Nerve territory; NCS"],
["Inflammatory arthritis, gout", "Joint-centred; bloods"],
["Raynaud, vascular insufficiency", "Episodic colour change; pulses"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Role (Merck; MedlinePlus)"], [
["Clinical exam with Budapest criteria", "Diagnosis"],
["Skin temperature comparison", "> 1 °C difference is a sign"],
["X-ray", "Patchy demineralisation (non-specific)"],
["Three-phase bone scan", "Increased uptake (non-specific); may guide bisphosphonate"],
["NCS / EMG", "Type II nerve injury, exclude neuropathy"],
["CBC, CRP, Doppler", "Exclude infection, DVT"]])}
` },

{ id: "staging", title: "Budapest criteria", html: `
<div class="calc" data-calc="crpsbudapest"></div>
` },

{ id: "manage", title: "Management", html: `
<h4>Principles (Merck)</h4>
<ul><li>The goal is mobility and use of the limb; explain that pain is from nerve sensitisation, not ongoing damage.</li>
<li>Medicines are there to allow rehabilitation.</li></ul>
<h4>Rehabilitation</h4>
<ul><li>Physiotherapy and occupational therapy: desensitisation (silk → rougher textures), contrast baths, graded strengthening and range of movement, vocational rehabilitation.</li>
<li>Mirror therapy 30 minutes daily for 4 weeks (Merck).</li>
<li>TENS trial; acupuncture may help.</li></ul>
<h4>Medicines (Merck)</h4>
<ul><li>Neuropathic agents: ${dr("amitriptyline")}, ${dr("gabapentin")} (none superior).</li>
<li>Short NSAID course (${dr("ibuprofen")}).</li>
<li>Early CRPS with abnormal bone scan: bisphosphonate (e.g. ${dr("alendronate")}) — check dental health (jaw osteonecrosis) and oesophagus.</li>
<li>Topical lidocaine or capsaicin for mild early cases.</li>
<li>Opioids, calcitonin, oral steroids — weak evidence.</li></ul>
<h4>Interventions</h4>
<ul><li>Trigger-point injections, sympathetic blocks (conflicting evidence), spinal cord / dorsal root ganglion / peripheral nerve stimulation for severe disabling disease (Merck).</li></ul>
<h4>Psychological</h4>
<ul><li>CBT or psychotherapy for depression, anxiety and coping (Merck; MedlinePlus).</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use", "Notes"], [
[dr("amitriptyline"), "Neuropathic pain", "Start low at night"],
[dr("gabapentin"), "Neuropathic pain", "Titrate"],
[dr("carbamazepine"), "Neuropathic pain alternative", "NEML"],
[dr("ibuprofen"), "Short-term pain", "Merck: effectiveness not well studied"],
[dr("alendronate"), "Early CRPS with abnormal bone scan", "Small RCTs (Merck)"],
["Topical lidocaine / capsaicin", "Mild early neuropathic pain", "Limited evidence"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["After wrist fracture / cast", "Watch for disproportionate pain, swelling; loosen tight casts; early movement of fingers"],
["After stroke (shoulder-hand)", "Positioning, early mobilisation; mirror therapy (Merck)"],
["Amputees", "May interfere with prosthesis fitting (Merck)"],
["Children/adolescents", "Usually lower limb; physio-led recovery is often good"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["6 weeks after Colles fracture: hand swollen, shiny, burning, cannot bear touch", "Budapest criteria; urgent hand therapy; amitriptyline/gabapentin"],
["Patient refuses to move the limb for fear of damage", "Education; graded exposure; CBT"],
["Severe CRPS for 2 years despite rehab and medicines", "Pain clinic — neuromodulation"],
["Cold, blue foot with pain after ankle surgery", "Exclude vascular injury and DVT first"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Contractures, muscle wasting", "Late stage (MedlinePlus)"],
["Osteoporosis of the limb", "Disuse"],
["Spread to other areas", "MedlinePlus"],
["Depression, anxiety, job loss", "Common (Merck)"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Review every 2–4 weeks early on: pain, function, range of movement, mood. Refer to pain or rehabilitation services if no progress by 6–8 weeks.</p>` },

{ id: "images", title: "Images", html: `
${F.chart("Desensitisation ladder (Merck)", [F.s("Silk / cotton wool"), F.a, F.e("Soft towel"), F.a, F.e("Denim / rougher cloth"), F.a, F.e("Contrast baths: cool then warm water"), F.a, F.ok("Daily, graded, increasing tolerance")])}
<p>No licensed clinical photographs were added for this page.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Disproportionate limb pain after injury", [F.e("Exclude infection, DVT, fracture problem"), F.a, F.d("Budapest criteria met?"), F.a, F.b([["Yes", F.ok("Education + physio/OT + neuropathic agent")], ["No", F.e("Look for other causes; re-examine")]]), F.a, F.d("Improving at 6–8 weeks?"), F.a, F.b([["No", F.e("Pain clinic: blocks, neuromodulation, psychology")], ["Yes", F.e("Continue graded activity")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Immobilising the limb 'to rest it'", "Worsens CRPS", "Active, graded use"],
["Diagnosing CRPS without excluding infection or DVT", "Missed serious disease", "Examine and test first"],
["Long-term opioids", "Weak evidence, harms", "Neuropathic agents and rehab"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Difference between CRPS type I and II?", "Type II has a definite peripheral nerve injury.")}
${qa("Student", "Name the four Budapest categories.", "Sensory, vasomotor, sudomotor/oedema, motor/trophic.")}
${qa("Intern/MO", "Minimum Budapest requirement?", "Symptoms in ≥ 3 and signs in ≥ 2 categories, with disproportionate pain and no better explanation.")}
${qa("Specialist", "Mirror therapy schedule with evidence of benefit?", "30 minutes a day for 4 weeks (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024; National Essential Medicines List 2025.</li>
<li id="ref-2">Merck Manual Professional. Complex Regional Pain Syndrome (CRPS). Updated Nov 2026. <a href="https://www.merckmanuals.com/professional/neurologic-disorders/pain/complex-regional-pain-syndrome-crps" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">MedlinePlus Medical Encyclopedia. Complex regional pain syndrome. Reviewed Jan 2026. <a href="https://medlineplus.gov/ency/article/007184.htm" target="_blank" rel="noopener">medlineplus.gov</a></li>
<li id="ref-4">Harden RN, Bruehl S, Stanton-Hicks M, Wilson PR. Proposed new diagnostic criteria for complex regional pain syndrome. Pain Med. 2007;8(4):326-331 (as quoted by Merck).</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section; drugs on NEML"],
["Merck CRPS", "<span class='pass'>Read directly</span>", "Nov 2026"],
["MedlinePlus CRPS", "<span class='pass'>Read</span>", "Jan 2026"],
["Budapest criteria", "<span class='unv'>1 source</span>", "Merck (Harden 2007 not read directly)"],
["Drug doses", "<span class='unv'>Not read</span>", "Sources give drug classes only"],
["Calculator", "<span class='pass'>Tested</span>", "crpsbudapest"]], "qc")}` }
]
});
