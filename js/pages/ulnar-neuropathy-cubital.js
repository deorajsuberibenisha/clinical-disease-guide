/* Ulnar neuropathy at the elbow (cubital tunnel syndrome) and at the wrist (Guyon canal). NEW disease (batch N-58, 6 Dec 2026).
   Sources read: Bhutan STG 2024 — no section (peripheral neuropathy only in general terms); NEML 2025 (ibuprofen, amitriptyline;
   gabapentin/pregabalin checked in fdb). Merck Manual Professional, Cubital Tunnel Syndrome (May 2024: compression/traction at the
   elbow; leaning, prolonged elbow flexion, pitching; numbness ring/little fingers and ulnar hand, elbow pain; intrinsic weakness,
   pinch and grip; ulnar claw; clinical diagnosis; NCS or MRI/US if equivocal or before surgery; elbow vs Guyon — dorsal ulnar hand
   sensory loss, proximal deficits, Tinel at elbow; ddx TOS, C8–T1 radiculopathy, subluxing nerve, snapping triceps; night splint
   with elbow extended at 45°, elbow pad by day, activity change, OT; surgical decompression if conservative fails). MedlinePlus
   Encyclopedia, Ulnar nerve dysfunction (causes: fracture/dislocation, diabetes, lead, pressure, prolonged flexion; symptoms incl.
   claw hand, night waking; tests: blood tests, MRI, NCS, EMG; treatment: gabapentin, pregabalin, corticosteroid injection, splint,
   elbow pad, physio/OT; surgery). AAOS cubital tunnel page 404 — not read. */
registerPage({
id: "ulnar-neuropathy-cubital",
title: "Ulnar Neuropathy (Cubital Tunnel Syndrome)",
subtitle: "Pressure on the ulnar nerve where it runs behind the inner elbow — the 'funny bone'. It causes tingling and numbness of the little and ring fingers, then weakness and a clawed hand. Most improve with a night splint and by not leaning on or bending the elbow for long; surgery frees the nerve when this fails or the hand weakens.",
age: "Adults", specs: ["ortho", "neuro", "rehab"],
keywords: ["cubital tunnel syndrome", "ulnar neuropathy", "ulnar nerve entrapment", "numb little finger", "tingling ring and little finger", "funny bone", "claw hand", "Guyon canal", "Froment sign", "hand weakness", "elbow splint", "ulnar nerve transposition"],
related: ["carpal-tunnel-adult", "neuropathy-adult", "hand-elbow-tendinopathy", "fracture-adult", "dupuytren-contracture"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Cubital tunnel syndrome is compression or traction of the ulnar nerve at the elbow — the second commonest upper-limb entrapment after carpal tunnel (Merck).${r(2)}${r(3)}</p>
<div class="glance">
<div><h4>Symptoms</h4><p>Numb/tingling little and half of ring finger; elbow ache; worse with elbow bent.</p></div>
<div><h4>Signs</h4><p>Tinel behind the medial epicondyle; weak pinch/grip; wasting; claw.</p></div>
<div><h4>Elbow vs wrist</h4><p>Numb back of hand (ulnar side) = elbow lesion.</p></div>
<div><h4>Tests</h4><p>Clinical; nerve conduction if unclear or before surgery.</p></div>
<div><h4>Treat</h4><p>Night splint (elbow ~45° extension), elbow pad, avoid leaning/flexion.</p></div>
<div><h4>Refer</h4><p>Weakness, wasting, or no better after conservative care → decompression.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section. Common in people who rest elbows on tables or vehicle windows, sleep with arms bent, or had elbow fractures in childhood. A towel wrapped around the elbow at night is a cheap splint. Nerve conduction studies and decompression are available at referral hospitals.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Feature", "Detail (Merck; MedlinePlus)"], [
["Site", "Elbow (cubital tunnel) commonest; wrist (Guyon canal) rarer"],
["Causes", "Leaning on the elbow, prolonged/repeated flexion, old fracture or dislocation, throwing sports"],
["Systemic contributors", "Diabetes, lead poisoning"],
["Frequency", "Less common than carpal tunnel syndrome"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Cubital tunnel", [F.s("Elbow flexion stretches and narrows the tunnel; direct pressure"), F.a, F.e("Nerve ischaemia, demyelination"), F.a, F.e("Sensory symptoms: little/ring finger"), F.a, F.e("Axonal loss: intrinsic weakness, wasting, claw")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Source A", "Source B", "This guide"], [
["Steroid injection", "MedlinePlus lists injections around the nerve", "Merck does not mention", "Not routine"],
["Nerve tests", "Merck: only if equivocal or before surgery", "MedlinePlus: NCS/EMG often", "Do NCS when weakness or surgery considered"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Detail (Merck; MedlinePlus)"], [
["Sensory", "Numbness, tingling, burning in little finger and ulnar half of ring finger and ulnar hand"],
["Pain", "Medial elbow pain; may wake from sleep"],
["Motor", "Weak pinch (thumb–index), weak grip, clumsiness"],
["Late", "Wasting of first dorsal interosseous; ulnar claw (MCP extension, IP flexion of ring/little)"],
["Provocation", "Tinel at elbow; symptoms on sustained elbow flexion"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue (Merck)"], [
["Ulnar nerve at wrist (Guyon canal)", "Back of hand sensation spared"],
["C8–T1 radiculopathy", "Neck pain; medial forearm sensory loss; reflex change"],
["Thoracic outlet syndrome", "Arm position-related; vascular signs"],
["Subluxing ulnar nerve / snapping triceps", "Dynamic ultrasound"],
["Motor neurone disease", "Wasting without sensory loss, fasciculations"],
["Diabetic polyneuropathy", "Both feet first; glove-stocking"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "When (Merck; MedlinePlus)"], [
["Clinical examination", "Usually enough"],
["Nerve conduction / EMG", "Equivocal diagnosis, weakness, before surgery"],
["Ultrasound / MRI", "Mass, subluxation, before surgery"],
["Elbow X-ray", "Old fracture, arthritis"],
["Glucose, HbA1c; B12; lead if exposure", "Contributing causes"]])}
` },

{ id: "staging", title: "Severity and next-step helper", html: `
<div class="calc" data-calc="cubitalcheck"></div>
` },

{ id: "manage", title: "Management", html: `
<h4>Conservative (Merck; MedlinePlus)</h4>
<ul><li>Night splint holding the elbow at about 45° extension (a towel wrapped round the elbow works); elbow pad by day.</li>
<li>Stop leaning on the elbow; avoid prolonged bending (phones, sleeping posture, driving with elbow on the window).</li>
<li>Occupational therapy for activity change, exercises.</li>
<li>Neuropathic pain: ${dr("gabapentin")} or pregabalin (MedlinePlus); ${dr("ibuprofen")} for elbow pain.</li></ul>
<h4>Surgery (Merck)</h4>
<ul><li>Decompression (± anterior transposition or medial epicondylectomy) when conservative care fails, or with weakness or wasting.</li>
<li>Sensation recovers better than established wasting — do not delay referral once motor signs appear.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use", "Notes"], [
[dr("gabapentin"), "Neuropathic pain", "MedlinePlus"],
["Pregabalin", "Neuropathic pain", "MedlinePlus; not on NEML"],
[dr("amitriptyline"), "Night neuropathic pain", "Alternative"],
[dr("ibuprofen"), "Elbow pain", "Short course"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Diabetes", "More susceptible; check glucose (MedlinePlus)"],
["Previous elbow fracture (childhood valgus)", "Delayed ('tardy') ulnar palsy — surgical review"],
["Throwers, manual workers", "Activity modification (Merck)"],
["Bed-bound / ICU patients", "Pad elbows — pressure palsies"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Driver with tingling little finger after long drives", "Elbow off the window; night splint"],
["Wasting of first web space, clawing", "NCS, surgical decompression"],
["Numb little finger but back of hand normal", "Think Guyon canal (wrist) — imaging for ganglion"],
["Neck pain with ulnar symptoms", "Examine neck; consider C8 radiculopathy"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Permanent weakness, claw hand", "Late treatment"],
["Persistent numbness", "Even after surgery"],
["Surgical: medial antebrachial cutaneous nerve injury, recurrence", "—"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Review after 6–12 weeks of splinting; examine strength and wasting each visit. Refer early if motor signs develop.</p>` },

{ id: "images", title: "Images", html: `
${F.chart("Elbow or wrist? (Merck)", [F.d("Back of hand (ulnar side) numb?"), F.a, F.b([["Yes", F.e("Elbow — cubital tunnel")], ["No", F.e("Consider wrist — Guyon canal")]]), F.a, F.d("Tinel at elbow positive?"), F.a, F.e("Supports elbow lesion")])}
<p>No licensed clinical photographs were added for this page.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Tingling little/ring finger", [F.e("Examine neck, elbow, wrist, strength"), F.a, F.d("Weakness or wasting?"), F.a, F.b([["Yes", F.ok("NCS + surgical referral")], ["No", F.e("Splint, pad, activity change 6–12 weeks")]]), F.a, F.d("Improved?"), F.a, F.b([["No", F.ok("NCS + decompression")], ["Yes", F.e("Continue measures")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Calling it carpal tunnel", "Wrong surgery", "Map the numb fingers"],
["Waiting with established wasting", "Poor recovery", "Early referral"],
["Missing neck disease", "Unnecessary elbow surgery", "Examine neck and reflexes"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which fingers are numb?", "Little finger and ulnar half of the ring finger.")}
${qa("Student", "Night splint position?", "Elbow extended to about 45° (Merck).")}
${qa("Intern/MO", "How to tell elbow from wrist compression?", "Sensory loss over the dorsal ulnar hand indicates elbow (Merck).")}
${qa("Specialist", "Describe the ulnar claw.", "MCP extension and IP flexion of ring and little fingers.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024; National Essential Medicines List 2025.</li>
<li id="ref-2">Merck Manual Professional. Cubital Tunnel Syndrome. May 2024. <a href="https://www.merckmanuals.com/professional/musculoskeletal-and-connective-tissue-disorders/hand-disorders/cubital-tunnel-syndrome" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">MedlinePlus Medical Encyclopedia. Ulnar nerve dysfunction. <a href="https://medlineplus.gov/ency/article/000789.htm" target="_blank" rel="noopener">medlineplus.gov</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section"],
["Merck cubital tunnel", "<span class='pass'>Read directly</span>", "May 2024"],
["MedlinePlus ulnar nerve dysfunction", "<span class='pass'>Read directly</span>", "Causes, treatment"],
["Conservative care and surgery indications", "<span class='pass'>2 sources</span>", "Merck + MedlinePlus"],
["Calculator", "<span class='pass'>Tested</span>", "cubitalcheck"]], "qc")}` }
]
});
