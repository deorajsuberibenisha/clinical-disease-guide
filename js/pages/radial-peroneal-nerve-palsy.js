/* Common peroneal (fibular) nerve palsy (foot drop) and radial nerve palsy (wrist drop) — compression mononeuropathies.
   NEW disease (batch N-59, 6 Dec 2026).
   Sources read: Bhutan STG 2024 — leprosy section (nerve damage, foot drop, wrist drop in reactions); NEML 2025 (gabapentin,
   amitriptyline, carbamazepine, ibuprofen, prednisolone). Merck Manual Professional, Mononeuropathies (Jul 2026: trauma commonest;
   pressure at bony prominences — ulnar, radial, peroneal — in thin people, sleep, intoxication, anaesthesia; compression by casts,
   crutches, cramped postures (gardening); peroneal palsy at fibular neck in bedbound/emaciated or leg-crossers: foot drop,
   weak dorsiflexion and eversion, sensory loss anterolateral leg/dorsum foot/first web; L5 radiculopathy weakens hip abduction;
   radial palsy (Saturday night) against humerus: wrist drop, sensory loss dorsal first web; C7 similar; electrodiagnosis if
   inconclusive; rest, heat, limited NSAIDs, avoid cause; braces/splints to prevent contractures; surgery if progressing or fixed
   compression). MedlinePlus: Common peroneal nerve dysfunction (Jul 2025: knee trauma, fibula fracture, tight cast, leg crossing,
   high boots, sleep/coma, surgery; thin people, PAN, diabetes, alcohol, inherited neuropathies; slapping gait; EMG/NCS, MRI, US;
   knee padding, steroid injection, surgery; gabapentin, carbamazepine, amitriptyline; braces, splints; recovery may take months);
   Radial nerve dysfunction (fracture, diabetes, crutches, lead, tight watch/handcuffs, sleep/coma pressure; wrist/elbow splint;
   surgery if worsening; good recovery if cause treated; avoid prolonged pressure on upper arm). */
registerPage({
id: "radial-peroneal-nerve-palsy",
title: "Foot Drop & Wrist Drop (Peroneal and Radial Nerve Palsy)",
subtitle: "Pressure on a nerve where it runs close to bone. The common peroneal nerve at the outer knee gives foot drop (often after leg crossing, prolonged squatting, a tight cast or weight loss); the radial nerve in the upper arm gives wrist drop (after sleeping with the arm over a chair, crutches or a humerus fracture). Most recover in weeks to months once the pressure stops; a splint keeps function meanwhile.",
age: "Adults; any age", specs: ["neuro", "ortho", "rehab"],
keywords: ["foot drop", "peroneal nerve palsy", "common fibular nerve", "slapping gait", "high stepping gait", "wrist drop", "radial nerve palsy", "Saturday night palsy", "crutch palsy", "humerus fracture nerve", "leg crossing palsy", "squatting palsy", "ankle foot orthosis"],
related: ["ulnar-neuropathy-cubital", "carpal-tunnel-adult", "neuropathy-adult", "leprosy", "lbp-adult", "neckpain-adult", "fracture-adult"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Pressure at bony prominences commonly injures the radial and peroneal nerves, especially in thin people and during deep sleep, intoxication or anaesthesia (Merck).${r(2)}${r(3)}</p>
<div class="glance">
<div><h4>Foot drop</h4><p>Weak ankle dorsiflexion + eversion; numb top of foot; slapping gait.</p></div>
<div><h4>Wrist drop</h4><p>Weak wrist and finger extension; numb back of thumb web.</p></div>
<div><h4>Exclude root</h4><p>L5: weak hip abduction/inversion; C7: weak triceps.</p></div>
<div><h4>Causes</h4><p>Leg crossing, squatting, casts, weight loss; arm over chair, crutches, fracture.</p></div>
<div><h4>Treat</h4><p>Remove pressure; splint/brace; physio; neuropathic pain drugs.</p></div>
<div><h4>Refer</h4><p>No recovery by 6–8 weeks, fracture-related, or progressive.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan always consider <b>leprosy</b> (thickened nerves, anaesthetic patches) — see the leprosy page and treat reactions promptly. Prolonged squatting during farm work and weight loss (TB, cancer, alcohol) predispose to peroneal palsy. NEML: ${dr("gabapentin")}, ${dr("amitriptyline")}, ${dr("carbamazepine")}, ${dr("ibuprofen")}. Ankle-foot orthoses and wrist splints are made by physiotherapy/orthotic units.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Feature", "Peroneal palsy", "Radial palsy"], [
["Site", "Fibular neck, outer knee", "Spiral groove of humerus (or axilla with crutches)"],
["Typical setting", "Bedbound/emaciated, leg crossing, cast, knee surgery, high boots (Merck; MedlinePlus)", "Arm over chair in deep sleep/intoxication, crutches, humerus fracture, tight watch strap (Merck; MedlinePlus)"],
["Motor", "Foot drop — dorsiflexion, eversion", "Wrist drop — wrist and finger extensors"],
["Sensory", "Anterolateral leg, dorsum of foot, first web", "Dorsal first web / back of thumb side of hand"],
["Mimic", "L5 radiculopathy", "C7 radiculopathy"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Compression palsy", [F.s("Nerve squeezed against bone"), F.a, F.e("Myelin injury (neurapraxia) — recovers in weeks"), F.a, F.d("Prolonged or severe?"), F.a, F.b([["No", F.ok("Recovery as pressure removed")], ["Yes", F.e("Axonal loss — months, may be partial")]])])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Source A", "Source B", "This guide"], [
["Steroid injection", "MedlinePlus: in some cases", "Merck: not mentioned for these palsies", "Not routine"],
["Timing of tests", "Merck: if clinical diagnosis inconclusive", "MedlinePlus: EMG/NCS commonly", "NCS if no recovery by 6–8 weeks or unclear"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Detail (Merck; MedlinePlus)"], [
["Foot drop", "Toe drag, high-stepping or slapping gait, tripping"],
["Wrist drop", "Cannot lift wrist or straighten fingers; weak grip because wrist flexes"],
["Sensation", "Numbness/tingling in the nerve area"],
["Pain", "Variable; neuropathic"],
["Progression", "Wasting if chronic"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["L5 radiculopathy", "Hip abduction (gluteus medius) and inversion weak; back pain (Merck)"],
["C7 radiculopathy", "Triceps and reflex affected; neck pain (Merck)"],
["Leprosy neuritis", "Thick nerves, skin patches"],
["Stroke", "Upper motor neurone signs; face/arm"],
["Motor neurone disease", "Fasciculations, widespread"],
["Mononeuritis multiplex (vasculitis, diabetes)", "Several nerves; systemic illness"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "When (Merck; MedlinePlus)"], [
["Examination incl. hip abduction, inversion, triceps", "Localise"],
["Glucose, B12, HIV/leprosy assessment as indicated", "Systemic causes"],
["NCS / EMG", "Unclear diagnosis, no recovery, before surgery"],
["X-ray", "Fracture (fibula, humerus)"],
["MRI / ultrasound of nerve", "Mass, cyst at fibular neck"]])}
` },

{ id: "staging", title: "Localisation helper", html: `
<div class="calc" data-calc="dropcheck"></div>
` },

{ id: "manage", title: "Management", html: `
<h4>All (Merck; MedlinePlus)</h4>
<ul><li>Remove the cause: stop leg crossing and long squatting; pad the knee; loosen casts and boots; correct crutch height; avoid sleeping on the arm.</li>
<li>Splints to keep function and prevent contracture: ankle-foot brace for foot drop; wrist extension splint (with finger support) for wrist drop.</li>
<li>Physiotherapy: passive range to prevent contracture; strengthening as recovery begins.</li>
<li>Pain: ${dr("gabapentin")}, ${dr("amitriptyline")} or ${dr("carbamazepine")}; short NSAID (${dr("ibuprofen")}).</li>
<li>Treat underlying disease: diabetes, nutrition, leprosy reaction (prednisolone per leprosy programme), alcohol.</li></ul>
<h4>Surgery (Merck; MedlinePlus)</h4>
<ul><li>Fixed compression (cyst, tumour, fracture fragment), progressive deficit, or no recovery with axonal loss — nerve exploration/decompression; tendon transfer for permanent palsy.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use", "Notes"], [
[dr("gabapentin"), "Neuropathic pain", "MedlinePlus"],
[dr("amitriptyline"), "Neuropathic pain", "MedlinePlus"],
[dr("carbamazepine"), "Neuropathic pain", "MedlinePlus"],
[dr("ibuprofen"), "Short-term pain", "Merck"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Thin / rapid weight loss", "Peroneal palsy risk (Merck; MedlinePlus)"],
["ICU, theatre, coma patients", "Padding and positioning"],
["Leprosy", "Nerve damage in reactions — urgent steroid"],
["Crutch users", "Weight through hands, not armpits"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Farmer after days of squatting at harvest: foot drop", "Peroneal palsy — avoid squatting, AFO, review 6 weeks"],
["Woke after heavy drinking with wrist drop", "Radial 'Saturday night' palsy — wrist splint; usually recovers"],
["Wrist drop after humerus shaft fracture", "Orthopaedic review; most recover; explore if not"],
["Foot drop with back pain and weak hip abduction", "L5 radiculopathy — spine assessment"],
["Foot drop with a numb skin patch and thick nerve behind knee", "Leprosy neuritis — leprosy programme"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Falls, ankle sprains", "Foot drop"],
["Contractures (equinus, wrist flexion)", "Without splinting (Merck)"],
["Hand injuries unnoticed", "Sensory loss (MedlinePlus)"],
["Permanent weakness", "Severe axonal injury"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Review every 2–4 weeks; record muscle power. Nerve function may take several months to recover (MedlinePlus). Refer for NCS and surgical opinion if no improvement by 6–8 weeks.</p>` },

{ id: "images", title: "Images", html: `
${F.chart("Quick localisation (Merck)", [F.s("Foot drop"), F.a, F.d("Hip abduction / inversion weak?"), F.a, F.b([["Yes", F.e("L5 root")], ["No", F.e("Peroneal nerve at fibular neck")]]), F.a, F.s("Wrist drop"), F.a, F.d("Triceps weak?"), F.a, F.b([["Yes", F.e("Axilla / C7")], ["No", F.e("Radial nerve at spiral groove")]])])}
<p>No licensed clinical photographs were added for this page.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Foot drop or wrist drop", [F.e("Localise: nerve vs root vs central"), F.a, F.e("Look for pressure cause, fracture, leprosy, diabetes"), F.a, F.ok("Remove pressure; splint; physio"), F.a, F.d("Recovering by 6–8 weeks?"), F.a, F.b([["No", F.e("NCS/EMG; surgical referral")], ["Yes", F.e("Continue; strengthen")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Testing grip with wrist flexed in radial palsy", "Wrongly diagnose median/ulnar weakness", "Support the wrist, then test fingers"],
["Not testing hip abduction in foot drop", "Missed L5 radiculopathy", "Always test gluteus medius"],
["No splint while waiting", "Contractures, falls", "Early AFO/wrist splint"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Where is the common peroneal nerve compressed?", "At the fibular neck.")}
${qa("Student", "What is 'Saturday night palsy'?", "Radial nerve compression against the humerus during deep sleep/intoxication.")}
${qa("Intern/MO", "Sign distinguishing L5 radiculopathy from peroneal palsy?", "Weak hip abduction (and foot inversion) in L5.")}
${qa("Specialist", "When to request NCS/EMG?", "Inconclusive localisation, no recovery after several weeks, or before surgery.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 (leprosy); National Essential Medicines List 2025.</li>
<li id="ref-2">Merck Manual Professional. Mononeuropathies. Jul 2026. <a href="https://www.merckmanuals.com/professional/neurologic-disorders/peripheral-nervous-system-and-motor-unit-disorders/mononeuropathies" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">MedlinePlus Medical Encyclopedia. Common peroneal nerve dysfunction (Jul 2025); Radial nerve dysfunction. <a href="https://medlineplus.gov/ency/article/000791.htm" target="_blank" rel="noopener">medlineplus.gov</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "Leprosy context"],
["Merck mononeuropathies", "<span class='pass'>Read directly</span>", "Jul 2026"],
["MedlinePlus peroneal + radial", "<span class='pass'>Read directly</span>", "2025"],
["Localisation and care", "<span class='pass'>2 sources</span>", "Merck + MedlinePlus"],
["Calculator", "<span class='pass'>Tested</span>", "dropcheck"]], "qc")}` }
]
});
