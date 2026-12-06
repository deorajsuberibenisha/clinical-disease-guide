/* Charcot-Marie-Tooth disease (hereditary motor and sensory neuropathy) and related — CMT1 (PMP22 duplication), CMT2 (MFN2), CMTX1
   (GJB1), CMT3/Dejerine-Sottas, HNPP (PMP22 deletion), HSAN; pes cavus, footdrop, stork legs; NCS classifies; genetic testing; AFOs,
   exercise, foot surgery; avoid vincristine; misdiagnosis as CIDP.
   NEW page (batch N-78, 7 Dec 2026, session f75a768b).
   Sources read directly 7 Dec 2026:
   - Merck Manual Professional — Hereditary Neuropathies (Feldman AM; Full Review May 2026): motor-sensory, sensory-autonomic, motor;
     secondary in Refsum, porphyria, Fabry; CMT commonest hereditary neuropathy, CMT1/2 usually AD (rarely AR/X-linked); CMT1 PMP22
     duplication chr 17 = 70–80% of CMT1; peroneal/distal leg weakness, family history; some only slow NCV; CMT1 middle childhood
     footdrop, stork legs, later hand wasting, stocking-glove loss, areflexia, high arches/hammertoes in carriers, slow NCV, enlarged
     nerves, normal lifespan; CMT2 12–36% of CMT, CMT2A MFN2 commonest, later weakness, near-normal NCV low amplitudes, axonal; CMT3
     Dejerine-Sottas congenital hypomyelinating, faster; HSAN1 (SPTLC1/2) pain/temperature loss, foot mutilation, osteomyelitis,
     autonomic; diagnosis — history, electrodiagnosis, neuromuscular ultrasound, genetic testing (single gene/panel/exome); CMT
     misdiagnosed as CIDP → unnecessary treatment; treatment supportive — braces for footdrop, orthopaedic foot surgery, PT/OT,
     vocational counselling.
   - Pisciotta C, Saveri P, Pareyson D. Challenges in treating Charcot-Marie-Tooth disease and related neuropathies: current
     management and future perspectives. Brain Sci 2021;11(11):1447 (PMC8615778): CMT1 demyelinating AD, CMT4 AR demyelinating, CMT2
     axonal, intermediate (CMTX1 GJB1); HNPP = PMP22 deletion, painless transient recurrent focal palsies, surgery only for persistent
     symptoms; pain in 23–85% (biomechanical or neuropathic) — first/second-line neuropathic agents, capsaicin, avoid opioids;
     cramps ~85%, magnesium unproven, quinine risks outweigh benefit; fatigue; mild–moderate strengthening/aerobic exercise
     beneficial; insoles, AFOs, orthopaedic shoes; ~20% have foot surgery; scoliosis 20–30%; hand orthoses/tendon transfer; avoid
     neurotoxic drugs where possible — vinca alkaloids precipitate severe GBS-like neuropathy; pregnancy — subjective worsening in
     16–38%, no increased newborn risk; ascorbic acid trials failed; no disease-modifying therapy yet. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "charcot-marie-tooth",
title: "Charcot-Marie-Tooth disease and hereditary neuropathies (incl. HNPP)",
subtitle: "High-arched feet, footdrop and thin lower legs running in a family — nerve conduction tells the type, a gene test confirms it, and braces, exercise and avoiding vincristine are what help",
age: "Childhood onset; seen at all ages", specs: ["neuro", "ortho", "rehab", "paeds"],
keywords: ["Charcot-Marie-Tooth", "CMT", "CMT1A", "CMT2", "CMTX", "hereditary motor and sensory neuropathy", "HMSN", "peroneal muscular atrophy", "pes cavus", "high arched feet", "footdrop child", "stork legs", "HNPP", "hereditary neuropathy with liability to pressure palsies", "PMP22", "Dejerine-Sottas", "HSAN", "hereditary sensory autonomic neuropathy", "vincristine neuropathy"],
related: ["neuropathy-adult", "cidp", "neuromuscular-child", "clubfoot-child", "scoliosis", "diabeticfoot-adult", "ulnar-neuropathy-cubital"],
updated: "7 Dec 2026", review: "Dec 2027", evidenceTo: "May 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Picture</h4><p>Footdrop, high arches, thin calves, absent reflexes, family history ${r(1)}.</p></div>
<div><h4>Classify</h4><p>NCS: slow = CMT1 (demyelinating); near-normal, low amplitude = CMT2 (axonal) ${r(1)} ${r(2)}.</p></div>
<div><h4>Help</h4><p>AFOs, insoles, moderate exercise, foot surgery when needed ${r(2)}.</p></div>
<div><h4>Avoid</h4><p>Vincristine — can cause severe acute neuropathy ${r(2)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>NCS is available only at referral level; genetic panels need sending abroad ${LB.loc()}. Diagnosis can rest on family history, foot shape and NCS. Local orthotic workshops can make AFOs ${LB.loc()}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Type", "Genetics", "NCS / features"], [
["CMT1 (1A commonest)", "AD; PMP22 duplication 70–80%", "Slow NCV, enlarged nerves " + r(1)],
["CMT2 (2A)", "AD/AR; MFN2", "Axonal, later onset " + r(1)],
["CMTX1", "X-linked; GJB1", "Intermediate; males worse " + r(1) + " " + r(2)],
["CMT3 (Dejerine-Sottas)", "AD/AR", "Congenital, severe " + r(1)],
["HNPP", "AD; PMP22 deletion", "Recurrent painless focal palsies " + r(2)],
["HSAN", "SPTLC1/2 etc.", "Painless ulcers, autonomic " + r(1)]
])}` },

{ id: "patho", title: "Pathophysiology", html: `<p>Genes for myelin (PMP22, MPZ) or axonal transport/mitochondria (MFN2) cause length-dependent degeneration — longest nerves (feet) first ${r(1)} ${r(2)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Ascorbic acid", "Trials failed — not recommended " + r(2)],
["Surgery for HNPP entrapment", "Usually not; most recover " + r(2)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Childhood footdrop, tripping, ankle sprains; pes cavus, hammertoes ${r(1)}.</li>
<li>Stork legs; later hand wasting; stocking-glove sensory loss ${r(1)}.</li>
<li>Pain (23–85%), cramps (~85%), fatigue ${r(2)}.</li>
<li>Scoliosis 20–30% ${r(2)} ${P("scoliosis", "Scoliosis")}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["CIDP", "Subacute/relapsing, proximal weakness, high CSF protein — CMT often misdiagnosed as CIDP " + P("cidp", "CIDP") + " " + r(1)],
["Acquired neuropathy", "Diabetes, B12, alcohol " + P("neuropathy-adult", "Neuropathy")],
["Muscular dystrophy", "Proximal, high CK " + P("neuromuscular-child", "Neuromuscular")],
["Leprosy", "Thick nerves, patches " + LB.exp("LEPROSY")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>Nerve conduction/EMG ${r(1)}.</li>
<li>Nerve ultrasound ${r(1)}.</li>
<li>Genetic testing: single gene, panel or exome ${r(1)}.</li>
<li>Examine parents' feet and reflexes ${r(1)}.</li>
</ul>
` },

{ id: "staging", title: "Hereditary neuropathy sorter", html: `<div class="calc" data-calc="cmtsort"></div>` },

{ id: "manage", title: "Management", html: `
<ul>
<li>AFOs, insoles, orthopaedic shoes ${r(1)} ${r(2)}.</li>
<li>Moderate strengthening + aerobic exercise, stretching, balance ${r(2)}.</li>
<li>Foot surgery (~20%), scoliosis care ${r(2)}.</li>
<li>Neuropathic pain: ${dr("amitriptyline")}, ${dr("gabapentin")}, ${dr("carbamazepine")}; avoid opioids ${r(2)}.</li>
<li>Avoid neurotoxic drugs, especially vincristine ${r(2)}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Note"], [
[dr("amitriptyline"), "Neuropathic pain " + r(2)],
[dr("gabapentin"), "Neuropathic pain " + r(2)],
["Vincristine", "Avoid — severe neuropathy " + r(2)],
["Quinine", "Not for cramps — harms outweigh benefit " + r(2)]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Pregnancy:</b> subjective worsening in 16–38%; newborn risk not increased ${r(2)}.</li>
<li><b>Children with cancer:</b> tell oncologist before vincristine ${r(2)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Child with ALL becomes paralysed after vincristine", "Look for undiagnosed CMT " + r(2)],
["Adult with repeated painless peroneal palsies after squatting", "HNPP " + r(2)],
["'CIDP' not responding to IVIG, high arches, family history", "Reconsider CMT " + r(1)]
])}
` },

{ id: "complications", title: "Complications", html: `<ul><li>Falls, foot ulcers (HSAN — osteomyelitis), contractures, scoliosis ${r(1)} ${r(2)}.</li></ul>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Rehab review, orthotics update; normal lifespan in CMT1 ${r(1)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Distal weakness + high arches", [F.s("Family history; NCS"), F.a, F.d("NCV slow?"), F.a, F.b([["Yes", F.s("CMT1: PMP22")], ["No", F.s("CMT2: panel")]]), F.a, F.e("AFO, exercise, avoid vincristine")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Calling it CIDP", "Needless costly treatment", "Family exam " + r(1)],
["Vincristine without asking", "Severe neuropathy", "Ask family history " + r(2)],
["Opioids for CMT pain", "Not effective long term", "Neuropathic agents " + r(2)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Commonest CMT?", "CMT1A — PMP22 duplication.")}
${qa("Intern/MO", "Shape of legs?", "Stork legs (inverted champagne bottle).")}
${qa("Registrar", "HNPP gene?", "PMP22 deletion.")}
${qa("Specialist", "Drug to avoid?", "Vincristine.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Hereditary neuropathies. Feldman AM. May 2026. <a href="https://www.merckmanuals.com/professional/neurologic-disorders/peripheral-nervous-system-and-motor-unit-disorders/hereditary-neuropathies" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Pisciotta C, Saveri P, Pareyson D. Challenges in treating Charcot-Marie-Tooth disease and related neuropathies: current management and future perspectives. Brain Sci 2021;11(11):1447. <a href="https://europepmc.org/article/PMC/PMC8615778" target="_blank" rel="noopener">Europe PMC</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck hereditary neuropathies", "<span class='pass'>Read</span>", "May 2026"],
["Pisciotta 2021", "<span class='pass'>Read</span>", "Rehab, drugs to avoid"],
["Leprosy mimic, local services", "<span class='warn'>Open</span>", "Marked"]
])}` }
]
});
})();
